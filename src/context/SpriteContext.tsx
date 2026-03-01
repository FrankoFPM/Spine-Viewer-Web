import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { SpriteEntry } from '@/types';

interface SpriteContextValue {
  sprites: SpriteEntry[];
  setSprites: React.Dispatch<React.SetStateAction<SpriteEntry[]>>;
  addSprite: (sprite: SpriteEntry) => void;
}

const SpriteContext = createContext<SpriteContextValue | null>(null);

export function SpriteProvider({ children }: { children: ReactNode }) {
  const [sprites, setSprites] = useState<SpriteEntry[]>([
    { asset: null, name: 'yukikaze' },
  ]);

  const addSprite = useCallback((sprite: SpriteEntry) => {
    setSprites((prev) => [...prev, sprite]);
  }, []);

  return (
    <SpriteContext.Provider value={{ sprites, setSprites, addSprite }}>
      {children}
    </SpriteContext.Provider>
  );
}

export function useSpriteContext(): SpriteContextValue {
  const ctx = useContext(SpriteContext);
  if (!ctx) throw new Error('useSpriteContext must be used within SpriteProvider');
  return ctx;
}
