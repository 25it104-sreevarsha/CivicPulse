import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, MapPin, Moon, Sun } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useUI } from '@/lib/ui';
import { useTheme } from '@/lib/theme';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, signOut } = useAuth();
  const { openAuthModal, openReportModal } = useUI();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';
  const showSolid = scrolled || !isHome;

  const navLinks = [
    { label: 'Issues', to: '/issues' },
    { label: 'How It Works', to: '/#how-it-works' },
    { label: 'Impact', to: '/#impact' },
  ];

  const handleNavClick = (to: string) => {
    if (to.startsWith('/#')) {
      if (!isHome) {
        navigate('/');
        setTimeout(() => {
          const el = document.querySelector(to.slice(1));
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.querySelector(to.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(to);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          showSolid
            ? 'glass bg-white/80 dark:bg-navy-950/80 border-b border-slate-200/60 dark:border-navy-700/40 shadow-sm'
            : 'bg-transparent border-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-navy-600 to-navy-800 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <MapPin className="w-5 h-5 text-amber-400" strokeWidth={2.5} />
            </div>
            <span
              className={`font-bold text-lg tracking-tight transition-colors ${
                showSolid
                  ? 'text-navy-900 dark:text-white'
                  : 'text-white'
              }`}
            >
              CivicPulse
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.to)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  showSolid
                    ? 'text-slate-600 dark:text-navy-200 hover:text-navy-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800/50'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${
                showSolid
                  ? 'text-slate-600 dark:text-navy-200 hover:bg-slate-100 dark:hover:bg-navy-800/50'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={openReportModal}
                  className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors shadow-sm"
                >
                  Report an Issue
                </button>
                <button
                  onClick={signOut}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    showSolid
                      ? 'text-slate-600 dark:text-navy-200 hover:bg-slate-100 dark:hover:bg-navy-800/50'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => openAuthModal('signin')}
                className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold transition-colors shadow-sm"
              >
                Get Started
              </button>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              showSolid
                ? 'text-navy-900 dark:text-white'
                : 'text-white'
            }`}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden glass bg-white/95 dark:bg-navy-950/95 border-t border-slate-200 dark:border-navy-700/40 animate-fade-in">
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => {
                    handleNavClick(link.to);
                    setMobileOpen(false);
                  }}
                  className="px-4 py-3 rounded-lg text-left text-sm font-medium text-slate-700 dark:text-navy-200 hover:bg-slate-100 dark:hover:bg-navy-800/50 transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="flex items-center gap-2 mt-2 pt-3 border-t border-slate-200 dark:border-navy-700/40">
                <button
                  onClick={toggleTheme}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-slate-700 dark:text-navy-200 bg-slate-100 dark:bg-navy-800/50"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  {theme === 'dark' ? 'Light' : 'Dark'}
                </button>
              </div>
              {user ? (
                <>
                  <button
                    onClick={() => {
                      openReportModal();
                      setMobileOpen(false);
                    }}
                    className="px-4 py-3 rounded-lg bg-amber-500 text-white text-sm font-semibold text-center mt-1"
                  >
                    Report an Issue
                  </button>
                  <button
                    onClick={() => {
                      signOut();
                      setMobileOpen(false);
                    }}
                    className="px-4 py-3 rounded-lg text-sm font-medium text-slate-700 dark:text-navy-200 text-center"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    openAuthModal('signin');
                    setMobileOpen(false);
                  }}
                  className="px-4 py-3 rounded-lg bg-amber-500 text-white text-sm font-semibold text-center mt-1"
                >
                  Get Started
                </button>
              )}
            </div>
          </div>
        )}
      </header>
      <div className="h-16" />
    </>
  );
}
