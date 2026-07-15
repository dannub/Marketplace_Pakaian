"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowRight, GitCompare, Heart, Search, Shirt, Wand2 } from "lucide-react";
import { Reveal, staggerContainer, staggerItem } from "@/components/shared/Reveal";
import { SearchOverlay } from "@/components/layout/SearchOverlay";

type StudioCard = {
  icon: ReactNode;
  title: string;
  description: string;
  cta: string;
  href?: string;
  onClick?: () => void;
};

export default function StudioPage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const cards: StudioCard[] = [
    {
      icon: <Search className="h-5 w-5" />,
      title: "Pencarian Semantik AI",
      description: "Ketik gaya, warna, atau suasana yang kamu mau — bukan cuma nama produk — dan biarkan AI kami menerjemahkannya.",
      cta: "Coba Pencarian",
      onClick: () => setIsSearchOpen(true),
    },
    {
      icon: <Shirt className="h-5 w-5" />,
      title: "Outfit Builder",
      description: "Susun outfit lengkap dari atasan sampai aksesori, lihat total harganya, lalu tambahkan semua ke keranjang sekaligus.",
      cta: "Mulai Susun Outfit",
      href: "/outfit-builder",
    },
    {
      icon: <Wand2 className="h-5 w-5" />,
      title: "AI Outfit Stylist",
      description: "Setiap halaman produk punya rekomendasi padu-padan otomatis. Lihat contohnya di Blazer Oversized Electric.",
      cta: "Lihat AI Outfit Stylist",
      href: "/product/blazer-oversized-electric",
    },
    {
      icon: <Heart className="h-5 w-5" />,
      title: "Wishlist",
      description: "Simpan produk favoritmu supaya mudah ditemukan lagi nanti, tanpa harus mencari dari awal.",
      cta: "Buka Wishlist",
      href: "/wishlist",
    },
    {
      icon: <GitCompare className="h-5 w-5" />,
      title: "Bandingkan Produk",
      description: "Taruh beberapa produk berdampingan untuk membandingkan harga, material, dan detail lainnya sebelum memutuskan.",
      cta: "Buka Perbandingan",
      href: "/compare",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <Reveal className="max-w-2xl">
        <p className="label-tag text-[11px] text-muted">MONO Studio</p>
        <h1 className="font-heading mt-2 text-[32px] font-semibold uppercase leading-[1.05] tracking-tight md:text-[44px]">
          Style Studio
        </h1>
        <p className="mt-2 text-sm text-muted">
          Alat belanja pintar dari MONO Studio — temukan, susun, dan bandingkan outfit dengan lebih cepat.
        </p>
      </Reveal>

      <motion.div
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
      >
        {cards.map((card) => {
          const inner = (
            <>
              <span className="flex h-11 w-11 items-center justify-center bg-ink-black text-pure-white">
                {card.icon}
              </span>
              <h2 className="font-heading mt-5 text-xl font-semibold text-ink-black">{card.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{card.description}</p>
              <span className="label-tag mt-5 flex items-center gap-2 text-[11px] text-electric-blue">
                {card.cta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </>
          );

          const className =
            "group flex h-full flex-col border border-border bg-pure-white p-6 transition hover:border-ink-black";

          return (
            <motion.div key={card.title} variants={staggerItem}>
              {card.href ? (
                <Link href={card.href} className={className}>
                  {inner}
                </Link>
              ) : (
                <button type="button" onClick={card.onClick} className={`w-full text-left ${className}`}>
                  {inner}
                </button>
              )}
            </motion.div>
          );
        })}
      </motion.div>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
}
