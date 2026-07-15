"use client";

import Image from "next/image";
import Link from "next/link";
import { GitCompare, Heart, Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { productImage } from "@/data/products";
import { formatIDR } from "@/lib/currency";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/components/shared/Toast";
import { useWishlist } from "@/lib/wishlist-context";
import { useCompare } from "@/lib/compare-context";

/**
 * Atomic product tile used across the homepage, /koleksi listing, and
 * related-product rails. Deliberately card-less: no rounded corners, no
 * shadow, no white card background — just image + minimal copy, per the
 * fashion-forward grid direction (see VISUAL IDENTITY brief).
 *
 * `aspectClassName` lets the parent grid control the image ratio (portrait,
 * tall/featured, square for accessories) without this component needing to
 * know about grid layout/spanning.
 */
export function ProductCard({
  product,
  priority = false,
  aspectClassName = "aspect-[3/4]",
  className = "",
  hideQuickActions = false,
}: {
  product: Product;
  priority?: boolean;
  aspectClassName?: string;
  className?: string;
  /** Hide the wishlist/compare icon stack — used inside pickers like Outfit Builder or Compare itself. */
  hideQuickActions?: boolean;
}) {
  const { addLine } = useCart();
  const { showToast } = useToast();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { isComparing, toggleCompare } = useCompare();
  const secondaryImage = productImage(product, 1, 900);
  const isSale = Boolean(product.discountLabel);
  const isNew = !isSale && product.tags.includes("new");
  const wishlisted = isWishlisted(product.slug);
  const comparing = isComparing(product.slug);

  function handleQuickAdd(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    addLine({ productSlug: product.slug, size: product.sizes[0], color: product.colors[0]?.name });
    showToast(`${product.name} ditambahkan ke keranjang`);
  }

  function handleToggleWishlist(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    const added = toggleWishlist(product.slug);
    showToast(added ? `${product.name} disimpan ke wishlist` : `${product.name} dihapus dari wishlist`);
  }

  function handleToggleCompare(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    const result = toggleCompare(product.slug);
    if (result === "max-reached") {
      showToast("Maksimal 4 produk untuk dibandingkan");
    } else if (result === "added") {
      showToast(`${product.name} ditambahkan ke Bandingkan`);
    } else {
      showToast(`${product.name} dihapus dari Bandingkan`);
    }
  }

  return (
    <Link href={`/product/${product.slug}`} className={`group block w-full ${className}`}>
      <div className={`relative w-full overflow-hidden bg-cool-grey/30 ${aspectClassName}`}>
        <Image
          src={productImage(product, 0, 900)}
          alt={product.name}
          fill
          priority={priority}
          className="object-cover transition-opacity duration-500 group-hover:opacity-0"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <Image
          src={secondaryImage}
          alt=""
          fill
          aria-hidden
          className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          sizes="(max-width: 768px) 50vw, 25vw"
        />

        {isSale && (
          <span className="label-tag absolute left-0 top-0 bg-coral-red px-2.5 py-1.5 text-[10px] text-pure-white">
            {product.discountLabel}
          </span>
        )}
        {isNew && (
          <span className="label-tag absolute left-0 top-0 bg-ink-black px-2.5 py-1.5 text-[10px] text-pure-white">
            Baru
          </span>
        )}

        {!hideQuickActions && (
          <div className="absolute right-2 top-2 z-10 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={handleToggleWishlist}
              aria-label={wishlisted ? "Hapus dari wishlist" : "Simpan ke wishlist"}
              aria-pressed={wishlisted}
              className={`flex h-8 w-8 items-center justify-center backdrop-blur-sm transition ${
                wishlisted ? "bg-electric-blue text-pure-white" : "bg-pure-white/90 text-ink-black hover:bg-ink-black hover:text-pure-white"
              }`}
            >
              <Heart className="h-3.5 w-3.5" fill={wishlisted ? "currentColor" : "none"} />
            </button>
            <button
              type="button"
              onClick={handleToggleCompare}
              aria-label={comparing ? "Hapus dari perbandingan" : "Tambah ke perbandingan"}
              aria-pressed={comparing}
              className={`flex h-8 w-8 items-center justify-center backdrop-blur-sm transition ${
                comparing ? "bg-electric-blue text-pure-white" : "bg-pure-white/90 text-ink-black hover:bg-ink-black hover:text-pure-white"
              }`}
            >
              <GitCompare className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="flex w-full items-center justify-center gap-1.5 bg-ink-black py-2.5 text-xs font-medium text-pure-white transition hover:bg-electric-blue"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Cepat
          </button>
        </div>
      </div>

      <div className="mt-3 space-y-1.5">
        <h3 className="truncate text-sm font-medium text-ink-black">{product.name}</h3>

        {product.colors.length > 0 && (
          <div className="flex items-center gap-1.5">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="h-3 w-3 shrink-0 border border-ink-black/15"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        )}

        <div className="flex items-baseline gap-2">
          <span className={`text-sm font-semibold ${isSale ? "text-coral-red" : "text-ink-black"}`}>
            {formatIDR(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-muted line-through">{formatIDR(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
