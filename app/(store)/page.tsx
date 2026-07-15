import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ProductShowcaseGrid } from "@/components/home/ProductShowcaseGrid";
import { CollectionShowcase } from "@/components/home/CollectionShowcase";
import { CampaignSection } from "@/components/home/CampaignSection";
import { SectionHeader } from "@/components/home/SectionHeader";
import { ReviewSection } from "@/components/home/ReviewSection";
import { ProductCard } from "@/components/product/ProductCard";
import { RecentlyViewedRail } from "@/components/shared/RecentlyViewedRail";
import { Reveal } from "@/components/shared/Reveal";
import { getProductsByCategory, getProductsByTag } from "@/data/products";
import { campaigns } from "@/data/banners";

export default function HomePage() {
  const newProducts = getProductsByTag("new");
  const saleProducts = getProductsByTag("sale");
  const aksesoriProducts = getProductsByCategory("aksesori");

  const campaignWanita = campaigns.find((campaign) => campaign.id === "c-wanita")!;
  const campaignPria = campaigns.find((campaign) => campaign.id === "c-pria")!;
  const campaignSale = campaigns.find((campaign) => campaign.id === "c-sale")!;

  return (
    <>
      <Hero />
      <Reveal>
        <CategoryGrid />
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16">
          <SectionHeader
            eyebrow="Koleksi Baru"
            title="Produk Baru"
            description="Drop terbaru minggu ini, belum banyak yang tahu."
            href="/koleksi?tag=new"
          />
          <ProductShowcaseGrid products={newProducts} />
        </section>
      </Reveal>

      <CollectionShowcase />

      <Reveal>
        <CampaignSection campaign={campaignWanita} imageSide="left" />
      </Reveal>

      <Reveal>
        <CampaignSection campaign={campaignPria} imageSide="right" />
      </Reveal>

      <Reveal>
        <CampaignSection campaign={campaignSale} imageSide="left">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6">
            {saleProducts.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} aspectClassName="aspect-[3/4]" />
            ))}
          </div>
        </CampaignSection>
      </Reveal>

      <Reveal>
        <section className="bg-soft-lavender py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <SectionHeader
              eyebrow="Detail Penting"
              title="Aksesori"
              description="Sepatu, tas, dan aksen kecil lain yang menyempurnakan tampilan harianmu."
              href="/koleksi?category=aksesori"
            />
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 md:gap-6">
              {aksesoriProducts.map((product) => (
                <ProductCard key={product.id} product={product} aspectClassName="aspect-square" />
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <RecentlyViewedRail className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16" />

      <Reveal>
        <ReviewSection />
      </Reveal>
    </>
  );
}
