"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Rotate3d, X, ZoomIn } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/data/products";
import { productImages } from "@/data/products";
import { Product360Viewer } from "@/components/product/Product360Viewer";

/**
 * Premium PDP gallery: main image + thumbnail strip (vertical on desktop,
 * horizontal on mobile), a Framer Motion crossfade between images, a
 * fullscreen lightbox, swipe-to-browse on mobile, and a 360° toggle that
 * lazy-mounts the R3F viewer only when opened.
 */
export function ProductGallery({ product }: { product: Product }) {
  const images = productImages(product, 1400);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [view, setView] = useState<"photos" | "360">("photos");
  const scrollRef = useRef<HTMLDivElement>(null);
  const isScrollSyncing = useRef(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset gallery state when the viewed product changes
    setActiveIndex(0);
    setView("photos");
  }, [product.slug]);

  useEffect(() => {
    if (!lightboxOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowLeft") goTo((activeIndex - 1 + images.length) % images.length);
      if (event.key === "ArrowRight") goTo((activeIndex + 1) % images.length);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, activeIndex, images.length]);

  function goTo(index: number) {
    setActiveIndex(index);
    const container = scrollRef.current;
    if (container) {
      isScrollSyncing.current = true;
      container.scrollTo({ left: index * container.clientWidth, behavior: "smooth" });
    }
  }

  function handleMobileScroll() {
    const container = scrollRef.current;
    if (!container || isScrollSyncing.current) return;
    const index = Math.round(container.scrollLeft / Math.max(container.clientWidth, 1));
    if (index !== activeIndex) setActiveIndex(index);
  }

  function handleMobileScrollEnd() {
    isScrollSyncing.current = false;
  }

  if (images.length === 0) return null;

  return (
    <div>
      {/* 360° toggle — hidden entirely if there aren't at least 2 photos to build the card from */}
      {images.length >= 2 && (
        <div className="mb-2 flex gap-2">
          <button
            type="button"
            onClick={() => setView("photos")}
            className={`label-tag px-3 py-1.5 text-[10px] transition ${
              view === "photos" ? "bg-ink-black text-pure-white" : "border border-border text-muted hover:border-ink-black"
            }`}
          >
            Foto
          </button>
          <button
            type="button"
            onClick={() => setView("360")}
            className={`label-tag flex items-center gap-1.5 px-3 py-1.5 text-[10px] transition ${
              view === "360" ? "bg-ink-black text-pure-white" : "border border-border text-muted hover:border-ink-black"
            }`}
          >
            <Rotate3d className="h-3 w-3" />
            360°
          </button>
        </div>
      )}

      {view === "360" ? (
        <Product360Viewer product={product} active={view === "360"} />
      ) : (
        <div className="flex gap-3">
          {/* Vertical thumbnail strip — desktop only */}
          {images.length > 1 && (
            <div className="hidden w-16 shrink-0 flex-col gap-2 md:flex">
              {images.map((src, index) => (
                <button
                  key={src + index}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Lihat foto ${index + 1}`}
                  aria-current={activeIndex === index}
                  className={`relative aspect-[3/4] w-full overflow-hidden border transition ${
                    activeIndex === index ? "border-ink-black" : "border-transparent hover:border-border-strong"
                  }`}
                >
                  <Image src={src} alt="" aria-hidden fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
          )}

          <div className="min-w-0 flex-1">
            {/* Main image — desktop: click to zoom + crossfade */}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Perbesar foto produk"
              className="group relative hidden aspect-[3/4] w-full cursor-zoom-in overflow-hidden bg-cool-grey/20 md:block"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <Image
                    src={images[activeIndex]}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover"
                    sizes="45vw"
                  />
                </motion.div>
              </AnimatePresence>
              <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center bg-pure-white/90 opacity-0 transition group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </span>
            </button>

            {/* Main image — mobile: swipe/scroll-snap between photos */}
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-cool-grey/20 md:hidden">
              <div
                ref={scrollRef}
                onScroll={handleMobileScroll}
                onTouchEnd={handleMobileScrollEnd}
                onMouseUp={handleMobileScrollEnd}
                className="no-scrollbar flex h-full w-full snap-x snap-mandatory overflow-x-auto"
              >
                {images.map((src, index) => (
                  <button
                    key={src + index}
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Perbesar foto produk"
                    className="relative h-full w-full shrink-0 snap-center"
                  >
                    <Image
                      src={src}
                      alt={index === 0 ? product.name : ""}
                      aria-hidden={index !== 0}
                      fill
                      priority={index === 0}
                      className="object-cover"
                      sizes="100vw"
                    />
                  </button>
                ))}
              </div>

              {images.length > 1 && (
                <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                  {images.map((_, index) => (
                    <span
                      key={index}
                      className={`h-1.5 w-1.5 transition ${activeIndex === index ? "bg-ink-black" : "bg-ink-black/25"}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Horizontal thumbnail strip — mobile only */}
            {images.length > 1 && (
              <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto md:hidden">
                {images.map((src, index) => (
                  <button
                    key={src + index}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Lihat foto ${index + 1}`}
                    aria-current={activeIndex === index}
                    className={`relative aspect-[3/4] w-14 shrink-0 overflow-hidden border transition ${
                      activeIndex === index ? "border-ink-black" : "border-transparent"
                    }`}
                  >
                    <Image src={src} alt="" aria-hidden fill className="object-cover" sizes="56px" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Fullscreen lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex flex-col bg-ink-black/95 p-4 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Foto produk diperbesar"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Tutup"
                className="flex h-10 w-10 items-center justify-center text-pure-white transition hover:bg-pure-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center">
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => goTo((activeIndex - 1 + images.length) % images.length)}
                  aria-label="Foto sebelumnya"
                  className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center text-pure-white transition hover:bg-pure-white/10 md:left-4"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
              )}

              <div className="relative h-full w-full max-w-3xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={images[activeIndex]}
                      alt={product.name}
                      fill
                      className="object-contain"
                      sizes="100vw"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => goTo((activeIndex + 1) % images.length)}
                  aria-label="Foto berikutnya"
                  className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center text-pure-white transition hover:bg-pure-white/10 md:right-4"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex justify-center gap-2">
                {images.map((src, index) => (
                  <button
                    key={src + index}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Lihat foto ${index + 1}`}
                    aria-current={activeIndex === index}
                    className={`relative aspect-[3/4] w-12 shrink-0 overflow-hidden border transition ${
                      activeIndex === index ? "border-pure-white" : "border-transparent opacity-60"
                    }`}
                  >
                    <Image src={src} alt="" aria-hidden fill className="object-cover" sizes="48px" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
