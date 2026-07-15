"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GitCompare, ShoppingBag, X } from "lucide-react";
import { useCompare, MAX_COMPARE } from "@/lib/compare-context";
import { getProductBySlug, productImage, type Product } from "@/data/products";
import { formatIDR, formatSold } from "@/lib/currency";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/components/shared/Toast";

type Row = {
  label: string;
  render: (product: Product) => React.ReactNode;
};

const rows: Row[] = [
  {
    label: "Harga",
    render: (product) => (
      <div className="flex flex-col gap-1">
        <span className={`text-sm font-semibold ${product.discountLabel ? "text-coral-red" : "text-ink-black"}`}>
          {formatIDR(product.price)}
        </span>
        {product.originalPrice && (
          <span className="text-xs text-muted line-through">{formatIDR(product.originalPrice)}</span>
        )}
      </div>
    ),
  },
  {
    label: "Rating & Terjual",
    render: (product) => (
      <div className="text-sm text-foreground/80">
        <p>⭐ {product.rating.toFixed(1)}</p>
        <p className="mt-1 text-xs text-muted">{formatSold(product.sold)}</p>
      </div>
    ),
  },
  {
    label: "Material",
    render: (product) => <p className="text-sm text-foreground/80">{product.material}</p>,
  },
  {
    label: "Perawatan",
    render: (product) => (
      <ul className="space-y-1 text-xs text-muted">
        {product.care.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>
    ),
  },
  {
    label: "Ukuran",
    render: (product) => (
      <div className="flex flex-wrap gap-1.5">
        {product.sizes.map((size) => (
          <span key={size} className="border border-border px-2 py-1 text-[11px] text-foreground/80">
            {size}
          </span>
        ))}
      </div>
    ),
  },
  {
    label: "Warna",
    render: (product) => (
      <div className="flex flex-wrap gap-1.5">
        {product.colors.map((color) => (
          <span
            key={color.name}
            title={color.name}
            className="h-5 w-5 shrink-0 border border-ink-black/15"
            style={{ backgroundColor: color.hex }}
          />
        ))}
      </div>
    ),
  },
];

export function CompareTable() {
  const { slugs, removeFromCompare, clearCompare, isHydrated } = useCompare();
  const { addLine } = useCart();
  const { showToast } = useToast();

  const products = slugs
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is Product => Boolean(product));

  function handleAddToCart(product: Product) {
    addLine({ productSlug: product.slug, size: product.sizes[0], color: product.colors[0]?.name });
    showToast(`${product.name} ditambahkan ke keranjang`);
  }

  const header = (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="label-tag text-xs text-muted">Bandingkan</p>
        <h1 className="font-heading mt-2 text-[32px] md:text-[38px]">Bandingkan Produk</h1>
        <p className="mt-1 text-sm text-muted">Maksimal {MAX_COMPARE} produk sekaligus</p>
      </div>
      {products.length > 0 && (
        <button
          type="button"
          onClick={clearCompare}
          className="text-xs font-medium text-coral-red transition hover:opacity-70"
        >
          Kosongkan perbandingan
        </button>
      )}
    </div>
  );

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
        {header}
      </div>
    );
  }

  if (products.length < 2) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
        {header}
        <div className="mt-16 flex flex-col items-center px-4 py-8 text-center">
          <div className="flex h-16 w-16 items-center justify-center border border-ink-black/20">
            <GitCompare className="h-7 w-7 text-ink-black" />
          </div>
          <h2 className="mt-6 font-heading text-2xl">Belum cukup produk untuk dibandingkan</h2>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Pilih minimal 2 produk lewat ikon perbandingan di setiap kartu produk, lalu kembali ke sini.
          </p>
          <Link
            href="/koleksi"
            className="mt-6 inline-flex items-center gap-2 bg-ink-black px-6 py-3 text-sm font-semibold text-pure-white transition hover:bg-electric-blue"
          >
            Jelajahi Koleksi
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      {header}

      <div className="mt-8 overflow-x-auto">
        <div
          className="grid min-w-max"
          style={{ gridTemplateColumns: `140px repeat(${products.length}, minmax(200px, 1fr))` }}
        >
          {/* Foto & nama */}
          <div className="border-b border-border" />
          {products.map((product) => (
            <div key={product.slug} className="relative border-b border-border px-3 pb-4">
              <button
                type="button"
                onClick={() => removeFromCompare(product.slug)}
                aria-label={`Hapus ${product.name} dari perbandingan`}
                className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center bg-pure-white/90 text-ink-black transition hover:bg-ink-black hover:text-pure-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              <Link href={`/product/${product.slug}`} className="block">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-cool-grey/30">
                  <Image
                    src={productImage(product, 0, 480)}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
                <p className="mt-3 text-sm font-medium text-ink-black">{product.name}</p>
              </Link>
            </div>
          ))}

          {/* Baris data */}
          {rows.map((row) => (
            <div key={row.label} className="contents">
              <div className="flex items-start border-b border-border py-4 pr-3 text-xs font-semibold uppercase tracking-wide text-muted">
                {row.label}
              </div>
              {products.map((product) => (
                <div key={product.slug} className="border-b border-border px-3 py-4">
                  {row.render(product)}
                </div>
              ))}
            </div>
          ))}

          {/* Aksi */}
          <div className="py-4 pr-3" />
          {products.map((product) => (
            <div key={product.slug} className="flex flex-col gap-2 py-4 px-3">
              <button
                type="button"
                onClick={() => handleAddToCart(product)}
                className="flex items-center justify-center gap-1.5 bg-ink-black px-3 py-2.5 text-xs font-medium text-pure-white transition hover:bg-electric-blue"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Tambah ke Keranjang
              </button>
              <button
                type="button"
                onClick={() => removeFromCompare(product.slug)}
                className="flex items-center justify-center gap-1.5 border border-ink-black/20 px-3 py-2.5 text-xs font-medium text-coral-red transition hover:border-coral-red"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
