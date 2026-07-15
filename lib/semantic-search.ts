import { products as allProducts, type Gender, type Product } from "@/data/products";

/**
 * "Semantic-feeling" search — no real NLP/API involved. We combine a few dummy
 * signal detectors (occasion/vibe, color, gender, price intent, discount
 * intent) with a literal substring fallback, then score+rank every product by
 * how many signals it hits. This makes natural-language-ish queries like
 * "outfit kerja warna netral" return sensible, ranked results instead of a
 * flat literal-match list like the old /koleksi search bar.
 */

type VibeIntent = {
  keywords: string[];
  /** Curated slugs that best represent this vibe, hand-picked from the catalog. */
  slugs: string[];
};

const VIBE_INTENTS: VibeIntent[] = [
  {
    keywords: ["kerja", "kantor", "formal", "office", "profesional", "meeting"],
    slugs: [
      "blazer-oversized-electric",
      "wide-leg-trousers-stripe",
      "trench-coat-statement-red",
      "sepatu-formal-leather-brown",
      "tas-tangan-kulit-red",
      "jaket-denim-washed",
      "boots-suede-cognac",
      "celana-cargo-utility",
    ],
  },
  {
    keywords: ["pantai", "liburan", "panas", "summer", "beach", "vacation", "cerah"],
    slugs: [
      "sundress-coral-wrap",
      "dress-midi-coral-statement",
      "graphic-tee-trail-club",
      "kaos-basic-statement-white",
      "kaos-graphic-skeleton",
      "sneakers-classic-white-orange",
      "sneakers-colorblock-statement",
      "crop-top-sheer-layer",
      "topi-cap-basic-white",
    ],
  },
  {
    keywords: ["hangat", "dingin", "musim hujan", "winter", "sejuk", "hujan", "gunung"],
    slugs: [
      "knit-sweater-colorblock",
      "jaket-bomber-rust",
      "jaket-kulit-biker-black",
      "jaket-parka-olive",
      "boots-suede-cognac",
      "hoodie-oversized-signal-orange",
      "trench-coat-statement-red",
    ],
  },
  {
    keywords: ["malam", "party", "pesta", "dinner", "kondangan"],
    slugs: [
      "dress-midi-coral-statement",
      "heels-floral-statement",
      "crop-top-sheer-layer",
      "jaket-kulit-biker-black",
      "tas-tangan-kulit-red",
    ],
  },
  {
    keywords: ["kasual", "santai", "harian", "sehari-hari", "jalan-jalan", "nongkrong"],
    slugs: [
      "graphic-tee-trail-club",
      "kaos-graphic-skeleton",
      "kaos-basic-statement-white",
      "hoodie-oversized-signal-orange",
      "celana-cargo-utility",
      "sneakers-classic-white-orange",
      "jaket-denim-washed",
    ],
  },
  {
    keywords: ["olahraga", "aktif", "gerak", "sporty"],
    slugs: ["celana-cargo-utility", "sneakers-classic-white-orange", "sneakers-colorblock-statement", "hoodie-oversized-signal-orange"],
  },
];

/** Indonesian color word -> substrings to look for inside product.colors[].name (lowercased). */
const COLOR_KEYWORDS: Record<string, string[]> = {
  biru: ["blue", "electric"],
  merah: ["red", "coral", "maroon"],
  hitam: ["black", "ink"],
  putih: ["white", "ice"],
  abu: ["grey", "gray", "cool"],
  hijau: ["olive", "green"],
  oranye: ["orange", "rust", "signal"],
  orange: ["orange", "rust", "signal"],
  coklat: ["brown", "cognac", "washed"],
  cokelat: ["brown", "cognac", "washed"],
  krem: ["krem", "cream", "cognac"],
  netral: ["black", "ink", "white", "ice", "grey", "cool", "cognac", "brown"],
  ungu: ["lavender", "purple"],
  lavender: ["lavender"],
};

/** Generic Indonesian/English product-type word -> substrings to look for inside product.name. */
const TYPE_KEYWORDS: Record<string, string[]> = {
  sepatu: ["sepatu", "sneakers", "boots", "heels"],
  sneakers: ["sneakers"],
  boots: ["boots"],
  heels: ["heels"],
  tas: ["tas ", "handbag"],
  topi: ["topi", "cap"],
  jaket: ["jaket"],
  celana: ["celana", "trousers", "cargo"],
  kaos: ["kaos"],
  dress: ["dress"],
  gaun: ["dress"],
  blazer: ["blazer"],
  hoodie: ["hoodie"],
  sweater: ["sweater"],
  coat: ["coat"],
  parka: ["parka"],
};

const GENDER_KEYWORDS: Record<string, Gender> = {
  wanita: "wanita",
  cewek: "wanita",
  cewe: "wanita",
  perempuan: "wanita",
  women: "wanita",
  pria: "pria",
  cowok: "pria",
  cowo: "pria",
  laki: "pria",
  men: "pria",
};

