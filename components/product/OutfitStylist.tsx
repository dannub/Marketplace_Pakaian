"use client";

import { useMemo } from "react";
import type { Product } from "@/data/products";
import { getOutfitProducts, getOutfitsForGender, getOutfitsForProduct } from "@/data/outfits";
import { ProductCard } from "@/components/product/ProductCard";
import { AiThinking } from "@/components/shared/AiThinking";
import { useAiDelay } from "@/lib/use-ai-delay";

/**
 * "Lengkapi Gaya Ini" — an AI-styling-flavored section that surfaces
 * curated look(s) built around the product being viewed. Distinct from the
 * plain "related products" rail elsewhere on the page: this is framed as a
 * styling suggestion (whole outfit, coordinated by color/vibe), not a
 * generic "you might also like".
 */
export function OutfitStylist({ product }: { product: Product }) {
  const isThinking = useAiDelay(product.slug);

  const outfits = useMemo(() => {
    const direct = getOutfitsForProduct(product.slug);
    if (direct.length > 0) return direct.slice(0, 2);
    const fallbackGender = product.gender === "unisex" ? "wanita" : product.gender;
    return getOutfitsForGender(fallbackGender).slice(0, 2);
  }, [product.slug, product.gender]);

  if (outfits.length === 0) return null;

  return (
    <section>
      <span className="label-tag inline-block bg-soft-lavender px-2.5 py-1.5 text-[10px] text-ink-black">
        ✨ Direkomendasikan AI
      </span>
      <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight">Lengkapi Gaya Ini</h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
        Berdasarkan gaya dan warna produk ini, berikut padu-padan yang cocok — bukan sekadar produk serupa, tapi satu
        tampilan lengkap yang sudah kami susun.
      </p>

      <div className="mt-6">
        {isThinking ? (
          <AiThinking label="AI menyusun outfit lengkap untukmu..." />
        ) : (
          <div className="space-y-8">
            {outfits.map((outfit) => {
              const outfitProducts = getOutfitProducts(outfit).filter((item) => item.slug !== product.slug);
              if (outfitProducts.length === 0) return null;

              return (
                <div key={outfit.id}>
                  <h3 className="text-sm font-medium text-ink-black">
                    AI merekomendasikan: <span className="font-semibold">{outfit.title}</span>
                  </h3>
                  <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
                    {outfitProducts.map((item) => (
                      <ProductCard
                        key={item.id}
                        product={item}
                        aspectClassName="aspect-[3/4]"
                        hideQuickActions
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
