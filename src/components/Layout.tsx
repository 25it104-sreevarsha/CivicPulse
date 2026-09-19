import type { ReactNode } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthModal from '@/components/AuthModal';
import ReportModal from '@/components/ReportModal';
import ChatWidget from '@/components/ChatWidget';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-navy-950 transition-colors">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <AuthModal />
      <ReportModal />
      <ChatWidget />
    </div>
  );
}
