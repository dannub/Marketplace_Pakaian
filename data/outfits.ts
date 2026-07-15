import { getProductBySlug, type Gender, type Product } from "./products";

/**
 * Dummy "styling knowledge base" — curated head-to-toe looks built by hand
 * from the real product catalog, coordinated by color/vibe. Powers both the
 * AI Outfit Stylist (PDP "Lengkapi Gaya Ini") and the Mix & Match Outfit
 * Builder's quick-start looks. No real AI/model runs here — the "stylist"
 * simply looks up which curated looks include the product being viewed,
 * falling back to same-gender looks when there's no direct match.
 */
export type CuratedOutfit = {
  id: string;
  title: string;
  vibe: string;
  gender: Gender;
  slugs: string[];
};

export const curatedOutfits: CuratedOutfit[] = [
  {
    id: "look-01",
    title: "Kerja Minimalis, Tetap Berani",
    vibe: "Kerja",
    gender: "wanita",
    slugs: ["blazer-oversized-electric", "wide-leg-trousers-stripe", "boots-suede-cognac", "tas-tangan-kulit-red"],
  },
  {
    id: "look-02",
    title: "Statement Piece untuk Malam",
    vibe: "Malam",
    gender: "wanita",
    slugs: ["dress-midi-coral-statement", "heels-floral-statement", "tas-tangan-kulit-red"],
  },
  {
    id: "look-03",
    title: "Kasual Akhir Pekan",
    vibe: "Kasual",
    gender: "wanita",
    slugs: ["graphic-tee-trail-club", "wide-leg-trousers-stripe", "sneakers-classic-white-orange", "topi-cap-basic-white"],
  },
  {
    id: "look-04",
    title: "Layer Ringan untuk Malam Santai",
    vibe: "Malam",
    gender: "wanita",
    slugs: ["crop-top-sheer-layer", "wide-leg-trousers-stripe", "heels-floral-statement"],
  },
  {
    id: "look-05",
    title: "Liburan Tanpa Ribet",
    vibe: "Liburan",
    gender: "wanita",
    slugs: ["sundress-coral-wrap", "sneakers-classic-white-orange", "topi-cap-basic-white"],
  },
  {
    id: "look-06",
    title: "Hangat untuk Cuaca Sejuk",
    vibe: "Kasual",
    gender: "wanita",
    slugs: ["knit-sweater-colorblock", "wide-leg-trousers-stripe", "boots-suede-cognac"],
  },
  {
    id: "look-07",
    title: "Outer Statement, Detail Minim",
    vibe: "Kerja",
    gender: "wanita",
    slugs: ["trench-coat-statement-red", "wide-leg-trousers-stripe", "boots-suede-cognac", "tas-tangan-kulit-red"],
  },
  {
    id: "look-08",
    title: "Streetwear Berani",
    vibe: "Kasual",
    gender: "pria",
    slugs: ["jaket-bomber-rust", "celana-cargo-utility", "sneakers-colorblock-statement"],
  },
  {
    id: "look-09",
    title: "Biker Look, Basic di Dalam",
    vibe: "Malam",
    gender: "pria",
    slugs: ["jaket-kulit-biker-black", "kaos-basic-statement-white", "celana-cargo-utility", "sneakers-classic-white-orange"],
  },
  {
    id: "look-10",
    title: "Oversized, Tetap Rapi",
    vibe: "Kasual",
    gender: "pria",
    slugs: ["hoodie-oversized-signal-orange", "celana-cargo-utility", "sneakers-colorblock-statement"],
  },
  {
    id: "look-11",
    title: "Graphic Tee Sehari-hari",
    vibe: "Kasual",
    gender: "pria",
    slugs: ["kaos-graphic-skeleton", "celana-cargo-utility", "sneakers-classic-white-orange", "topi-cap-basic-white"],
  },
  {
    id: "look-12",
    title: "Denim Klasik, Rapi untuk Kerja",
    vibe: "Kerja",
    gender: "pria",
    slugs: ["jaket-denim-washed", "kaos-basic-statement-white", "celana-cargo-utility", "sepatu-formal-leather-brown"],
  },
  {
    id: "look-13",
    title: "Utility Layer untuk Cuaca Dingin",
    vibe: "Kasual",
    gender: "pria",
    slugs: ["jaket-parka-olive", "kaos-basic-statement-white", "celana-cargo-utility", "sepatu-formal-leather-brown"],
  },
];

export function getOutfitProducts(outfit: CuratedOutfit): Product[] {
  return outfit.slugs.map((slug) => getProductBySlug(slug)).filter((product): product is Product => Boolean(product));
}

/** Outfits that directly feature this product, used first for "complete the look". */
export function getOutfitsForProduct(slug: string): CuratedOutfit[] {
  return curatedOutfits.filter((outfit) => outfit.slugs.includes(slug));
}

/** Fallback: any curated look for the same gender, excluding the product's own outfits. */
export function getOutfitsForGender(gender: Gender, excludeIds: string[] = []): CuratedOutfit[] {
  return curatedOutfits.filter(
    (outfit) => (outfit.gender === gender || gender === "unisex") && !excludeIds.includes(outfit.id),
  );
}
