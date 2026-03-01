import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Id } from 'react-toastify';

interface ToastContextValue {
  toastId: Id | null;
  setToastId: React.Dispatch<React.SetStateAction<Id | null>>;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toastId, setToastId] = useState<Id | null>(null);

  return (
    <ToastContext.Provider value={{ toastId, setToastId }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToastContext(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToastContext must be used within ToastProvider');
  return ctx;
}
