import { useEffect, useState, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ChevronLeft, MapPin, Clock, ArrowBigUp, MessageSquare, Share2,
  Loader2, AlertCircle, CheckCircle2, Clock as ClockIcon, CircleDot,
} from 'lucide-react';
import * as Icons from 'lucide-react';
import Layout from '@/components/Layout';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { useUI } from '@/lib/ui';
import { useToast } from '@/lib/toast';
import { getCategoryMeta, getStatusMeta, type Issue, type IssueTimelineEntry } from '@/lib/types';
import { formatRelativeTime, formatFullDate } from '@/lib/utils';

export default function IssueDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { openAuthModal } = useUI();
  const { toast } = useToast();

  const [issue, setIssue] = useState<Issue | null>(null);
  const [timeline, setTimeline] = useState<IssueTimelineEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [hasUpvoted, setHasUpvoted] = useState(false);
  const [upvoteLoading, setUpvoteLoading] = useState(false);

  const fetchIssue = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setNotFound(false);

    const { data, error } = await supabase
      .from('issues')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error || !data) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    setIssue(data);

    const { data: timelineData } = await supabase
      .from('issue_timeline')
      .select('*')
      .eq('issue_id', id)
      .order('created_at', { ascending: true });

    setTimeline(timelineData ?? []);

    if (user) {
      const { data: upvote } = await supabase
        .from('issue_upvotes')
        .select('id')
        .eq('issue_id', id)
        .eq('user_id', user.id)
        .maybeSingle();
      setHasUpvoted(!!upvote);
    }

    setLoading(false);
  }, [id, user]);

  useEffect(() => {
    fetchIssue();
  }, [fetchIssue]);

  const handleUpvote = async () => {
    if (!user) {
      openAuthModal('signin');
      return;
    }
    if (!issue || upvoteLoading) return;

    setUpvoteLoading(true);

    if (hasUpvoted) {
      const { error } = await supabase
        .from('issue_upvotes')
        .delete()
        .eq('issue_id', issue.id)
        .eq('user_id', user.id);

      if (error) {
        toast('Failed to remove upvote', 'error');
      } else {
        setHasUpvoted(false);
        setIssue((prev) => prev ? { ...prev, upvotes: prev.upvotes - 1 } : prev);
        toast('Upvote removed', 'info');
      }
    } else {
      const { error } = await supabase
        .from('issue_upvotes')
        .insert({ issue_id: issue.id });

      if (error) {
        if (error.code === '23505') {
          toast('You have already upvoted this issue', 'info');
        } else {
          toast('Failed to upvote. Please try again.', 'error');
        }
      } else {
        setHasUpvoted(true);
        setIssue((prev) => prev ? { ...prev, upvotes: prev.upvotes + 1 } : prev);
        toast('Upvoted! Thanks for supporting this issue.', 'success');
      }
    }

    setUpvoteLoading(false);
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      toast('Link copied to clipboard!', 'success');
    }).catch(() => {
      toast('Failed to copy link', 'error');
    });
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        </div>
      </Layout>
    );
  }

  if (notFound || !issue) {
    return (
      <Layout>
        <div className="min-h-screen bg-slate-50 dark:bg-navy-950 flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-5">
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
            <h1 className="text-2xl font-bold text-navy-900 dark:text-white mb-3">
              Issue not found
            </h1>
            <p className="text-slate-500 dark:text-navy-300 mb-6">
              The issue you're looking for may have been removed or the link is incorrect.
            </p>
            <Link
              to="/issues"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Browse Issues
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const cat = getCategoryMeta(issue.category);
  const status = getStatusMeta(issue.status);
  const CatIcon = (Icons as unknown as Record<string, Icons.LucideIcon>)[cat.icon] ?? Icons.Circle;

  const statusIconMap: Record<string, typeof CircleDot> = {
    reported: AlertCircle,
    in_progress: ClockIcon,
    resolved: CheckCircle2,
  };

  return (
    <Layout>
      <div className="min-h-screen bg-slate-50 dark:bg-navy-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back button */}
          <button
            onClick={() => navigate('/issues')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-navy-300 hover:text-navy-900 dark:hover:text-white transition-colors mb-6"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Issues
          </button>

          {/* Header card */}
          <div className="rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700/50 shadow-sm overflow-hidden animate-fade-up">
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-14 h-14 rounded-xl ${cat.bgColor} ${cat.bgColorDark} flex items-center justify-center flex-shrink-0`}>
                  <CatIcon className={`w-7 h-7 ${cat.textColor}`} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.bgColor} ${status.textColor} w-fit`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${status.dotColor}`} />
                    {status.label}
                  </span>
                  <span className="text-xs font-medium text-slate-400 dark:text-navy-400">
                    {cat.label}
                  </span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white leading-tight mb-4">
                {issue.title}
              </h1>

              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-navy-300 mb-5">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {issue.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {formatRelativeTime(issue.created_at)}
                </span>
                <span className="flex items-center gap-1.5">
                  <ArrowBigUp className="w-4 h-4" />
                  {issue.upvotes} upvotes
                </span>
              </div>

              {/* Description */}
              <p className="text-slate-600 dark:text-navy-200 leading-relaxed whitespace-pre-line">
                {issue.description}
              </p>

              {/* Action buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3 pt-6 border-t border-slate-100 dark:border-navy-800">
                <button
                  onClick={handleUpvote}
                  disabled={upvoteLoading}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                    hasUpvoted
                      ? 'bg-amber-500 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-navy-800 text-navy-700 dark:text-navy-200 hover:bg-amber-100 dark:hover:bg-amber-900/30 hover:text-amber-700 dark:hover:text-amber-300'
                  }`}
                >
                  {upvoteLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <ArrowBigUp className="w-5 h-5" fill={hasUpvoted ? 'currentColor' : 'none'} />
                  )}
                  {hasUpvoted ? 'Upvoted' : 'Upvote'}
                  <span className="ml-1 px-2 py-0.5 rounded-full bg-white/20 text-xs">
                    {issue.upvotes}
                  </span>
                </button>

                <button
                  onClick={() => toast('Comments coming soon!', 'info')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm bg-slate-100 dark:bg-navy-800 text-navy-700 dark:text-navy-200 hover:bg-slate-200 dark:hover:bg-navy-700 transition-colors"
                >
                  <MessageSquare className="w-5 h-5" />
                  Comment
                </button>

                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm bg-slate-100 dark:bg-navy-800 text-navy-700 dark:text-navy-200 hover:bg-slate-200 dark:hover:bg-navy-700 transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mt-8 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700/50 shadow-sm p-6 sm:p-8 animate-fade-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
            <h2 className="text-lg font-bold text-navy-900 dark:text-white mb-6">
              Status Timeline
            </h2>

            {timeline.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-navy-300">
                No timeline updates yet.
              </p>
            ) : (
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-navy-700" />

                <div className="space-y-6">
                  {timeline.map((entry, i) => {
                    const entryStatus = getStatusMeta(entry.status);
                    const StatusIcon = statusIconMap[entry.status] ?? CircleDot;
                    const isLast = i === timeline.length - 1;

                    return (
                      <div
                        key={entry.id}
                        className="relative flex items-start gap-4 animate-fade-up"
                        style={{ animationDelay: `${i * 100 + 100}ms`, animationFillMode: 'both' }}
                      >
                        <div className={`relative z-10 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                          entry.status === 'resolved'
                            ? 'bg-green-100 dark:bg-green-900/40 border-green-500'
                            : entry.status === 'in_progress'
                            ? 'bg-blue-100 dark:bg-blue-900/40 border-blue-500'
                            : 'bg-amber-100 dark:bg-amber-900/40 border-amber-500'
                        }`}>
                          <StatusIcon className={`w-5 h-5 ${entryStatus.textColor}`} />
                        </div>

                        <div className="flex-1 pt-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-sm font-semibold ${entryStatus.textColor}`}>
                              {entryStatus.label}
                            </span>
                            {isLast && (
                              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-navy-800 text-slate-500 dark:text-navy-300">
                                Latest
                              </span>
                            )}
                          </div>
                          {entry.note && (
                            <p className="text-sm text-slate-500 dark:text-navy-300 mb-1">
                              {entry.note}
                            </p>
                          )}
                          <p className="text-xs text-slate-400 dark:text-navy-400">
                            {formatFullDate(entry.created_at)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
