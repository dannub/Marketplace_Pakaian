"use client";

import dynamic from "next/dynamic";
import { Rotate3d } from "lucide-react";
import type { Product } from "@/data/products";
import { productImages } from "@/data/products";

const Product360Canvas = dynamic(() => import("./Product360Canvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-cool-grey/20">
      <span className="label-tag text-[11px] text-muted">Memuat tampilan 360°...</span>
    </div>
  ),
});

/**
 * Fixed aspect box matching the gallery so toggling this on/off never
 * shifts surrounding layout. `active` gates both the dynamic import *and*
 * the actual mount — the Three.js bundle/canvas never loads until the
 * shopper explicitly opens the 360 view.
 */
export function Product360Viewer({ product, active }: { product: Product; active: boolean }) {
  const images = productImages(product, 1400);
  const frontUrl = images[0];
  const backUrl = images[1] ?? images[0];

  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden bg-cool-grey/20">
      {active && <Product360Canvas frontUrl={frontUrl} backUrl={backUrl} />}
      <div className="label-tag pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 bg-pure-white/90 px-2.5 py-1.5 text-[10px] text-ink-black">
        <Rotate3d className="h-3.5 w-3.5" />
        Seret untuk memutar
      </div>
    </div>
  );
}
