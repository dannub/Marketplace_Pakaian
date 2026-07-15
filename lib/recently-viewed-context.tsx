"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const MAX_RECENT = 10;

type RecentlyViewedContextValue = {
  slugs: string[];
  addViewed: (slug: string) => void;
  clearViewed: () => void;
  isHydrated: boolean;
};

const RecentlyViewedContext = createContext<RecentlyViewedContextValue | null>(null);
const STORAGE_KEY = "mono-studio-recently-viewed";

export function RecentlyViewedProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sinkronisasi awal dari localStorage, bukan derived state
      if (saved) setSlugs(JSON.parse(saved));
    } catch {
      // localStorage tidak tersedia, lanjut dengan daftar kosong
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
  }, [slugs, isHydrated]);

  const addViewed = useCallback((slug: string) => {
    setSlugs((prev) => [slug, ...prev.filter((item) => item !== slug)].slice(0, MAX_RECENT));
  }, []);

  const clearViewed = useCallback(() => setSlugs([]), []);

  const value = useMemo<RecentlyViewedContextValue>(
    () => ({ slugs, addViewed, clearViewed, isHydrated }),
    [slugs, addViewed, clearViewed, isHydrated],
  );

  return <RecentlyViewedContext.Provider value={value}>{children}</RecentlyViewedContext.Provider>;
}

export function useRecentlyViewed() {
  const context = useContext(RecentlyViewedContext);
  if (!context) throw new Error("useRecentlyViewed harus dipakai di dalam RecentlyViewedProvider");
  return context;
}
