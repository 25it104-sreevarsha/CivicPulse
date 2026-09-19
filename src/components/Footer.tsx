import { Link } from 'react-router-dom';
import { MapPin, Shield, FileText, Mail, Info } from 'lucide-react';
import { useToast } from '@/lib/toast';

export default function Footer() {
  const { toast } = useToast();
  const year = new Date().getFullYear();

  const links = [
    { label: 'Privacy Policy', icon: Shield },
    { label: 'Terms of Use', icon: FileText },
    { label: 'Contact', icon: Mail },
    { label: 'About', icon: Info },
  ];

  const handleLinkClick = (label: string) => {
    toast(`${label} page coming soon!`, 'info');
  };

  return (
    <footer className="bg-navy-950 text-navy-200 border-t border-navy-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-navy-500 to-navy-700 flex items-center justify-center shadow-md">
                <MapPin className="w-5 h-5 text-amber-400" strokeWidth={2.5} />
              </div>
              <span className="font-bold text-lg text-white">CivicPulse</span>
            </Link>
            <p className="text-sm text-navy-300 max-w-xs">
              Empowering citizens to report, track, and resolve civic issues across India.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {links.map((link) => {
                const Icon = link.icon;
                return (
                  <button
                    key={link.label}
                    onClick={() => handleLinkClick(link.label)}
                    className="flex items-center gap-2 text-sm text-navy-300 hover:text-amber-400 transition-colors text-left"
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mission */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Our Mission</h3>
            <p className="text-sm text-navy-300">
              Building transparent, responsive cities through community-driven civic
              engagement. Every voice matters, every issue counts.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-navy-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-navy-400">
            &copy; {year} CivicPulse. All rights reserved.
          </p>
          <p className="text-sm text-navy-400">Made with care for India's cities</p>
        </div>
      </div>
    </footer>
  );
}
