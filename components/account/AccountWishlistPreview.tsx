"use client";

import { useWishlist } from "@/lib/wishlist-context";
import { AccountProductRow } from "./AccountProductRow";

export function AccountWishlistPreview() {
  const { slugs, isHydrated } = useWishlist();

  return (
    <AccountProductRow
      title="Wishlist"
      viewAllHref="/wishlist"
      slugs={slugs}
      isHydrated={isHydrated}
      emptyMessage="Belum ada produk favorit."
    />
  );
}
