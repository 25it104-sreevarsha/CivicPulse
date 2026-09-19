import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Loader2, ImageIcon } from 'lucide-react';
import * as Icons from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { useUI } from '@/lib/ui';
import { useToast } from '@/lib/toast';
import { CATEGORIES, type IssueCategory } from '@/lib/types';

export default function ReportModal() {
  const { reportModalOpen, closeReportModal } = useUI();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<IssueCategory>('garbage');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!reportModalOpen) {
      setTitle('');
      setDescription('');
      setCategory('garbage');
      setLocation('');
      setLoading(false);
    }
  }, [reportModalOpen]);

  if (!reportModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (title.trim().length < 5) {
      toast('Please provide a title with at least 5 characters', 'error');
      return;
    }
    if (description.trim().length < 10) {
      toast('Please provide a description with at least 10 characters', 'error');
      return;
    }
    if (location.trim().length < 3) {
      toast('Please provide a location', 'error');
      return;
    }

    setLoading(true);

    const { data, error } = await supabase
      .from('issues')
      .insert({
        title: title.trim(),
        description: description.trim(),
        category,
        location: location.trim(),
        status: 'reported',
      })
      .select('id')
      .single();

    if (error) {
      toast('Failed to report issue. Please try again.', 'error');
      setLoading(false);
    } else {
      toast('Issue reported successfully!', 'success');
      closeReportModal();
      if (data?.id) {
        navigate(`/issues/${data.id}`);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 animate-fade-in"
      onClick={closeReportModal}
    >
      <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-navy-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-navy-700 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 pt-6 pb-2 sticky top-0 bg-white dark:bg-navy-900 z-10">
          <h2 className="text-xl font-bold text-navy-900 dark:text-white">Report an Issue</h2>
          <button
            onClick={closeReportModal}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-4">
          <p className="text-sm text-slate-500 dark:text-navy-300">
            Reporting as <span className="font-semibold">{user?.email}</span>
          </p>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-navy-200 mb-2">
              Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map((cat) => {
                const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[cat.icon] ?? Icons.Circle;
                const selected = category === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setCategory(cat.key)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border-2 transition-all ${
                      selected
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20'
                        : 'border-slate-200 dark:border-navy-700 hover:border-slate-300 dark:hover:border-navy-600'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${selected ? 'text-amber-600 dark:text-amber-400' : 'text-slate-500 dark:text-navy-300'}`} />
                    <span className={`text-xs font-medium text-center ${selected ? 'text-amber-700 dark:text-amber-300' : 'text-slate-600 dark:text-navy-200'}`}>
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-navy-200 mb-1.5">
              Issue Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief summary of the issue"
              className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-navy-200 mb-1.5">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue in detail — when did it start, how severe is it, who is affected?"
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all resize-none"
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-navy-200 mb-1.5">
              Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. MG Road, Bengaluru, Karnataka"
              className="w-full px-4 py-3 rounded-lg bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-navy-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
              required
            />
          </div>

          {/* Photo placeholder */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-navy-200 mb-1.5">
              Photo (optional)
            </label>
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg border-2 border-dashed border-slate-200 dark:border-navy-700 text-slate-400">
              <ImageIcon className="w-5 h-5" />
              <span className="text-sm">Photo upload coming soon</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-white font-semibold transition-colors shadow-sm"
          >
            {loading && <Loader2 className="w-5 h-5 animate-spin" />}
            {loading ? 'Submitting...' : 'Submit Report'}
          </button>
        </form>
      </div>
    </div>
  );
}
