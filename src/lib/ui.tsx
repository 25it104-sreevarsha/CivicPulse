import { createContext, useContext, useState, type ReactNode } from 'react';

interface UIContextValue {
  authModalOpen: boolean;
  authModalMode: 'signin' | 'signup';
  openAuthModal: (mode?: 'signin' | 'signup') => void;
  closeAuthModal: () => void;

  reportModalOpen: boolean;
  openReportModal: () => void;
  closeReportModal: () => void;

  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
}

const UIContext = createContext<UIContextValue | undefined>(undefined);

export function UIProvider({ children }: { children: ReactNode }) {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const openAuthModal = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };
  const closeAuthModal = () => setAuthModalOpen(false);

  const openReportModal = () => setReportModalOpen(true);
  const closeReportModal = () => setReportModalOpen(false);

  return (
    <UIContext.Provider
      value={{
        authModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        reportModalOpen,
        openReportModal,
        closeReportModal,
        chatOpen,
        setChatOpen,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
}
