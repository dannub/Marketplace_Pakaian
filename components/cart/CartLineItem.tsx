"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartLine } from "@/lib/cart-context";
import { useCart } from "@/lib/cart-context";
import { getProductBySlug, productImage } from "@/data/products";
import { formatIDR } from "@/lib/currency";

export function CartLineItem({ line }: { line: CartLine }) {
  const { updateQuantity, removeLine } = useCart();
  const product = getProductBySlug(line.productSlug);
  if (!product) return null;

  const variantText = [line.size && `Ukuran ${line.size}`, line.color].filter(Boolean).join(" · ");

  return (
    <div className="flex gap-4 border-b border-ink-black/20 py-5">
      <Link href={`/product/${product.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden bg-cool-grey/30">
        <Image src={productImage(product, 0, 300)} alt={product.name} fill className="object-cover" sizes="96px" />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/product/${product.slug}`} className="text-sm font-medium hover:text-electric-blue">
              {product.name}
            </Link>
            {variantText && <p className="mt-1 truncate text-xs text-muted">{variantText}</p>}
          </div>
          <button
            type="button"
            onClick={() => removeLine(line.id)}
            aria-label="Hapus dari keranjang"
            className="shrink-0 text-muted transition hover:text-coral-red"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-3 border border-ink-black/20 px-2 py-1">
            <button
              type="button"
              onClick={() => updateQuantity(line.id, line.quantity - 1)}
              className="flex h-6 w-6 items-center justify-center transition hover:bg-cool-grey/30"
              aria-label="Kurangi jumlah"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-5 text-center text-xs font-medium">{line.quantity}</span>
            <button
              type="button"
              onClick={() => updateQuantity(line.id, line.quantity + 1)}
              className="flex h-6 w-6 items-center justify-center transition hover:bg-cool-grey/30"
              aria-label="Tambah jumlah"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
          <span className="text-sm font-semibold">{formatIDR(product.price * line.quantity)}</span>
        </div>
      </div>
    </div>
  );
}
