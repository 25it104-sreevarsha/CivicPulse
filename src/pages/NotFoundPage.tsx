import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';
import Layout from '@/components/Layout';

export default function NotFoundPage() {
  return (
    <Layout>
      <div className="min-h-[70vh] flex items-center justify-center px-4 bg-slate-50 dark:bg-navy-950">
        <div className="text-center max-w-md">
          <div className="text-8xl font-extrabold gradient-text-blue mb-4">404</div>
          <h1 className="text-2xl font-bold text-navy-900 dark:text-white mb-3">
            Page not found
          </h1>
          <p className="text-slate-500 dark:text-navy-300 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition-colors"
            >
              <Home className="w-4 h-4" />
              Go Home
            </Link>
            <Link
              to="/issues"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-100 dark:bg-navy-800 text-navy-700 dark:text-navy-200 hover:bg-slate-200 dark:hover:bg-navy-700 font-semibold text-sm transition-colors"
            >
              <Search className="w-4 h-4" />
              Browse Issues
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
