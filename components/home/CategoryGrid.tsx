import Image from "next/image";
import Link from "next/link";
import { categories, categoryImage, categoryProductCount } from "@/data/categories";
import { SectionHeader } from "./SectionHeader";

export function CategoryGrid() {
  const wanita = categories.find((category) => category.slug === "wanita")!;
  const pria = categories.find((category) => category.slug === "pria")!;
  const aksesori = categories.find((category) => category.slug === "aksesori")!;

  return (
    <section id="kategori" className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16">
      <SectionHeader
        eyebrow="Jelajahi"
        title="Kategori pilihan"
        description="Dari statement piece sampai detail aksesori, semua ada dalam satu koleksi."
      />

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[300px] md:gap-5">
        {/* Wanita — large portrait tile, full column height */}
        <Link
          href={`/koleksi?category=${wanita.slug}`}
          className="group relative col-span-2 aspect-[4/5] overflow-hidden md:col-span-1 md:col-start-1 md:row-start-1 md:row-span-2 md:aspect-auto md:h-full"
        >
          <Image
            src={categoryImage(wanita.slug)}
            alt={wanita.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
          <span className="label-tag absolute bottom-3 left-3 bg-electric-blue px-3 py-1.5 text-[11px] text-pure-white">
            Wanita · {categoryProductCount(wanita.slug)} Produk
          </span>
        </Link>

        {/* Pria — landscape tile */}
        <Link
          href={`/koleksi?category=${pria.slug}`}
          className="group relative col-span-2 aspect-[4/3] overflow-hidden md:col-span-2 md:col-start-2 md:row-start-1 md:aspect-auto md:h-full"
        >
          <Image
            src={categoryImage(pria.slug)}
            alt={pria.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <span className="label-tag absolute bottom-3 left-3 bg-ink-black px-3 py-1.5 text-[11px] text-pure-white">
            Pria · {categoryProductCount(pria.slug)} Produk
          </span>
        </Link>

        {/* Aksesori — narrow tile, full column height */}
        <Link
          href={`/koleksi?category=${aksesori.slug}`}
          className="group relative col-span-1 aspect-square overflow-hidden md:col-span-1 md:col-start-4 md:row-start-1 md:row-span-2 md:aspect-auto md:h-full"
        >
          <Image
            src={categoryImage(aksesori.slug)}
            alt={aksesori.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          <span className="label-tag absolute bottom-3 left-3 bg-soft-lavender px-3 py-1.5 text-[11px] text-ink-black">
            Aksesori · {categoryProductCount(aksesori.slug)} Produk
          </span>
        </Link>

        {/* Sale — no photo, bold typography tile */}
        <Link
          href="/koleksi?tag=sale"
          className="group relative col-span-1 flex aspect-square flex-col items-start justify-end overflow-hidden bg-coral-red p-4 md:col-span-2 md:col-start-2 md:row-start-2 md:aspect-auto md:h-full md:p-6"
        >
          <p className="label-tag text-[11px] text-pure-white/80">Terbatas</p>
          <h3 className="font-heading text-3xl font-bold leading-[0.95] text-pure-white transition-transform duration-300 group-hover:translate-x-1 md:text-5xl">
            SALE
            <br />
            UP TO 30%
          </h3>
        </Link>
      </div>
    </section>
  );
}
