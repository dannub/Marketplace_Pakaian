import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactElement } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { photo } from "@/data/images";
import type { Product } from "@/data/products";

const aspectVariants = ["aspect-[3/4]", "aspect-[4/5]", "aspect-square"];

/**
 * Richer "Produk Baru" grid for the homepage: one featured product spans a
 * 2x2 block, the rest vary in aspect ratio for editorial rhythm, and a
 * single non-product campaign tile is dropped in the middle of the list.
 */
export function ProductShowcaseGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <p className="mt-8 text-sm text-muted">Belum ada produk baru saat ini.</p>;
  }

  const featuredIndex = Math.max(0, products.findIndex((product) => product.tags.includes("featured")));
  const campaignAfterIndex = Math.min(2, products.length - 1);

  const tiles: ReactElement[] = [];

  products.forEach((product, index) => {
    const isFeatured = index === featuredIndex;
    tiles.push(
      <ProductCard
        key={product.id}
        product={product}
        priority={index < 2}
        aspectClassName={isFeatured ? "aspect-[4/5]" : aspectVariants[index % aspectVariants.length]}
        className={isFeatured ? "col-span-2 row-span-2" : ""}
      />,
    );

    if (index === campaignAfterIndex) {
      tiles.push(
        <Link key="campaign-tile" href="/koleksi" className="group flex flex-col">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-cool-grey/30">
            <Image
              src={photo("lookbookRack", 900)}
              alt="Lookbook MONO Studio"
              fill
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-sm font-medium text-ink-black">
            <span className="underline-hover" data-active="true">
              Lihat Lookbook
            </span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </Link>,
      );
    }
  });

  return (
    <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 [grid-auto-flow:dense] md:grid-cols-4 md:gap-x-6 md:gap-y-14">
      {tiles}
    </div>
  );
}
