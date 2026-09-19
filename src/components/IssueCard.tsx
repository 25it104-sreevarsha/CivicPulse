import { Link } from 'react-router-dom';
import { MapPin, ArrowBigUp, Clock } from 'lucide-react';
import * as Icons from 'lucide-react';
import type { Issue } from '@/lib/types';
import { getCategoryMeta, getStatusMeta } from '@/lib/types';
import { formatRelativeTime } from '@/lib/utils';

export default function IssueCard({ issue, index = 0 }: { issue: Issue; index?: number }) {
  const cat = getCategoryMeta(issue.category);
  const status = getStatusMeta(issue.status);
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[cat.icon] ?? Icons.Circle;

  return (
    <Link
      to={`/issues/${issue.id}`}
      className="block animate-fade-up"
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
    >
      <div className="group h-full rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700/50 p-5 card-hover hover:shadow-lg hover:border-slate-300 dark:hover:border-navy-600">
        <div className="flex items-start gap-3">
          <div className={`flex-shrink-0 w-11 h-11 rounded-lg ${cat.bgColor} ${cat.bgColorDark} flex items-center justify-center`}>
            <Icon className={`w-5 h-5 ${cat.textColor}`} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${status.bgColor} ${status.textColor}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${status.dotColor}`} />
                {status.label}
              </span>
            </div>
            <h3 className="font-semibold text-navy-900 dark:text-white leading-snug group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-2">
              {issue.title}
            </h3>
          </div>
        </div>

        <p className="mt-3 text-sm text-slate-500 dark:text-navy-300 line-clamp-2">
          {issue.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 text-xs text-slate-400 dark:text-navy-400">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex items-center gap-1 truncate">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="truncate">{issue.location}</span>
            </span>
          </div>
          <span className="flex items-center gap-1 flex-shrink-0">
            <Clock className="w-3.5 h-3.5" />
            {formatRelativeTime(issue.created_at)}
          </span>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-navy-800 flex items-center justify-between">
          <span className="text-xs font-medium text-slate-500 dark:text-navy-300">
            {cat.label}
          </span>
          <span className="flex items-center gap-1 text-sm font-semibold text-navy-700 dark:text-navy-200">
            <ArrowBigUp className="w-4 h-4" />
            {issue.upvotes}
          </span>
        </div>
      </div>
    </Link>
  );
}
