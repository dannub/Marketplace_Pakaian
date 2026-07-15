"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useWishlist } from "@/lib/wishlist-context";
import { getProductBySlug } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export function WishlistClient() {
  const { slugs, count, isHydrated, clearWishlist } = useWishlist();

  const products = slugs
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  if (!isHydrated) {
    return <div className="mx-auto max-w-7xl px-4 py-16 md:px-6" />;
  }

  if (products.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center md:px-6">
        <div className="flex h-16 w-16 items-center justify-center border border-ink-black/20">
          <Heart className="h-7 w-7 text-ink-black" />
        </div>
        <h1 className="mt-6 font-heading text-2xl">Belum ada produk di wishlist kamu</h1>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Simpan produk favoritmu dengan mengetuk ikon hati di setiap kartu produk, biar mudah ditemukan lagi nanti.
        </p>
        <Link
          href="/koleksi"
          className="mt-6 inline-flex items-center gap-2 bg-ink-black px-6 py-3 text-sm font-semibold text-pure-white transition hover:bg-electric-blue"
        >
          Jelajahi Koleksi
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="label-tag text-xs text-muted">Tersimpan</p>
          <h1 className="font-heading mt-2 text-[32px] md:text-[38px]">Wishlist Kamu</h1>
          <p className="mt-1 text-sm text-muted">{count} produk tersimpan</p>
        </div>
        <button
          type="button"
          onClick={clearWishlist}
          className="text-xs font-medium text-coral-red transition hover:opacity-70"
        >
          Kosongkan wishlist
        </button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6">
        {products.map((product, index) => (
          <ProductCard key={product.slug} product={product} priority={index < 4} />
        ))}
      </div>
    </div>
  );
}
