"use client";

import { useEffect, useState } from "react";

/**
 * Simulates a brief "AI processing" delay so curated/dummy recommendations
 * feel considered rather than instant — purely a perceived-latency affordance,
 * no network/model call involved. Re-triggers whenever `key` changes (e.g. a
 * new product slug or search query), and cleans up on unmount so it never
 * fires a state update after the component is gone.
 */
export function useAiDelay(key: string, delayMs = 700) {
  const [isThinking, setIsThinking] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset ke true setiap `key` berubah, lalu timer mematikannya
    setIsThinking(true);
    const timeout = setTimeout(() => setIsThinking(false), delayMs);
    return () => clearTimeout(timeout);
  }, [key, delayMs]);

  return isThinking;
}
