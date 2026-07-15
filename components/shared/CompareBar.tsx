"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useCompare } from "@/lib/compare-context";
import { getProductBySlug, productImage } from "@/data/products";

/**
 * Floating bar that appears once the user starts comparing products from any
 * `ProductCard`. Lives once at the store layout level so state (and the bar)
 * persists across navigation. Kept out of the way at the very bottom, above
 * the mobile PDP add-to-cart bar's z-index range but never overlapping the
 * chat widget (bottom-right) since it spans full width instead.
 */
export function CompareBar() {
  const { slugs, count, maxCompare, removeFromCompare, clearCompare } = useCompare();

  const products = slugs.map((slug) => getProductBySlug(slug)).filter(Boolean) as NonNullable<
    ReturnType<typeof getProductBySlug>
  >[];

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-ink-black text-pure-white"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 md:px-6">
            <p className="label-tag hidden shrink-0 text-[11px] text-pure-white/70 sm:block">
              Bandingkan ({count}/{maxCompare})
            </p>

            <div className="flex flex-1 items-center gap-2 overflow-x-auto">
              {products.map((product) => (
                <div key={product.slug} className="relative h-12 w-12 shrink-0 overflow-hidden bg-cool-grey/30">
                  <Image src={productImage(product, 0, 120)} alt={product.name} fill className="object-cover" sizes="48px" />
                  <button
                    type="button"
                    aria-label={`Hapus ${product.name} dari perbandingan`}
                    onClick={() => removeFromCompare(product.slug)}
                    className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center bg-ink-black/80 text-pure-white"
                  >
                    <X className="h-2.5 w-2.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={clearCompare}
                className="hidden px-3 py-2.5 text-xs font-medium text-pure-white/60 transition hover:text-pure-white sm:block"
              >
                Hapus semua
              </button>
              <Link
                href="/compare"
                className={`label-tag flex items-center gap-1.5 px-4 py-2.5 text-[11px] transition ${
                  count >= 2 ? "bg-electric-blue text-pure-white hover:opacity-90" : "bg-pure-white/15 text-pure-white/50"
                }`}
                aria-disabled={count < 2}
                onClick={(event) => {
                  if (count < 2) event.preventDefault();
                }}
              >
                Bandingkan Sekarang
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
