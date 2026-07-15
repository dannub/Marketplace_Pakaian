"use client";

import { useEffect, useState } from "react";
import { Check, Ruler } from "lucide-react";
import type { Product } from "@/data/products";
import {
  CLOTHING_SIZE_ORDER,
  SHOE_SIZE_ORDER,
  clampToAvailableSize,
  recommendClothingSize,
  recommendShoeSize,
  useBodyProfile,
} from "@/lib/size-recommendation";

/**
 * Compact "Rekomendasi ukuran untukmu" widget rendered next to the Ukuran
 * block. Expands into a tiny inline form (foot length for shoes, height +
 * weight for clothing, or a note for one-size items), then hands the
 * clamped recommendation back up so the parent can auto-select it.
 */
export function SizeRecommender({
  product,
  onRecommend,
}: {
  product: Product;
  onRecommend: (size: string) => void;
}) {
  const { profile, saveProfile } = useBodyProfile();
  const [open, setOpen] = useState(false);
  const [heightInput, setHeightInput] = useState("");
  const [weightInput, setWeightInput] = useState("");
  const [footInput, setFootInput] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const isOneSize = product.sizes.length === 1 && product.sizes[0] === "One Size";
  const isShoe = !isOneSize && product.sizes.every((size) => /^\d+$/.test(size));

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time form pre-fill once the saved body profile finishes loading from localStorage
    if (profile.heightCm && !heightInput) setHeightInput(String(profile.heightCm));
    if (profile.weightKg && !weightInput) setWeightInput(String(profile.weightKg));
    if (profile.footLengthCm && !footInput) setFootInput(String(profile.footLengthCm));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (isShoe) {
      const footLengthCm = parseFloat(footInput);
      if (!Number.isFinite(footLengthCm) || footLengthCm <= 0) return;
      const recommended = clampToAvailableSize(recommendShoeSize(footLengthCm), product.sizes, SHOE_SIZE_ORDER);
      saveProfile({ footLengthCm });
      setResult(recommended);
      onRecommend(recommended);
      return;
    }

    const heightCm = parseFloat(heightInput);
    const weightKg = parseFloat(weightInput);
    if (!Number.isFinite(heightCm) || !Number.isFinite(weightKg) || heightCm <= 0 || weightKg <= 0) return;
    const recommended = clampToAvailableSize(
      recommendClothingSize(heightCm, weightKg),
      product.sizes,
      CLOTHING_SIZE_ORDER,
    );
    saveProfile({ heightCm, weightKg });
    setResult(recommended);
    onRecommend(recommended);
  }

  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1.5 text-xs font-medium text-electric-blue underline-hover"
      >
        <Ruler className="h-3.5 w-3.5" />
        Rekomendasi ukuran untukmu
      </button>

      {open && (
        <div className="mt-3 border border-border bg-ice-white p-3.5">
          {isOneSize ? (
            <p className="text-xs leading-relaxed text-muted">
              Produk ini satu ukuran untuk semua, tidak perlu rekomendasi.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              {isShoe ? (
                <div>
                  <label className="label-tag block text-[10px] text-muted" htmlFor="foot-length">
                    Panjang telapak kaki (cm)
                  </label>
                  <input
                    id="foot-length"
                    type="number"
                    step="0.1"
                    inputMode="decimal"
                    placeholder="Contoh: 25.5"
                    value={footInput}
                    onChange={(event) => setFootInput(event.target.value)}
                    className="mt-1.5 w-full border border-border bg-pure-white px-3 py-2 text-sm outline-none focus-visible:border-electric-blue"
                  />
                </div>
              ) : (
                <div className="flex gap-3">
                  <div className="flex-1">
                    <label className="label-tag block text-[10px] text-muted" htmlFor="height-cm">
                      Tinggi (cm)
                    </label>
                    <input
                      id="height-cm"
                      type="number"
                      inputMode="decimal"
                      placeholder="Contoh: 165"
                      value={heightInput}
                      onChange={(event) => setHeightInput(event.target.value)}
                      className="mt-1.5 w-full border border-border bg-pure-white px-3 py-2 text-sm outline-none focus-visible:border-electric-blue"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="label-tag block text-[10px] text-muted" htmlFor="weight-kg">
                      Berat (kg)
                    </label>
                    <input
                      id="weight-kg"
                      type="number"
                      inputMode="decimal"
                      placeholder="Contoh: 58"
                      value={weightInput}
                      onChange={(event) => setWeightInput(event.target.value)}
                      className="mt-1.5 w-full border border-border bg-pure-white px-3 py-2 text-sm outline-none focus-visible:border-electric-blue"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-ink-black px-4 py-2.5 text-xs font-semibold text-pure-white transition hover:bg-electric-blue"
              >
                Cek Rekomendasi
              </button>

              {result && (
                <p className="flex items-center gap-1.5 text-xs leading-relaxed text-ink-black">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-electric-blue text-pure-white">
                    <Check className="h-3 w-3" />
                  </span>
                  Direkomendasikan: <span className="font-semibold">{result}</span> —{" "}
                  {isShoe
                    ? "cocok untuk panjang telapak kaki kamu."
                    : "cocok untuk tinggi & berat kamu."}
                </p>
              )}
            </form>
          )}
        </div>
      )}
    </div>
  );
}
