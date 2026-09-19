/*
# CivicPulse — Core Schema

## Overview
Creates the data model for a citizen-powered civic issue reporting platform.
Users sign in (email/password) to report issues and upvote. Unauthenticated
visitors can browse issues and view details.

## New Tables

### issues
- id (uuid, PK)
- title (text, not null) — short summary of the issue
- description (text, not null) — detailed report
- category (text, not null) — one of: garbage, water, street_lights, fire, stagnation, electricity
- location (text, not null) — free-text location
- status (text, not null, default 'reported') — one of: reported, in_progress, resolved
- upvotes (int, not null, default 0) — denormalized upvote count for fast reads
- reporter_id (uuid, not null, default auth.uid()) — FK to auth.users
- image_url (text, nullable) — optional photo URL
- created_at (timestamptz, default now())
- updated_at (timestamptz, default now())

### issue_upvotes
- id (uuid, PK)
- issue_id (uuid, not null) — FK to issues, ON DELETE CASCADE
- user_id (uuid, not null, default auth.uid()) — FK to auth.users
- created_at (timestamptz, default now())
- UNIQUE(issue_id, user_id) — one upvote per user per issue

### issue_timeline
- id (uuid, PK)
- issue_id (uuid, not null) — FK to issues, ON DELETE CASCADE
- status (text, not null) — the status value at this point in time
- note (text, nullable) — optional note about the transition
- created_at (timestamptz, default now())

## Security (RLS)
- issues: SELECT is public (anon + authenticated) so visitors can browse.
  INSERT/UPDATE/DELETE restricted to the owning reporter.
- issue_upvotes: SELECT public. INSERT restricted to authenticated user owning the upvote.
  DELETE restricted to the owning user (removing their own upvote).
- issue_timeline: SELECT public. INSERT restricted to the issue owner.

## Important Notes
1. reporter_id defaults to auth.uid() so client inserts omitting it succeed.
2. A trigger maintains the denormalized upvotes count on issues.
3. A trigger auto-inserts the first timeline entry when an issue is created.
4. A trigger auto-inserts a timeline entry when an issue status changes.
*/

-- Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- issues
-- ============================================================
CREATE TABLE IF NOT EXISTS issues (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL CHECK (category IN ('garbage','water','street_lights','fire','stagnation','electricity')),
  location text NOT NULL,
  status text NOT NULL DEFAULT 'reported' CHECK (status IN ('reported','in_progress','resolved')),
  upvotes integer NOT NULL DEFAULT 0,
  reporter_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  image_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE issues ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "issues_select_public" ON issues;
CREATE POLICY "issues_select_public"
  ON issues FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "issues_insert_own" ON issues;
CREATE POLICY "issues_insert_own"
  ON issues FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = reporter_id);

DROP POLICY IF EXISTS "issues_update_own" ON issues;
CREATE POLICY "issues_update_own"
  ON issues FOR UPDATE
  TO authenticated USING (auth.uid() = reporter_id) WITH CHECK (auth.uid() = reporter_id);

DROP POLICY IF EXISTS "issues_delete_own" ON issues;
CREATE POLICY "issues_delete_own"
  ON issues FOR DELETE
  TO authenticated USING (auth.uid() = reporter_id);

-- ============================================================
-- issue_upvotes
-- ============================================================
CREATE TABLE IF NOT EXISTS issue_upvotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  issue_id uuid NOT NULL REFERENCES issues(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(issue_id, user_id)
);

ALTER TABLE issue_upvotes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "upvotes_select_public" ON issue_upvotes;
CREATE POLICY "upvotes_select_public"
  ON issue_upvotes FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "upvotes_insert_own" ON issue_upvotes;
CREATE POLICY "upvotes_insert_own"
  ON issue_upvotes FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "upvotes_delete_own" ON issue_upvotes;
CREATE POLICY "upvotes_delete_own"
  ON issue_upvotes FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- issue_timeline
-- ============================================================
CREATE TABLE IF NOT EXISTS issue_timeline (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  issue_id uuid NOT NULL REFERENCES issues(id) ON DELETE CASCADE,
  status text NOT NULL CHECK (status IN ('reported','in_progress','resolved')),
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE issue_timeline ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "timeline_select_public" ON issue_timeline;
CREATE POLICY "timeline_select_public"
  ON issue_timeline FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "timeline_insert_own" ON issue_timeline;
CREATE POLICY "timeline_insert_own"
  ON issue_timeline FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM issues WHERE issues.id = issue_timeline.issue_id AND issues.reporter_id = auth.uid())
  );

-- ============================================================
-- Indexes
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_issues_category ON issues(category);
CREATE INDEX IF NOT EXISTS idx_issues_status ON issues(status);
CREATE INDEX IF NOT EXISTS idx_issues_created_at ON issues(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_upvotes_issue_id ON issue_upvotes(issue_id);
CREATE INDEX IF NOT EXISTS idx_timeline_issue_id ON issue_timeline(issue_id, created_at);

-- ============================================================
-- Triggers
-- ============================================================

-- Auto-insert first timeline entry on issue creation
CREATE OR REPLACE FUNCTION fn_issue_created_timeline()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  INSERT INTO issue_timeline (issue_id, status, note)
  VALUES (NEW.id, NEW.status, 'Issue reported by citizen');
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_issue_created_timeline ON issues;
CREATE TRIGGER trg_issue_created_timeline
  AFTER INSERT ON issues
  FOR EACH ROW EXECUTE FUNCTION fn_issue_created_timeline();

-- Auto-insert timeline entry on status change
CREATE OR REPLACE FUNCTION fn_issue_status_changed_timeline()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF NEW.status IS DISTINCT FROM OLD.status THEN
    INSERT INTO issue_timeline (issue_id, status, note)
    VALUES (NEW.id, NEW.status, 'Status updated to ' || NEW.status);
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_issue_status_changed_timeline ON issues;
CREATE TRIGGER trg_issue_status_changed_timeline
  AFTER UPDATE OF status ON issues
  FOR EACH ROW EXECUTE FUNCTION fn_issue_status_changed_timeline();

-- Maintain denormalized upvote count
CREATE OR REPLACE FUNCTION fn_update_upvote_count()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF (TG_OP = 'INSERT') THEN
    UPDATE issues SET upvotes = upvotes + 1 WHERE id = NEW.issue_id;
    RETURN NEW;
  ELSIF (TG_OP = 'DELETE') THEN
    UPDATE issues SET upvotes = upvotes - 1 WHERE id = OLD.issue_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_upvote_insert_count ON issue_upvotes;
CREATE TRIGGER trg_upvote_insert_count
  AFTER INSERT ON issue_upvotes
  FOR EACH ROW EXECUTE FUNCTION fn_update_upvote_count();

DROP TRIGGER IF EXISTS trg_upvote_delete_count ON issue_upvotes;
CREATE TRIGGER trg_upvote_delete_count
  AFTER DELETE ON issue_upvotes
  FOR EACH ROW EXECUTE FUNCTION fn_update_upvote_count();

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION fn_issues_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_issues_updated_at ON issues;
CREATE TRIGGER trg_issues_updated_at
  BEFORE UPDATE ON issues
  FOR EACH ROW EXECUTE FUNCTION fn_issues_updated_at();