"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { AiThinking } from "@/components/shared/AiThinking";
import { useAiDelay } from "@/lib/use-ai-delay";
import { semanticSearch } from "@/lib/semantic-search";

const EXAMPLE_QUERIES = [
  "Outfit kerja minimalis",
  "Baju pantai warna terang",
  "Jaket hangat musim hujan",
  "Sepatu diskon",
  "Dress warna netral buat malam",
];

const RESULT_LIMIT = 8;
const DEBOUNCE_MS = 260;

export function SearchOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedQuery(query.trim()), DEBOUNCE_MS);
    return () => clearTimeout(timeout);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const results = useMemo(() => semanticSearch(debouncedQuery).slice(0, RESULT_LIMIT), [debouncedQuery]);
  const isThinking = useAiDelay(debouncedQuery, debouncedQuery ? 500 : 0);
  const showThinking = Boolean(debouncedQuery) && isThinking;
  const showEmpty = Boolean(debouncedQuery) && !isThinking && results.length === 0;
  const showResults = Boolean(debouncedQuery) && !isThinking && results.length > 0;

  function handleChipClick(example: string) {
    setQuery(example);
    inputRef.current?.focus();
  }

  function handleClose() {
    onClose();
    setQuery("");
    setDebouncedQuery("");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[110] flex justify-center overflow-y-auto bg-ink-black/60 px-4 pb-10 pt-16 md:pt-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          onClick={handleClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Cari produk"
            className="flex h-fit max-h-full w-full max-w-2xl flex-col bg-pure-white"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <Sparkles className="h-5 w-5 shrink-0 text-electric-blue" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Coba: 'outfit kerja warna netral' atau 'baju pantai warna terang'"
                className="flex-1 bg-transparent text-[15px] text-ink-black outline-none placeholder:text-muted"
              />
              <button
                type="button"
                aria-label="Tutup pencarian"
                onClick={handleClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center text-ink-black/70 transition hover:text-electric-blue"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto px-5 py-6">
              {!debouncedQuery && (
                <div>
                  <p className="label-tag text-[11px] text-muted">Coba pencarian ini</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {EXAMPLE_QUERIES.map((example) => (
                      <button
                        key={example}
                        type="button"
                        onClick={() => handleChipClick(example)}
                        className="label-tag border border-border px-3.5 py-2 text-[11px] text-ink-black/75 transition hover:border-electric-blue hover:text-electric-blue"
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                  <p className="mt-6 text-sm text-muted">
                    Pencarian AI kami memahami gaya, warna, dan kebutuhanmu — bukan cuma kata kunci literal.
                  </p>
                </div>
              )}

              {showThinking && (
                <div className="flex items-center justify-center py-10">
                  <AiThinking label="AI memahami maksud pencarianmu..." />
                </div>
              )}

              {showResults && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                  <p className="text-sm text-muted">
                    {results.length} hasil untuk maksudmu — <span className="text-ink-black">&ldquo;{debouncedQuery}&rdquo;</span>
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4">
                    {results.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: index * 0.03 }}
                        onClick={handleClose}
                      >
                        <ProductCard product={product} hideQuickActions />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {showEmpty && (
                <div className="flex flex-col items-center gap-3 py-10 text-center">
                  <p className="font-heading text-lg">Belum ketemu yang pas</p>
                  <p className="max-w-sm text-sm text-muted">
                    Coba kata kunci lain, pilih salah satu contoh di atas, atau jelajahi seluruh koleksi kami.
                  </p>
                  <Link
                    href="/koleksi"
                    onClick={handleClose}
                    className="label-tag mt-2 flex items-center gap-2 border border-ink-black px-4 py-2.5 text-[11px] text-ink-black transition hover:bg-ink-black hover:text-pure-white"
                  >
                    Lihat Semua Koleksi
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
