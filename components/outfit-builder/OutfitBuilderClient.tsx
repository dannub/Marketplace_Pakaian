"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, ShoppingBag, Wand2, X } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/shared/Reveal";
import { useToast } from "@/components/shared/Toast";
import { useCart } from "@/lib/cart-context";
import { formatIDR } from "@/lib/currency";
import { productImage, products, type Gender, type Product } from "@/data/products";
import { curatedOutfits, getOutfitProducts, type CuratedOutfit } from "@/data/outfits";

type SlotKey = "atasan" | "bawahan" | "sepatu" | "aksesori";

const SLOT_CONFIG: { key: SlotKey; label: string; hint: string }[] = [
  { key: "atasan", label: "Atasan / Outer", hint: "Kaos, dress, blazer, jaket, sweater" },
  { key: "bawahan", label: "Bawahan", hint: "Celana, trousers, cargo" },
  { key: "sepatu", label: "Sepatu", hint: "Sneakers, heels, boots" },
  { key: "aksesori", label: "Aksesori", hint: "Tas, topi, cap" },
];

/**
 * The catalog has no explicit "slot" field, so we derive one heuristically
 * from the product name (falls back to categorySlug). Doesn't need to be
 * perfect — just sensible enough to make the picker feel organized.
 */
function getSlotForProduct(product: Product): SlotKey {
  const name = product.name.toLowerCase();
  if (/celana|trousers|cargo/.test(name)) return "bawahan";
  if (/sneakers|heels|boots|sepatu/.test(name)) return "sepatu";
  if (/\btas\b|topi|\bcap\b/.test(name)) return "aksesori";
  if (product.categorySlug === "aksesori") return "aksesori";
  return "atasan";
}

function emptySelections(): Record<SlotKey, Product | null> {
  return { atasan: null, bawahan: null, sepatu: null, aksesori: null };
}

