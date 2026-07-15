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

export const MAX_COMPARE = 4;

type ToggleResult = "added" | "removed" | "max-reached";

type CompareContextValue = {
  slugs: string[];
  count: number;
  maxCompare: number;
  isComparing: (slug: string) => boolean;
  toggleCompare: (slug: string) => ToggleResult;
  removeFromCompare: (slug: string) => void;
  clearCompare: () => void;
  isHydrated: boolean;
};

const CompareContext = createContext<CompareContextValue | null>(null);
const STORAGE_KEY = "mono-studio-compare";

export function CompareProvider({ children }: { children: ReactNode }) {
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

  const isComparing = useCallback((slug: string) => slugs.includes(slug), [slugs]);

  const toggleCompare = useCallback((slug: string): ToggleResult => {
    let result: ToggleResult = "added";
    setSlugs((prev) => {
      if (prev.includes(slug)) {
        result = "removed";
        return prev.filter((item) => item !== slug);
      }
      if (prev.length >= MAX_COMPARE) {
        result = "max-reached";
        return prev;
      }
      result = "added";
      return [...prev, slug];
    });
    return result;
  }, []);

  const removeFromCompare = useCallback((slug: string) => {
    setSlugs((prev) => prev.filter((item) => item !== slug));
  }, []);

  const clearCompare = useCallback(() => setSlugs([]), []);

  const value = useMemo<CompareContextValue>(
    () => ({
      slugs,
      count: slugs.length,
      maxCompare: MAX_COMPARE,
      isComparing,
      toggleCompare,
      removeFromCompare,
      clearCompare,
      isHydrated,
    }),
    [slugs, isComparing, toggleCompare, removeFromCompare, clearCompare, isHydrated],
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) throw new Error("useCompare harus dipakai di dalam CompareProvider");
  return context;
}
