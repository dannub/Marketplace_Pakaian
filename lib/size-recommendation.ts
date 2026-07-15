"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Deterministic, dummy-but-sane sizing heuristics for the "Rekomendasi
 * ukuran untukmu" widget. No real fit-model/API involved — just simple
 * banded math good enough for a frontend prototype.
 */
export const CLOTHING_SIZE_ORDER = ["XS", "S", "M", "L", "XL"];
export const SHOE_SIZE_ORDER = ["38", "39", "40", "41", "42", "43"];

/** Weight-led banding, nudged a size up/down for notably tall/short frames. */
export function recommendClothingSize(heightCm: number, weightKg: number): string {
  let index: number;
  if (weightKg < 48) index = 0;
  else if (weightKg < 56) index = 1;
  else if (weightKg < 66) index = 2;
  else if (weightKg < 78) index = 3;
  else index = 4;

  if (heightCm >= 176) index += 1;
  else if (heightCm > 0 && heightCm <= 155) index -= 1;

  index = Math.min(Math.max(index, 0), CLOTHING_SIZE_ORDER.length - 1);
  return CLOTHING_SIZE_ORDER[index];
}

/** Foot-length (cm) bands mapped to EU 38-43. */
export function recommendShoeSize(footLengthCm: number): string {
  let index: number;
  if (footLengthCm < 24.6) index = 0;
  else if (footLengthCm < 25.3) index = 1;
  else if (footLengthCm < 26.0) index = 2;
  else if (footLengthCm < 26.7) index = 3;
  else if (footLengthCm < 27.4) index = 4;
  else index = 5;

  index = Math.min(Math.max(index, 0), SHOE_SIZE_ORDER.length - 1);
  return SHOE_SIZE_ORDER[index];
}

/**
 * Clamps a recommended size to whatever the product actually offers —
 * picking the closest available size along the reference order rather than
 * recommending something out of stock/nonexistent for this product.
 */
export function clampToAvailableSize(
  recommended: string,
  availableSizes: string[],
  order: string[],
): string {
  if (availableSizes.includes(recommended)) return recommended;

  const recommendedIndex = order.indexOf(recommended);
  if (recommendedIndex === -1) return availableSizes[0];

  let closest = availableSizes[0];
  let closestDistance = Infinity;
  for (const size of availableSizes) {
    const sizeIndex = order.indexOf(size);
    if (sizeIndex === -1) continue;
    const distance = Math.abs(sizeIndex - recommendedIndex);
    if (distance < closestDistance) {
      closestDistance = distance;
      closest = size;
    }
  }
  return closest;
}

export type BodyProfile = {
  heightCm?: number;
  weightKg?: number;
  footLengthCm?: number;
};

const STORAGE_KEY = "mono-studio-body-profile";

/**
 * Remembers the shopper's height/weight/foot length across products so the
 * size-recommendation form pre-fills next time, instead of asking again on
 * every PDP. Client-only, guarded so it never throws in private-mode/SSR.
 */
export function useBodyProfile() {
  const [profile, setProfile] = useState<BodyProfile>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydrate from localStorage on mount
        setProfile(JSON.parse(raw) as BodyProfile);
      }
    } catch {
      // localStorage unavailable (private mode, disabled, etc.) — just skip persistence.
    }
  }, []);

  const saveProfile = useCallback((patch: Partial<BodyProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore write failures
      }
      return next;
    });
  }, []);

  return { profile, saveProfile };
}