const CHEAP_KEYWORDS = ["murah", "terjangkau", "hemat", "budget"];
const EXPENSIVE_KEYWORDS = ["mahal", "premium", "mewah", "eksklusif"];
const DISCOUNT_KEYWORDS = ["diskon", "promo", "sale", "obral"];

function normalize(text: string) {
  return text.toLowerCase().trim();
}

/**
 * Ranks the catalog against a natural-language-ish query. Returns `[]` for an
 * empty/whitespace query so callers can render a "browse suggestions" state
 * instead of a "no results" state.
 */
export function semanticSearch(query: string, productPool: Product[] = allProducts): Product[] {
  const fullQuery = normalize(query);
  if (!fullQuery) return [];

  const tokens = fullQuery.split(/\s+/).filter(Boolean);

  let genderFilter: Gender | null = null;
  for (const token of tokens) {
    if (GENDER_KEYWORDS[token]) {
      genderFilter = GENDER_KEYWORDS[token];
      break;
    }
  }

  const vibeSlugs = new Set<string>();
  for (const intent of VIBE_INTENTS) {
    if (intent.keywords.some((keyword) => fullQuery.includes(keyword))) {
      intent.slugs.forEach((slug) => vibeSlugs.add(slug));
    }
  }

  const colorMatchers: string[] = [];
  for (const [keyword, matches] of Object.entries(COLOR_KEYWORDS)) {
    if (fullQuery.includes(keyword)) colorMatchers.push(...matches);
  }

  const typeMatchers: string[] = [];
  for (const [keyword, matches] of Object.entries(TYPE_KEYWORDS)) {
    if (fullQuery.includes(keyword)) typeMatchers.push(...matches);
  }

  const wantsCheap = CHEAP_KEYWORDS.some((keyword) => fullQuery.includes(keyword));
  const wantsExpensive = EXPENSIVE_KEYWORDS.some((keyword) => fullQuery.includes(keyword));
  const wantsDiscount = DISCOUNT_KEYWORDS.some((keyword) => fullQuery.includes(keyword));

  const genderScoped = genderFilter
    ? productPool.filter((product) => product.gender === genderFilter || product.gender === "unisex")
    : productPool;

  const scored = genderScoped.map((product) => {
    let score = 0;
    let strongSignal = false;
    const haystack = `${product.name} ${product.shortDescription} ${product.description} ${product.material}`.toLowerCase();

    if (vibeSlugs.has(product.slug)) {
      score += 3;
      strongSignal = true;
    }

    if (colorMatchers.length > 0) {
      const colorHit = product.colors.some((color) =>
        colorMatchers.some((matcher) => color.name.toLowerCase().includes(matcher)),
      );
      if (colorHit) {
        score += 2;
        strongSignal = true;
      }
    }

    if (typeMatchers.length > 0) {
      const typeHit = typeMatchers.some((matcher) => product.name.toLowerCase().includes(matcher));
      if (typeHit) {
        score += 4;
        strongSignal = true;
      }
    }

    if (genderFilter) score += 1;

    if (wantsDiscount) {
      if (product.discountLabel) {
        score += 2;
        strongSignal = true;
      } else {
        score -= 1;
      }
    }

    if (haystack.includes(fullQuery)) {
      score += 3;
      strongSignal = true;
    } else {
      const tokenHits = tokens.filter((token) => token.length > 2 && haystack.includes(token)).length;
      if (tokenHits > 0) {
        score += tokenHits;
        strongSignal = true;
      }
    }

    return { product, score, strongSignal };
  });

  const withSignal = scored.filter((entry) => entry.score > 0);
  const ranked = [...withSignal].sort(
    (a, b) => b.score - a.score || b.product.rating - a.product.rating || b.product.sold - a.product.sold,
  );

  // Price-intent queries ("murah", "mahal") re-sort by price, but stay scoped to
  // whichever products carry a strong signal (vibe/color/type/discount/phrase
  // match) when any exist, so e.g. "sepatu diskon" still leads with actual
  // discounted shoes instead of the cheapest unrelated item in the catalog.
  const hasStrongSignal = ranked.some((entry) => entry.strongSignal);
  const priceBasis = hasStrongSignal ? ranked.filter((entry) => entry.strongSignal) : ranked;

  let matched = ranked.map((entry) => entry.product);

  if (wantsCheap) {
    matched = [...priceBasis].map((entry) => entry.product).sort((a, b) => a.price - b.price);
  } else if (wantsExpensive) {
    matched = [...priceBasis]
      .map((entry) => entry.product)
      .sort((a, b) => {
        const featuredA = a.tags.includes("featured") ? 1 : 0;
        const featuredB = b.tags.includes("featured") ? 1 : 0;
        return featuredB - featuredA || b.price - a.price;
      });
  }

  return matched;
}
