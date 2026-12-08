import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { DEFAULT_STORE_CONFIG } from '../data/seedData';
import {
  fetchProofs,
  fetchReviews,
  fetchStock,
  fetchStoreConfig,
  fetchUpdates,
} from '../lib/storeApi';
import type { ProofItem, ReviewItem, StockItem, StoreConfig, UpdateItem } from '../types/store';

interface StoreContextValue {
  config: StoreConfig;
  stock: StockItem[];
  proofs: ProofItem[];
  reviews: ReviewItem[];
  updates: UpdateItem[];
  loading: boolean;
  refreshAll: (adminMode?: boolean) => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<StoreConfig>(DEFAULT_STORE_CONFIG);
  const [stock, setStock] = useState<StockItem[]>([]);
  const [proofs, setProofs] = useState<ProofItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [updates, setUpdates] = useState<UpdateItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshAll = useCallback(async (adminMode = false) => {
    setLoading(true);
    try {
      const [cfg, stk, prf, rev, upd] = await Promise.all([
        fetchStoreConfig(),
        fetchStock(adminMode),
        fetchProofs(),
        fetchReviews(adminMode),
        fetchUpdates(adminMode),
      ]);
      setConfig(cfg);
      setStock(stk);
      setProofs(prf);
      setReviews(rev);
      setUpdates(upd);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshAll(false);
  }, [refreshAll]);

  return (
    <StoreContext.Provider value={{ config, stock, proofs, reviews, updates, loading, refreshAll }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
