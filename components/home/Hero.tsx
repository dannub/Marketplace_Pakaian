import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { photo } from "@/data/images";

export function Hero() {
  return (
    <section className="bg-ice-white">
      <div className="md:grid md:grid-cols-[1.85fr_1fr]">
        <div className="relative aspect-[4/5] w-full md:aspect-auto md:h-[620px]">
          <Image
            src={photo("heroWanita", 1600)}
            alt="Model mengenakan koleksi drop terbaru MONO Studio"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 65vw"
          />
        </div>

        <div className="flex flex-col justify-center bg-electric-blue px-6 py-10 md:h-[620px] md:px-10 lg:px-12">
          <p className="label-tag animate-reveal text-xs text-pure-white/80">Drop 03 / 2026</p>
          <h1 className="font-heading animate-reveal mt-4 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-pure-white md:text-5xl lg:text-6xl">
            Bentuk baru untuk gaya sehari-hari.
          </h1>
          <p className="animate-reveal mt-5 max-w-md text-sm leading-relaxed text-pure-white/85 md:text-base">
            Koleksi pakaian dengan potongan santai, warna tegas, dan detail yang mudah dipadukan.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/koleksi"
              className="inline-flex items-center gap-2 bg-pure-white px-6 py-3.5 text-sm font-semibold text-ink-black transition hover:bg-ink-black hover:text-pure-white"
            >
              Belanja Koleksi
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#kategori"
              className="inline-flex items-center gap-2 border border-pure-white px-6 py-3.5 text-sm font-semibold text-pure-white transition hover:bg-pure-white hover:text-ink-black"
            >
              Lihat Lookbook
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
