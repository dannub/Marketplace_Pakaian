"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Factory, Layers, PencilRuler, Truck } from "lucide-react";
import type { Product } from "@/data/products";
import { staggerContainer, staggerItem } from "@/components/shared/Reveal";

/**
 * "Di Balik Produk Ini" — a short behind-the-scenes narrative (design →
 * material → production → QC → shipped), distinct from the logistics-only
 * info accordion elsewhere on the page. Descriptions reference the specific
 * product's material/care fields so it doesn't read as generic filler copy.
 */
export function ProductStoryTimeline({ product }: { product: Product }) {
  const careNote = product.care[0]?.toLowerCase() ?? "panduan perawatan khusus";

  const steps = [
    {
      icon: PencilRuler,
      title: "Desain",
      description: `${product.name} dimulai dari sketsa dan mood board, sebelum siluet finalnya ditentukan.`,
    },
    {
      icon: Layers,
      title: "Pemilihan Bahan",
      description: `Kami memilih ${product.material.toLowerCase()} agar hasil akhirnya nyaman dipakai dan tahan lama.`,
    },
    {
      icon: Factory,
      title: "Produksi",
      description: "Dijahit oleh mitra produksi lokal, dengan pemeriksaan di setiap tahap potong dan jahit.",
    },
    {
      icon: BadgeCheck,
      title: "Kontrol Kualitas",
      description: `Tiap piece dicek manual sebelum lolos — termasuk memastikan sesuai panduan perawatan: ${careNote}.`,
    },
    {
      icon: Truck,
      title: "Dikirim ke Kamu",
      description: "Dikemas rapi di studio kami, lalu dikirim langsung ke depan pintu kamu.",
    },
  ];

  return (
    <section>
      <p className="label-tag text-[11px] text-muted">Di Balik Produk Ini</p>
      <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight">Perjalanan {product.name}</h2>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="relative mt-10 grid gap-8 md:grid-cols-5 md:gap-4"
      >
        <div className="absolute left-4 top-4 hidden h-px w-[calc(100%-2rem)] bg-border-strong md:block" aria-hidden />

        {steps.map((step, index) => {
          const Icon = step.icon;
          const isLast = index === steps.length - 1;

          return (
            <motion.div key={step.title} variants={staggerItem} className="relative flex gap-4 md:flex-col md:gap-3">
              {!isLast && (
                <div className="absolute left-4 top-9 h-[calc(100%-1.25rem)] w-px bg-border md:hidden" aria-hidden />
              )}
              <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center border border-ink-black bg-pure-white">
                <Icon className="h-4 w-4" />
              </span>
              <div className="pb-6 md:pb-0 md:text-left">
                <h3 className="font-heading text-sm font-semibold text-ink-black">{step.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{step.description}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
