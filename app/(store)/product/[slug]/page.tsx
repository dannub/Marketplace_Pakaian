import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { ProductRail } from "@/components/home/ProductRail";
import { SectionHeader } from "@/components/home/SectionHeader";
import { RecentlyViewedRail } from "@/components/shared/RecentlyViewedRail";
import { getProductBySlug, getProductsByCategory, products } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Produk tidak ditemukan" };
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const related = getProductsByCategory(product.categorySlug)
    .filter((item) => item.slug !== product.slug)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
      <ProductDetailClient product={product} categoryName={category?.name ?? "Koleksi"} />

      {related.length > 0 && (
        <section className="mt-16 border-t border-border pt-12">
          <SectionHeader
            eyebrow="Lihat Juga"
            title={`Pilihan lain dari ${category?.name ?? "kategori ini"}`}
            href={`/koleksi?category=${product.categorySlug}`}
          />
          <ProductRail products={related} />
        </section>
      )}

      <RecentlyViewedRail excludeSlug={product.slug} className="mt-16 border-t border-border pt-12" />
    </div>
  );
}
