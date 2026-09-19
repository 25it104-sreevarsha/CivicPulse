import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, ChevronLeft, SlidersHorizontal, X, Inbox } from 'lucide-react';
import * as Icons from 'lucide-react';
import Layout from '@/components/Layout';
import IssueCard from '@/components/IssueCard';
import { supabase } from '@/lib/supabase';
import { CATEGORIES, STATUSES, type Issue, type IssueCategory, type IssueStatus } from '@/lib/types';

export default function IssuesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const categoryParam = searchParams.get('category') as IssueCategory | null;
  const [activeCategories, setActiveCategories] = useState<Set<IssueCategory>>(
    categoryParam ? new Set([categoryParam]) : new Set()
  );
  const [activeStatuses, setActiveStatuses] = useState<Set<IssueStatus>>(new Set());

  useEffect(() => {
    if (categoryParam) {
      setActiveCategories(new Set([categoryParam]));
    }
  }, [categoryParam]);



  const toggleStatus = (key: IssueStatus) => {
    setActiveStatuses((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const toggleCategoryFilter = (key: IssueCategory) => {
    setActiveCategories((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      // Update URL
      if (next.size === 1) {
        const single = Array.from(next)[0];
        setSearchParams({ category: single });
      } else {
        setSearchParams({});
      }
      return next;
    });
  };

  const fetchIssues = useCallback(async () => {
    setLoading(true);
    let query = supabase.from('issues').select('*').order('created_at', { ascending: false });

    if (activeCategories.size > 0) {
      query = query.in('category', Array.from(activeCategories));
    }
    if (activeStatuses.size > 0) {
      query = query.in('status', Array.from(activeStatuses));
    }
    if (search.trim()) {
      query = query.or(`title.ilike.%${search.trim()}%,location.ilike.%${search.trim()}%`);
    }

    const { data, error } = await query.limit(50);
    if (error) {
      console.error('Error fetching issues:', error);
    }
    setIssues(data ?? []);
    setLoading(false);
  }, [activeCategories, activeStatuses, search]);

  useEffect(() => {
    const debounce = setTimeout(fetchIssues, 200);
    return () => clearTimeout(debounce);
  }, [fetchIssues]);

  const hasFilters = activeCategories.size > 0 || activeStatuses.size > 0 || search.trim() !== '';

  const clearFilters = () => {
    setActiveCategories(new Set());
    setActiveStatuses(new Set());
    setSearch('');
    setSearchParams({});
  };

  return (
    <Layout>
      <div className="min-h-screen bg-slate-50 dark:bg-navy-950">
        {/* Header */}
        <div className="bg-white dark:bg-navy-900 border-b border-slate-200 dark:border-navy-800 pt-8 pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-navy-300 hover:text-navy-900 dark:hover:text-white transition-colors mb-4"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white mb-2">
              Browse Issues
            </h1>
            <p className="text-slate-500 dark:text-navy-300">
              Explore civic issues reported by citizens across India. Filter by category or status to find what matters to you.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or location..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all shadow-sm"
            />
          </div>

          {/* Status filters */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-semibold text-slate-500 dark:text-navy-300 uppercase tracking-wide">Status</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {STATUSES.map((status) => {
                const active = activeStatuses.has(status.key);
                return (
                  <button
                    key={status.key}
                    onClick={() => toggleStatus(status.key)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      active
                        ? `${status.bgColor} ${status.textColor} ring-2 ring-offset-1 ring-current dark:ring-offset-navy-950`
                        : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-navy-300 border border-slate-200 dark:border-navy-700 hover:border-slate-300 dark:hover:border-navy-600'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${status.dotColor}`} />
                    {status.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Category filters */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-semibold text-slate-500 dark:text-navy-300 uppercase tracking-wide">Category</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCategories.has(cat.key);
                const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[cat.icon] ?? Icons.Circle;
                return (
                  <button
                    key={cat.key}
                    onClick={() => toggleCategoryFilter(cat.key)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      active
                        ? `${cat.bgColor} ${cat.bgColorDark} ${cat.textColor} ring-2 ring-offset-1 ring-current dark:ring-offset-navy-950`
                        : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-navy-300 border border-slate-200 dark:border-navy-700 hover:border-slate-300 dark:hover:border-navy-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active filter bar */}
          {hasFilters && (
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-slate-500 dark:text-navy-300">
                Showing {issues.length} {issues.length === 1 ? 'issue' : 'issues'}
              </p>
              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-navy-300 hover:text-red-500 dark:hover:text-red-400 transition-colors"
              >
                <X className="w-4 h-4" />
                Clear filters
              </button>
            </div>
          )}

          {/* Results */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700/50 p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-lg shimmer-bg" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-20 shimmer-bg rounded" />
                      <div className="h-5 w-full shimmer-bg rounded" />
                    </div>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="h-3 w-full shimmer-bg rounded" />
                    <div className="h-3 w-2/3 shimmer-bg rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : issues.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-navy-800 flex items-center justify-center mb-5">
                <Inbox className="w-10 h-10 text-slate-300 dark:text-navy-500" />
              </div>
              <h3 className="text-xl font-semibold text-navy-900 dark:text-white mb-2">
                No issues found
              </h3>
              <p className="text-slate-500 dark:text-navy-300 max-w-sm mb-6">
                {hasFilters
                  ? 'No issues match your current filters. Try adjusting or clearing them.'
                  : 'No issues have been reported yet. Be the first to report a civic issue in your area!'}
              </p>
              {hasFilters ? (
                <button
                  onClick={clearFilters}
                  className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition-colors"
                >
                  Clear Filters
                </button>
              ) : (
                <Link
                  to="/"
                  className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition-colors"
                >
                  Go to Home
                </Link>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {issues.map((issue, i) => (
                <IssueCard key={issue.id} issue={issue} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
