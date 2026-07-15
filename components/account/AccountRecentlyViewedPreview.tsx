"use client";

import { useRecentlyViewed } from "@/lib/recently-viewed-context";
import { AccountProductRow } from "./AccountProductRow";

export function AccountRecentlyViewedPreview() {
  const { slugs, isHydrated } = useRecentlyViewed();

  return (
    <AccountProductRow
      title="Koleksi Terakhir Dilihat"
      slugs={slugs}
      isHydrated={isHydrated}
      emptyMessage="Belum ada produk yang kamu lihat."
    />
  );
}
