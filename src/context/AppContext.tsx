import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Application } from 'pixi.js';

interface AppContextValue {
  app: Application | null;
  setApp: React.Dispatch<React.SetStateAction<Application | null>>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [app, setApp] = useState<Application | null>(null);

  return (
    <AppContext.Provider value={{ app, setApp }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
