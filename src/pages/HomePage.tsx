import { Link } from 'react-router-dom';
import {
  Trash2, Droplets, Lightbulb, Flame, Waves, Zap,
  ArrowRight, MapPin, Users, CheckCircle2, TrendingUp,
  ShieldCheck, Vote, Search,
} from 'lucide-react';
import Layout from '@/components/Layout';
import { useUI } from '@/lib/ui';
import { useAuth } from '@/lib/auth';
import { CATEGORIES } from '@/lib/types';

export default function HomePage() {
  const { openAuthModal, openReportModal } = useUI();
  const { user } = useAuth();

  const stats = [
    { label: 'Issues Reported', value: '12,847', icon: MapPin },
    { label: 'Issues Resolved', value: '8,392', icon: CheckCircle2 },
    { label: 'Cities Active', value: '120+', icon: TrendingUp },
    { label: 'Citizens Engaged', value: '45,600', icon: Users },
  ];

  const steps = [
    {
      num: 1,
      title: 'Sign In & Report',
      desc: 'Create an account and report civic issues you encounter in your neighborhood — from garbage to power outages.',
      icon: ShieldCheck,
    },
    {
      num: 2,
      title: 'Community Upvotes',
      desc: 'Fellow citizens upvote your report to signal urgency. More upvotes mean greater visibility and priority.',
      icon: Vote,
    },
    {
      num: 3,
      title: 'Track Until Fixed',
      desc: 'Follow the issue through its lifecycle — Reported → In Progress → Resolved — with a full status timeline.',
      icon: CheckCircle2,
    },
  ];

  const handleReportClick = () => {
    if (user) openReportModal();
    else openAuthModal('signup');
  };

  return (
    <Layout>
      {/* ===== HERO ===== */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-navy-950">
        {/* Background city image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/5414582/pexels-photo-5414582.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Indian city skyline at night"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/70 to-navy-950" />
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 grid-pattern opacity-40 z-0" />

        {/* Glow blobs */}
        <div className="glow-blob w-[500px] h-[500px] bg-navy-500/30 -top-32 -left-32 animate-float" />
        <div className="glow-blob w-[400px] h-[400px] bg-amber-500/20 top-1/3 right-0 animate-float" style={{ animationDelay: '2s' }} />
        <div className="glow-blob w-[350px] h-[350px] bg-blue-500/15 bottom-0 left-1/3 animate-float" style={{ animationDelay: '4s' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
          <div className="max-w-3xl mx-auto text-center">
            {/* Live badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8 animate-fade-up">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-sm font-medium text-white/90">Active in 120+ cities across India</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight text-balance animate-fade-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
              Report. Track.{' '}
              <span className="gradient-text-amber">Fix Your City.</span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg sm:text-xl text-navy-200 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
              CivicPulse empowers citizens to report local civic issues — garbage, water, lights, and more — and track them from report to resolution. Together, we build cleaner, safer cities.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
              <button
                onClick={handleReportClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-lg shadow-lg shadow-amber-500/25 transition-all hover:scale-105"
              >
                Report an Issue
                <ArrowRight className="w-5 h-5" />
              </button>
              <Link
                to="/issues"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold text-lg transition-all hover:scale-105"
              >
                <Search className="w-5 h-5" />
                Browse Issues
              </Link>
            </div>

            {/* Category pills */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2.5 animate-fade-up" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
              {CATEGORIES.map((cat) => {
                const iconMap: Record<string, typeof Trash2> = {
                  Trash2, Droplets, Lightbulb, Flame, Waves, Zap,
                };
                const Icon = iconMap[cat.icon] ?? Trash2;
                return (
                  <Link
                    key={cat.key}
                    to={`/issues?category=${cat.key}`}
                    className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/30 transition-all"
                  >
                    <Icon className="w-4 h-4 text-amber-300 group-hover:text-amber-200 transition-colors" />
                    <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                      {cat.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 dark:from-navy-950 to-transparent z-10" />
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="relative py-20 bg-slate-50 dark:bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-xs font-semibold uppercase tracking-wide mb-3">
              Categories
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white mb-3">
              What can you report?
            </h2>
            <p className="text-slate-500 dark:text-navy-300 max-w-2xl mx-auto">
              CivicPulse covers six major categories of civic issues. Click any category to browse related reports from your community.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORIES.map((cat, i) => {
              const iconMap: Record<string, typeof Trash2> = {
                Trash2, Droplets, Lightbulb, Flame, Waves, Zap,
              };
              const Icon = iconMap[cat.icon] ?? Trash2;
              return (
                <Link
                  key={cat.key}
                  to={`/issues?category=${cat.key}`}
                  className="group animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'both' }}
                >
                  <div className={`relative h-full rounded-xl bg-white dark:bg-navy-900 border ${cat.borderColor} dark:border-navy-700/50 p-6 card-hover hover:shadow-xl`}>
                    {cat.tag && (
                      <span className={`absolute top-4 right-4 px-2.5 py-1 rounded-full text-xs font-semibold ${
                        cat.tag === 'Urgent'
                          ? 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300'
                          : 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300'
                      }`}>
                        {cat.tag}
                      </span>
                    )}
                    <div className={`w-14 h-14 rounded-xl ${cat.bgColor} ${cat.bgColorDark} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-7 h-7 ${cat.textColor}`} />
                    </div>
                    <h3 className="text-lg font-bold text-navy-900 dark:text-white mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                      {cat.label}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-navy-300 leading-relaxed">
                      {cat.description}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-sm font-medium text-amber-600 dark:text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      Browse reports <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how-it-works" className="relative py-20 bg-white dark:bg-navy-900 border-y border-slate-200 dark:border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-wide mb-3">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white mb-3">
              Three steps to a better city
            </h2>
            <p className="text-slate-500 dark:text-navy-300 max-w-2xl mx-auto">
              CivicPulse makes civic engagement simple. Report what you see, rally your community, and track progress until it's fixed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line on desktop */}
            <div className="hidden md:block absolute top-12 left-[16.66%] right-[16.66%] h-0.5 bg-gradient-to-r from-amber-300 via-blue-300 to-green-300 dark:from-amber-700 dark:via-blue-700 dark:to-green-700" />

            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="relative flex flex-col items-center text-center animate-fade-up"
                  style={{ animationDelay: `${i * 150}ms`, animationFillMode: 'both' }}
                >
                  <div className="relative w-24 h-24 rounded-full bg-white dark:bg-navy-800 border-2 border-slate-200 dark:border-navy-700 flex items-center justify-center shadow-md mb-5 z-10">
                    <Icon className="w-10 h-10 text-amber-500" />
                    <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-amber-500 text-white text-sm font-bold flex items-center justify-center shadow-md">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-navy-300 leading-relaxed max-w-xs">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== STATS + CTA ===== */}
      <section id="impact" className="relative py-20 bg-navy-950 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="glow-blob w-[400px] h-[400px] bg-amber-500/15 top-0 right-1/4" />
        <div className="glow-blob w-[300px] h-[300px] bg-blue-500/15 bottom-0 left-1/4" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="text-center animate-fade-up"
                  style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/10 mb-3">
                    <Icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-navy-300 font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to make a difference?
            </h2>
            <p className="text-navy-200 mb-8 text-lg">
              Join thousands of citizens who are shaping their cities. Every report counts. Every upvote matters.
            </p>
            <button
              onClick={handleReportClick}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-lg shadow-lg shadow-amber-500/25 transition-all hover:scale-105"
            >
              Start Reporting Now
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
