"use client";

import Image from "next/image";
import Link from "next/link";
import { getProductBySlug, productImage } from "@/data/products";
import { formatIDR } from "@/lib/currency";

/**
 * Compact horizontal-scroll thumbnail row shared by the account page's
 * "Wishlist" and "Koleksi Terakhir Dilihat" sections, so both keep the exact
 * same visual style regardless of which context feeds them.
 */
export function AccountProductRow({
  title,
  viewAllHref,
  slugs,
  isHydrated,
  emptyMessage,
  limit = 6,
}: {
  title: string;
  viewAllHref?: string;
  slugs: string[];
  isHydrated: boolean;
  emptyMessage: string;
  limit?: number;
}) {
  const products = slugs
    .slice(0, limit)
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <div className="border border-ink-black/20 bg-pure-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">{title}</p>
        {viewAllHref && (
          <Link href={viewAllHref} className="text-xs font-medium text-electric-blue">
            Lihat semua
          </Link>
        )}
      </div>

      {!isHydrated ? (
        <div className="mt-4 h-[60px]" />
      ) : products.length === 0 ? (
        <p className="mt-4 text-sm text-muted">{emptyMessage}</p>
      ) : (
        <div className="mt-4 flex gap-4 overflow-x-auto pb-1">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/product/${product.slug}`}
              className="flex shrink-0 items-center gap-2.5"
            >
              <div className="relative h-[60px] w-[60px] shrink-0 overflow-hidden bg-cool-grey/30">
                <Image src={productImage(product, 0, 160)} alt={product.name} fill className="object-cover" sizes="60px" />
              </div>
              <div className="max-w-[100px]">
                <p className="truncate text-xs font-medium">{product.name}</p>
                <p className="text-xs text-muted">{formatIDR(product.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
