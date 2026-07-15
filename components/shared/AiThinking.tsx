"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

/**
 * Shared "AI is working on it" affordance for the Outfit Stylist and
 * Semantic Search — a single lightweight looping rotation, no continuous
 * re-render loop and no layout-affecting properties (transform only).
 */
export function AiThinking({ label = "AI menyusun rekomendasi untukmu..." }: { label?: string }) {
  return (
    <div className="flex items-center gap-2.5 text-sm text-muted" role="status" aria-live="polite">
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
        className="flex h-6 w-6 shrink-0 items-center justify-center bg-electric-blue text-pure-white"
      >
        <Sparkles className="h-3.5 w-3.5" />
      </motion.span>
      {label}
    </div>
  );
}

export function AiThinkingSkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] w-full bg-cool-grey/40" />
      <div className="mt-3 h-3 w-3/4 bg-cool-grey/40" />
      <div className="mt-2 h-3 w-1/2 bg-cool-grey/30" />
    </div>
  );
}