export function OutfitBuilderClient() {
  const router = useRouter();
  const { addLine } = useCart();
  const { showToast } = useToast();

  const [gender, setGender] = useState<Gender>("wanita");
  const [selections, setSelections] = useState<Record<SlotKey, Product | null>>(emptySelections());
  const [activeSlot, setActiveSlot] = useState<SlotKey | null>(null);

  const slotProducts = useMemo(() => {
    const pool = products.filter((product) => product.gender === gender || product.gender === "unisex");
    const grouped: Record<SlotKey, Product[]> = { atasan: [], bawahan: [], sepatu: [], aksesori: [] };
    pool.forEach((product) => grouped[getSlotForProduct(product)].push(product));
    return grouped;
  }, [gender]);

  const filledEntries = useMemo(
    () => (Object.entries(selections) as [SlotKey, Product | null][]).filter(([, product]) => Boolean(product)),
    [selections],
  );
  const filledCount = filledEntries.length;
  const totalPrice = filledEntries.reduce((sum, [, product]) => sum + (product?.price ?? 0), 0);

  function selectProduct(slot: SlotKey, product: Product) {
    setSelections((prev) => ({ ...prev, [slot]: product }));
    setActiveSlot(null);
  }

  function clearSlot(slot: SlotKey) {
    setSelections((prev) => ({ ...prev, [slot]: null }));
  }

  function toggleSlotPicker(slot: SlotKey) {
    setActiveSlot((prev) => (prev === slot ? null : slot));
  }

  function handleApplyOutfit(outfit: CuratedOutfit) {
    const outfitProducts = getOutfitProducts(outfit);
    const next = emptySelections();
    outfitProducts.forEach((product) => {
      next[getSlotForProduct(product)] = product;
    });
    if (outfit.gender !== "unisex") setGender(outfit.gender);
    setSelections(next);
    setActiveSlot(null);
    showToast(`Tampilan "${outfit.title}" diterapkan`);
  }

  function handleAddAllToCart() {
    if (filledCount < 2) return;
    filledEntries.forEach(([, product]) => {
      if (!product) return;
      addLine({ productSlug: product.slug, size: product.sizes[0], color: product.colors[0]?.name });
    });
    showToast(`${filledCount} item outfit ditambahkan ke keranjang`);
    router.push("/cart");
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <Reveal className="max-w-2xl">
        <p className="label-tag text-[11px] text-muted">Mix &amp; Match</p>
        <h1 className="font-heading mt-2 text-[32px] font-semibold uppercase leading-[1.05] tracking-tight md:text-[44px]">
          Outfit Builder
        </h1>
        <p className="mt-2 text-sm text-muted">
          Susun outfit lengkap dari koleksi kami, lihat total harganya sebelum checkout.
        </p>
      </Reveal>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <span className="label-tag text-[11px] text-muted">Gaya untuk</span>
        <div className="flex border border-ink-black">
          {(["wanita", "pria"] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setGender(value)}
              className={`label-tag px-4 py-2 text-[11px] transition ${
                gender === value ? "bg-ink-black text-pure-white" : "text-ink-black hover:bg-ice-white"
              }`}
            >
              {value === "wanita" ? "Wanita" : "Pria"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <p className="label-tag flex items-center gap-1.5 text-[11px] text-muted">
          <Wand2 className="h-3.5 w-3.5" /> Coba tampilan cepat
        </p>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
          {curatedOutfits.map((outfit) => (
            <button
              key={outfit.id}
              type="button"
              onClick={() => handleApplyOutfit(outfit)}
              className="label-tag shrink-0 border border-border px-3.5 py-2 text-[11px] text-ink-black/75 transition hover:border-electric-blue hover:text-electric-blue"
            >
              {outfit.title}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SLOT_CONFIG.map((slot) => {
          const selected = selections[slot.key];
          return (
            <div key={slot.key} className="border border-border">
              <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5">
                <p className="label-tag text-[11px] text-ink-black">{slot.label}</p>
                {selected && (
                  <button
                    type="button"
                    aria-label={`Hapus pilihan ${slot.label}`}
                    onClick={() => clearSlot(slot.key)}
                    className="flex h-6 w-6 items-center justify-center text-ink-black/60 transition hover:text-coral-red"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {selected ? (
                <button
                  type="button"
                  onClick={() => toggleSlotPicker(slot.key)}
                  className="block w-full p-3.5 text-left"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-cool-grey/30">
                    <Image
                      src={productImage(selected, 0, 400)}
                      alt={selected.name}
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                  </div>
                  <p className="mt-2 truncate text-sm font-medium text-ink-black">{selected.name}</p>
                  <p className="text-sm text-muted">{formatIDR(selected.price)}</p>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleSlotPicker(slot.key)}
                  className="flex aspect-square w-full flex-col items-center justify-center gap-2 p-3.5 text-center transition hover:bg-ice-white"
                >
                  <span className="flex h-9 w-9 items-center justify-center border border-border-strong text-ink-black/60">
                    <Plus className="h-4 w-4" />
                  </span>
                  <span className="text-xs text-muted">{slot.hint}</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {activeSlot && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 overflow-hidden border border-border bg-ice-white"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <p className="label-tag text-[11px] text-ink-black">
                Pilih {SLOT_CONFIG.find((slot) => slot.key === activeSlot)?.label}
              </p>
              <button
                type="button"
                aria-label="Tutup pilihan"
                onClick={() => setActiveSlot(null)}
                className="flex h-7 w-7 items-center justify-center text-ink-black/60 transition hover:text-coral-red"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[420px] overflow-y-auto p-4">
              {slotProducts[activeSlot].length > 0 ? (
                <div className="grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 md:grid-cols-6">
                  {slotProducts[activeSlot].map((product) => (
                    <div
                      key={product.id}
                      onClickCapture={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        selectProduct(activeSlot, product);
                      }}
                      className="cursor-pointer"
                    >
                      <ProductCard product={product} aspectClassName="aspect-square" hideQuickActions />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="py-6 text-center text-sm text-muted">Belum ada produk yang cocok untuk slot ini.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-10 border-t border-border pt-8">
        <p className="label-tag text-[11px] text-muted">Preview Outfit</p>
        {filledCount > 0 ? (
          <motion.div layout className="mt-4 flex flex-wrap gap-3">
            <AnimatePresence>
              {filledEntries.map(([slotKey, product]) => (
                <motion.div
                  key={slotKey}
                  layout
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-24 w-24 overflow-hidden border border-border bg-cool-grey/30 sm:h-28 sm:w-28"
                >
                  {product && (
                    <Image
                      src={productImage(product, 0, 300)}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="120px"
                    />
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <p className="mt-4 text-sm text-muted">Belum ada item terpilih. Mulai isi slot di atas.</p>
        )}

        <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs text-muted">
              {filledCount} dari {SLOT_CONFIG.length} slot terisi
            </p>
            <p className="font-heading text-2xl font-semibold text-ink-black">{formatIDR(totalPrice)}</p>
          </div>
          <button
            type="button"
            onClick={handleAddAllToCart}
            disabled={filledCount < 2}
            className="flex items-center justify-center gap-2 bg-electric-blue px-6 py-3.5 text-sm font-semibold text-pure-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:bg-cool-grey disabled:text-muted"
          >
            <ShoppingBag className="h-4 w-4" />
            Tambah Semua ke Keranjang
          </button>
        </div>
        {filledCount < 2 && (
          <p className="mt-2 text-xs text-muted">Pilih minimal 2 item untuk mengaktifkan tombol ini.</p>
        )}
      </div>
    </div>
  );
}
