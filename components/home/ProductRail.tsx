import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/data/products";

const aspectVariants = ["aspect-[3/4]", "aspect-[4/5]"];

export function ProductRail({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <p className="mt-8 text-sm text-muted">Belum ada produk untuk kategori ini.</p>;
  }

  return (
    <div className="no-scrollbar mt-8 flex gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible">
      {products.map((product, index) => (
        <div key={product.id} className="w-[46vw] shrink-0 sm:w-[30vw] md:w-auto">
          <ProductCard
            product={product}
            priority={index < 2}
            aspectClassName={aspectVariants[index % aspectVariants.length]}
          />
        </div>
      ))}
    </div>
  );
}
