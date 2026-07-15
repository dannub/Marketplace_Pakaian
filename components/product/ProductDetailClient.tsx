"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Minus, Plus, MessageCircle, Star } from "lucide-react";
import { ProductGallery } from "./ProductGallery";
import { OutfitStylist } from "./OutfitStylist";
import { SizeRecommender } from "./SizeRecommender";
import { ProductStoryTimeline } from "./ProductStoryTimeline";
import type { Product } from "@/data/products";
import { formatIDR, formatSold } from "@/lib/currency";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/components/shared/Toast";
import { useRecentlyViewed } from "@/lib/recently-viewed-context";
import { buildWhatsappLink, productInquiryMessage } from "@/lib/whatsapp";
import { Reveal } from "@/components/shared/Reveal";

export function ProductDetailClient({
  product,
  categoryName,
}: {
  product: Product;
  categoryName: string;
}) {
  const router = useRouter();
  const { addLine } = useCart();
  const { showToast } = useToast();
  const { addViewed } = useRecentlyViewed();

  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    addViewed(product.slug);
  }, [product.slug, addViewed]);

  const isSale = Boolean(product.discountLabel);
  const lowStock = product.sold > 1500;
  const totalPrice = product.price * quantity;

  function handleAddToCart(redirectToCheckout: boolean) {
    addLine({
      productSlug: product.slug,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });
    if (redirectToCheckout) {
      router.push("/checkout");
    } else {
      showToast(`${product.name} ditambahkan ke keranjang`);
    }
  }

  return (
    <div className="pb-28 md:pb-0">
      <div className="grid gap-10 md:grid-cols-2 md:gap-12">
        <div>
          <nav className="mb-4 flex items-center gap-1.5 text-xs text-muted">
            <Link href="/koleksi" className="underline-hover hover:text-ink-black">
              Koleksi
            </Link>
            <span aria-hidden>/</span>
            <Link href={`/koleksi?category=${product.categorySlug}`} className="underline-hover hover:text-ink-black">
              {categoryName}
            </Link>
          </nav>
          <div className="md:sticky md:top-24">
            <ProductGallery product={product} />
          </div>
        </div>

        <div>
          <h1 className="font-heading text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="flex items-center gap-1 font-medium text-ink-black">
              <Star className="h-4 w-4 fill-ink-black text-ink-black" />
              {product.rating.toFixed(1)}
            </span>
            <span aria-hidden>&middot;</span>
            <span>{formatSold(product.sold)}</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className={`font-heading text-3xl font-semibold ${isSale ? "text-coral-red" : "text-ink-black"}`}>
              {formatIDR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-base text-muted line-through">{formatIDR(product.originalPrice)}</span>
            )}
            {product.discountLabel && (
              <span className="label-tag bg-coral-red px-2.5 py-1 text-[10px] text-pure-white">
                {product.discountLabel}
              </span>
            )}
          </div>

          <p className="mt-5 text-[15px] leading-relaxed text-ink-black/85">{product.shortDescription}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{product.description}</p>

          {/* Warna */}
          {product.colors.length > 0 && (
            <div className="mt-6 border-t border-border pt-6">
              <p className="label-tag text-[11px] text-muted">
                Warna <span className="text-ink-black">— {selectedColor}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    type="button"
                    title={color.name}
                    aria-label={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`h-8 w-8 border transition ${
                      selectedColor === color.name
                        ? "border-electric-blue ring-2 ring-electric-blue"
                        : "border-border"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Ukuran */}
          {product.sizes.length > 0 && (
            <div className="mt-6 border-t border-border pt-6">
              <div className="flex items-center justify-between">
                <p className="label-tag text-[11px] text-muted">Ukuran</p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen((prev) => !prev)}
                  className="text-xs font-medium text-electric-blue underline-hover"
                >
                  Panduan Ukuran
                </button>
              </div>

              {sizeGuideOpen && (
                <div className="mt-3 border border-border bg-ice-white p-3.5 text-xs leading-relaxed text-muted">
                  Ukuran mengikuti standar lokal MONO Studio. Jika ragu memilih antara dua ukuran, kami sarankan
                  memilih yang lebih besar. Masih bingung? Hubungi kami via WhatsApp di bawah untuk rekomendasi
                  ukuran yang pas.
                </div>
              )}

              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[3rem] border px-3.5 py-2.5 text-sm transition ${
                      selectedSize === size
                        ? "border-electric-blue bg-electric-blue text-pure-white"
                        : "border-border text-ink-black hover:border-electric-blue"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {lowStock && <p className="mt-3 text-xs font-medium text-coral-red">Stok hampir habis</p>}

              <SizeRecommender product={product} onRecommend={setSelectedSize} />
            </div>
          )}

          {/* Jumlah */}
          <div className="mt-6 flex items-center gap-4 border-t border-border pt-6">
            <span className="text-sm font-medium text-ink-black/80">Jumlah</span>
            <div className="flex items-center gap-3 border border-border px-2 py-1.5">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                className="flex h-7 w-7 items-center justify-center transition hover:bg-ice-white"
                aria-label="Kurangi jumlah"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-6 text-center text-sm font-medium">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((prev) => prev + 1)}
                className="flex h-7 w-7 items-center justify-center transition hover:bg-ice-white"
                aria-label="Tambah jumlah"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <span className="ml-auto font-heading text-xl font-semibold">{formatIDR(totalPrice)}</span>
          </div>

          {/* CTA — desktop inline */}
          <div className="mt-6 hidden gap-3 md:flex">
            <button
              type="button"
              onClick={() => handleAddToCart(false)}
              className="flex-1 bg-electric-blue px-6 py-3.5 text-sm font-semibold text-pure-white transition hover:opacity-90"
            >
              Tambah ke Keranjang
            </button>
            <button
              type="button"
              onClick={() => handleAddToCart(true)}
              className="flex-1 border border-ink-black px-6 py-3.5 text-sm font-semibold text-ink-black transition hover:bg-ink-black hover:text-pure-white"
            >
              Beli Sekarang
            </button>
          </div>
          <div className="mt-3 hidden md:block">
            <a
              href={buildWhatsappLink(productInquiryMessage(product.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-border px-6 py-3.5 text-sm font-medium text-ink-black/80 transition hover:border-electric-blue hover:text-electric-blue"
            >
              <MessageCircle className="h-4 w-4" />
              Tanya via WhatsApp
            </a>
          </div>

          {/* WhatsApp link — mobile (sticky add-to-cart bar covers the primary CTAs) */}
          <div className="mt-6 md:hidden">
            <a
              href={buildWhatsappLink(productInquiryMessage(product.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-border px-6 py-3.5 text-sm font-medium text-ink-black/80 transition hover:border-electric-blue hover:text-electric-blue"
            >
              <MessageCircle className="h-4 w-4" />
              Tanya via WhatsApp
            </a>
          </div>

          {/* Info accordion */}
          <div className="mt-8 border-t border-border">
            <details className="group border-b border-border py-4">
              <summary className="label-tag flex cursor-pointer list-none items-center justify-between text-[11px] text-ink-black">
                Informasi Pengiriman
                <span className="text-muted transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Dikirim dalam 1-2 hari kerja dari Jakarta. Estimasi tiba tergantung kurir dan lokasi tujuan.
              </p>
            </details>
            <details className="group border-b border-border py-4">
              <summary className="label-tag flex cursor-pointer list-none items-center justify-between text-[11px] text-ink-black">
                Material
                <span className="text-muted transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{product.material}</p>
            </details>
            <details className="group border-b border-border py-4">
              <summary className="label-tag flex cursor-pointer list-none items-center justify-between text-[11px] text-ink-black">
                Perawatan
                <span className="text-muted transition group-open:rotate-45">+</span>
              </summary>
              <ul className="mt-3 list-disc space-y-1 pl-4 text-sm leading-relaxed text-muted">
                {product.care.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>

      <Reveal className="mt-16 border-t border-border pt-12">
        <OutfitStylist product={product} />
      </Reveal>

      <Reveal className="mt-16 border-t border-border pt-12">
        <ProductStoryTimeline product={product} />
      </Reveal>

      {/* Sticky mobile CTA bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-border bg-pure-white p-4 md:hidden">
        <button
          type="button"
          onClick={() => handleAddToCart(false)}
          className="flex-1 bg-electric-blue px-4 py-3 text-sm font-semibold text-pure-white transition hover:opacity-90"
        >
          Tambah ke Keranjang
        </button>
        <button
          type="button"
          onClick={() => handleAddToCart(true)}
          className="flex-1 border border-ink-black px-4 py-3 text-sm font-semibold text-ink-black transition hover:bg-ink-black hover:text-pure-white"
        >
          Beli Sekarang
        </button>
      </div>
    </div>
  );
}
