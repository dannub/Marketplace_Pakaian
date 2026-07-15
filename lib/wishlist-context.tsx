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

type WishlistContextValue = {
  slugs: string[];
  count: number;
  isWishlisted: (slug: string) => boolean;
  toggleWishlist: (slug: string) => boolean;
  removeFromWishlist: (slug: string) => void;
  clearWishlist: () => void;
  isHydrated: boolean;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);
const STORAGE_KEY = "mono-studio-wishlist";

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sinkronisasi awal dari localStorage, bukan derived state
      if (saved) setSlugs(JSON.parse(saved));
    } catch {
      // localStorage tidak tersedia, lanjut dengan wishlist kosong
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
  }, [slugs, isHydrated]);

  const isWishlisted = useCallback((slug: string) => slugs.includes(slug), [slugs]);

  const toggleWishlist = useCallback((slug: string) => {
    let added = false;
    setSlugs((prev) => {
      if (prev.includes(slug)) {
        added = false;
        return prev.filter((item) => item !== slug);
      }
      added = true;
      return [slug, ...prev];
    });
    return added;
  }, []);

  const removeFromWishlist = useCallback((slug: string) => {
    setSlugs((prev) => prev.filter((item) => item !== slug));
  }, []);

  const clearWishlist = useCallback(() => setSlugs([]), []);

  const value = useMemo<WishlistContextValue>(
    () => ({
      slugs,
      count: slugs.length,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
      clearWishlist,
      isHydrated,
    }),
    [slugs, isWishlisted, toggleWishlist, removeFromWishlist, clearWishlist, isHydrated],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist harus dipakai di dalam WishlistProvider");
  return context;
}
