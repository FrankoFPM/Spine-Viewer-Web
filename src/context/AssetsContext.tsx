import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { UploadedAsset } from '@/types';

interface AssetsContextValue {
  assets: UploadedAsset[];
  setAssets: React.Dispatch<React.SetStateAction<UploadedAsset[]>>;
  addAsset: (asset: UploadedAsset) => void;
}

const AssetsContext = createContext<AssetsContextValue | null>(null);

export function AssetsProvider({ children }: { children: ReactNode }) {
  const [assets, setAssets] = useState<UploadedAsset[]>([
    { name: '', id: 0, spine: null },
  ]);

  const addAsset = useCallback((asset: UploadedAsset) => {
    setAssets((prev) => [...prev, asset]);
  }, []);

  return (
    <AssetsContext.Provider value={{ assets, setAssets, addAsset }}>
      {children}
    </AssetsContext.Provider>
  );
}

export function useAssetsContext(): AssetsContextValue {
  const ctx = useContext(AssetsContext);
  if (!ctx) throw new Error('useAssetsContext must be used within AssetsProvider');
  return ctx;
}
