"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal, staggerContainer, staggerItem } from "@/components/shared/Reveal";
import { SectionHeader } from "./SectionHeader";
import { photo, type PhotoKey } from "@/data/images";

/**
 * Curated "sub-collection" moods for the Drop 03 / 2026 showcase. Inline here
 * (rather than a new data file) since it's presentation copy specific to
 * this one homepage section, not shared catalog data.
 */
type SubCollection = {
  id: string;
  title: string;
  description: string;
  image: PhotoKey;
  href: string;
};

const subCollections: SubCollection[] = [
  {
    id: "kerja-minimalis",
    title: "Kerja Minimalis",
    description: "Blazer tegas dan celana lurus, siap dari rapat pagi sampai ngopi sore.",
    image: "wanitaLook1",
    href: "/koleksi?category=wanita",
  },
  {
    id: "statement-malam",
    title: "Statement Malam",
    description: "Satu potongan berani, tanpa perlu mikir dua kali soal padu-padan.",
    image: "wanitaLook3",
    href: "/koleksi?tag=new",
  },
  {
    id: "kasual-akhir-pekan",
    title: "Kasual Akhir Pekan",
    description: "Kaos, sneakers, dan cargo — formula santai yang nggak pernah salah.",
    image: "priaLook1",
    href: "/koleksi?category=pria",
  },
  {
    id: "basic-layer",
    title: "Basic Layer",
    description: "Item dasar polos yang jadi andalan di balik outfit apa pun.",
    image: "aksesoriFlatlayMinimal",
    href: "/koleksi?tag=sale",
  },
];

function CollectionPanel({ item, index }: { item: SubCollection; index: number }) {
  const panelRef = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({ target: panelRef, offset: ["start end", "end start"] });

  // Alternating parallax direction per panel gives the row a bit of depth
  // as it's scrolled past, without any layout-affecting/JS-measured work —
  // just a compositor-only translateY driven by scroll progress.
  const direction = index % 2 === 0 ? 1 : -1;
  const y = useTransform(scrollYProgress, [0, 1], [`${-7 * direction}%`, `${7 * direction}%`]);

  return (
    <motion.div
      variants={staggerItem}
      className="group relative w-[78vw] max-w-[380px] shrink-0 snap-start sm:w-[52vw] md:w-[36vw] lg:w-[29vw]"
    >
      <Link href={item.href} ref={panelRef} className="block">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-ink-black md:aspect-[4/5]">
          <motion.div style={{ y }} className="absolute inset-x-0 -top-[10%] h-[120%]">
            <Image
              src={photo(item.image, 900)}
              alt={item.title}
              fill
              className="object-cover transition duration-500 group-hover:scale-[1.04]"
              sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 30vw"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink-black/85 via-ink-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
            <p className="label-tag text-[11px] text-pure-white/70">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="font-heading mt-1.5 text-xl font-semibold leading-tight text-pure-white md:text-2xl">
              {item.title}
            </h3>
            <p className="mt-2 max-w-[240px] text-xs leading-relaxed text-pure-white/80">{item.description}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/**
 * Full-bleed, scroll-driven showcase for the current drop. Heading stays
 * inside the standard max-w-7xl container; the panel row itself bleeds
 * edge-to-edge for a filmstrip feel. Each panel's image has its own small
 * scroll-linked parallax (scoped to that panel via `useScroll({ target })`,
 * never the whole page) layered under a plain CSS hover-scale, so the two
 * transforms never fight each other.
 */
export function CollectionShowcase() {
  return (
    <section className="bg-ink-black py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <Reveal>
          <SectionHeader
            eyebrow="Drop 03 / 2026"
            title="Jelajahi Koleksinya"
            description="Empat mood, satu koleksi — geser untuk temukan gaya yang paling cocok buat harimu."
            tone="dark"
          />
        </Reveal>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:gap-6 md:px-6"
      >
        {subCollections.map((item, index) => (
          <CollectionPanel key={item.id} item={item} index={index} />
        ))}
      </motion.div>
    </section>
  );
}
