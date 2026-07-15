"use client";

import { useRecentlyViewed } from "@/lib/recently-viewed-context";
import { getProductBySlug } from "@/data/products";
import { ProductRail } from "@/components/home/ProductRail";
import { SectionHeader } from "@/components/home/SectionHeader";

/**
 * Renders nothing until there's real history — avoids an empty section
 * flashing in during hydration on first-ever visit. Used on the homepage
 * and on PDP (with `excludeSlug` set to the product currently being viewed).
 */
export function RecentlyViewedRail({
  excludeSlug,
  eyebrow = "Untukmu",
  title = "Baru Dilihat",
  description = "Lanjutkan dari koleksi yang baru saja kamu lihat.",
  tone = "light",
  className = "",
}: {
  excludeSlug?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  tone?: "light" | "dark";
  /** Wrapper classes (e.g. section spacing/border) — applied only when there's content to show. */
  className?: string;
}) {
  const { slugs, isHydrated } = useRecentlyViewed();

  const products = slugs
    .filter((slug) => slug !== excludeSlug)
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  if (!isHydrated || products.length === 0) return null;

  return (
    <section className={className}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} tone={tone} />
      <ProductRail products={products} />
    </section>
  );
}
