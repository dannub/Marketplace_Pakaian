import { photo, type PhotoKey } from "./images";

export type ProductColor = {
  name: string;
  hex: string;
};

export type ProductTag = "new" | "bestseller" | "sale" | "featured";
export type Gender = "wanita" | "pria" | "unisex";
export type CategorySlug = "wanita" | "pria" | "aksesori";

export type Product = {
  id: string;
  slug: string;
  name: string;
  categorySlug: CategorySlug;
  gender: Gender;
  price: number;
  originalPrice?: number;
  discountLabel?: string;
  rating: number;
  sold: number;
  shortDescription: string;
  description: string;
  material: string;
  care: string[];
  colors: ProductColor[];
  sizes: string[];
  images: PhotoKey[];
  tags: ProductTag[];
};

const clothingSizes = ["XS", "S", "M", "L", "XL"];
const shoeSizes = ["38", "39", "40", "41", "42", "43"];
const oneSize = ["One Size"];

export const products: Product[] = [
  // ---------------- WANITA ----------------
  {
    id: "p-01",
    slug: "blazer-oversized-electric",
    name: "Blazer Oversized Electric",
    categorySlug: "wanita",
    gender: "wanita",
    price: 429000,
    rating: 4.8,
    sold: 640,
    shortDescription: "Blazer oversized dengan bahu terstruktur dan warna electric blue yang berani.",
    description:
      "Blazer potongan oversized dengan bahu terstruktur, dirancang untuk dipakai longgar di luar kemeja atau langsung di atas kaos dasar. Warna electric blue jadi statement piece yang mudah jadi centerpiece outfit harian.",
    material: "Woven twill 65% poliester, 35% katun",
    care: ["Dry clean disarankan", "Setrika suhu rendah", "Jangan direndam"],
    colors: [
      { name: "Electric Blue", hex: "#2457F5" },
      { name: "Hitam", hex: "#111111" },
    ],
    sizes: clothingSizes,
    images: ["wanitaLook4", "detailRackWarm"],
    tags: ["new", "featured"],
  },
  {
    id: "p-02",
    slug: "dress-midi-coral-statement",
    name: "Dress Midi Coral Statement",
    categorySlug: "wanita",
    gender: "wanita",
    price: 389000,
    originalPrice: 459000,
    discountLabel: "Sale",
    rating: 4.9,
    sold: 1120,
    shortDescription: "Dress midi flowy warna coral red, potongan A-line yang jatuh ringan.",
    description:
      "Dress midi dengan potongan A-line yang jatuh ringan saat bergerak. Warna coral red membuatnya tampil berani tanpa perlu banyak aksesori tambahan — cukup satu piece untuk acara siang maupun malam.",
    material: "Satin drape 100% poliester",
    care: ["Cuci tangan air dingin", "Jangan diperas", "Gantung untuk mengeringkan"],
    colors: [
      { name: "Coral Red", hex: "#F14F45" },
      { name: "Ink Black", hex: "#111111" },
    ],
    sizes: clothingSizes,
    images: ["wanitaLook6", "wanitaLook7"],
    tags: ["sale"],
  },
  {
    id: "p-03",
    slug: "crop-top-sheer-layer",
    name: "Crop Top Sheer Layer",
    categorySlug: "wanita",
    gender: "wanita",
    price: 189000,
    rating: 4.6,
    sold: 890,
    shortDescription: "Crop top sheer berlapis, cocok dipakai sendiri atau dilayer dengan inner.",
    description:
      "Crop top berbahan sheer dengan tekstur ringan, didesain untuk dipakai sendiri di malam hari atau dilayer dengan inner tank saat siang. Detail jahitan rapi di setiap sisi.",
    material: "Chiffon sheer 100% poliester",
    care: ["Cuci tangan", "Tidak boleh diputihkan", "Setrika suhu rendah dari dalam"],
    colors: [
      { name: "Ink Black", hex: "#111111" },
      { name: "Ice White", hex: "#F5F7FA" },
    ],
    sizes: clothingSizes,
    images: ["wanitaSheer", "detailRackWhite"],
    tags: ["new"],
  },
  {
    id: "p-04",
    slug: "graphic-tee-trail-club",
    name: "Graphic Tee Trail Club",
    categorySlug: "wanita",
    gender: "wanita",
    price: 159000,
    rating: 4.7,
    sold: 2140,
    shortDescription: "Kaos graphic print dengan siluet relax fit, katun combed tebal.",
    description:
      "Kaos dengan sablon graphic bertema jalan-jalan, dicetak dengan teknik discharge print supaya hasilnya lembut dan tidak kaku. Siluet relax fit yang nyaman dipakai sepanjang hari.",
    material: "Katun combed 24s",
    care: ["Cuci bolak-balik", "Jangan disikat pada area sablon", "Jemur di tempat teduh"],
    colors: [
      { name: "Ice White", hex: "#F5F7FA" },
      { name: "Cool Grey", hex: "#D9DDE5" },
    ],
    sizes: clothingSizes,
    images: ["wanitaLook3", "detailTeesColorful"],
    tags: ["bestseller"],
  },
  {
    id: "p-05",
    slug: "wide-leg-trousers-stripe",
    name: "Wide Leg Trousers Stripe",
    categorySlug: "wanita",
    gender: "wanita",
    price: 329000,
    rating: 4.8,
    sold: 1560,
    shortDescription: "Celana wide leg motif garis, high waist dengan siluet drama di kaki.",
    description:
      "Celana potongan wide leg dengan motif garis vertikal, membuat kaki tampak lebih panjang. High waist dengan tali serut halus di pinggang untuk kenyamanan ekstra.",
    material: "Woven crepe 80% poliester, 20% rayon",
    care: ["Dry clean disarankan", "Setrika suhu sedang", "Simpan tergantung"],
    colors: [
      { name: "Ink Black / Ice White", hex: "#111111" },
      { name: "Cool Grey", hex: "#D9DDE5" },
    ],
    sizes: clothingSizes,
    images: ["heroWanita", "detailDenimWall"],
    tags: ["bestseller", "featured"],
  },
  {
    id: "p-06",
    slug: "knit-sweater-colorblock",
    name: "Knit Sweater Colorblock",
    categorySlug: "wanita",
    gender: "wanita",
    price: 299000,
    rating: 4.6,
    sold: 470,
    shortDescription: "Sweater rajut colorblock, hangat tanpa terasa berat saat dipakai.",
    description:
      "Sweater rajut dengan teknik colorblock geometris, dibuat dari yarn campuran yang hangat tapi ringan. Cocok dipakai lapis dalam maupun sendiri saat cuaca sejuk.",
    material: "Rajut akrilik 70%, wool 30%",
    care: ["Dry clean disarankan", "Jangan disikat", "Simpan dilipat, bukan digantung"],
    colors: [
      { name: "Krem / Rust", hex: "#C98A5E" },
      { name: "Cool Grey", hex: "#D9DDE5" },
    ],
    sizes: clothingSizes,
    images: ["wanitaLook5", "detailRackWarm"],
    tags: [],
  },
  {
    id: "p-07",
    slug: "trench-coat-statement-red",
    name: "Trench Coat Statement Red",
    categorySlug: "wanita",
    gender: "wanita",
    price: 549000,
    originalPrice: 649000,
    discountLabel: "Sale",
    rating: 4.9,
    sold: 320,
    shortDescription: "Trench coat panjang warna merah maroon dengan belt pinggang.",
    description:
      "Trench coat panjang dengan potongan tailored dan belt di pinggang untuk membentuk siluet. Warna merah maroon yang dalam membuatnya jadi outer statement untuk musim apa saja.",
    material: "Wool blend 60%, poliester 40%",
    care: ["Dry clean only", "Simpan tergantung dengan hanger tebal", "Hindari sinar matahari langsung"],
    colors: [{ name: "Maroon", hex: "#7A1F2B" }, { name: "Ink Black", hex: "#111111" }],
    sizes: clothingSizes,
    images: ["wanitaShopper", "detailStoreInterior"],
    tags: ["sale", "featured"],
  },
  {
    id: "p-08",
    slug: "sundress-coral-wrap",
    name: "Sundress Coral Wrap",
    categorySlug: "wanita",
    gender: "wanita",
    price: 259000,
    rating: 4.7,
    sold: 780,
    shortDescription: "Dress wrap lengan pendek, ringan untuk cuaca panas dan liburan.",
    description:
      "Dress model wrap dengan lengan pendek dan potongan flowy, dibuat dari bahan rayon yang sejuk di kulit. Pilihan tepat untuk acara outdoor maupun liburan pantai.",
    material: "Rayon viscose 100%",
    care: ["Cuci tangan air dingin", "Jangan diperas kuat", "Setrika suhu rendah"],
    colors: [{ name: "Coral Red", hex: "#F14F45" }, { name: "Soft Lavender", hex: "#DDD8FF" }],
    sizes: clothingSizes,
    images: ["wanitaLook7", "detailRackWarm"],
    tags: ["new"],
  },

  // ---------------- PRIA ----------------
  {
    id: "p-09",
    slug: "jaket-bomber-rust",
    name: "Jaket Bomber Rust",
    categorySlug: "pria",
    gender: "pria",
    price: 459000,
    rating: 4.8,
    sold: 540,
    shortDescription: "Bomber jacket warna rust dengan finishing satin dan rib di ujung.",
    description:
      "Bomber jacket dengan warna rust yang hangat, finishing satin membuatnya terlihat lebih premium. Rib di kerah, ujung lengan, dan pinggang menjaga bentuknya tetap rapi.",
    material: "Satin poliester dengan lapisan dalam quilting",
    care: ["Dry clean disarankan", "Jangan disetrika langsung pada satin", "Simpan tergantung"],
    colors: [{ name: "Rust", hex: "#B5573B" }, { name: "Ink Black", hex: "#111111" }],
    sizes: clothingSizes,
    images: ["priaLook7", "detailStoreInterior"],
    tags: ["new", "featured"],
  },
  {
    id: "p-10",
    slug: "jaket-kulit-biker-black",
    name: "Jaket Kulit Biker Black",
    categorySlug: "pria",
    gender: "pria",
    price: 599000,
    originalPrice: 699000,
    discountLabel: "Sale",
    rating: 4.9,
    sold: 410,
    shortDescription: "Jaket kulit sintetis model biker dengan resleting asimetris.",
    description:
      "Jaket kulit sintetis dengan potongan biker klasik, resleting asimetris di depan dan detail strap di kerah. Dilapisi dalam yang tetap nyaman untuk pemakaian harian.",
    material: "Kulit sintetis PU dengan lining polyester",
    care: ["Lap dengan kain lembab", "Jangan dicuci mesin", "Simpan di tempat sejuk"],
    colors: [{ name: "Ink Black", hex: "#111111" }],
    sizes: clothingSizes,
    images: ["priaLook3", "priaLook5"],
    tags: ["sale"],
  },
  {
    id: "p-11",
    slug: "hoodie-oversized-signal-orange",
    name: "Hoodie Oversized Signal Orange",
    categorySlug: "pria",
    gender: "pria",
    price: 289000,
    rating: 4.7,
    sold: 1330,
    shortDescription: "Hoodie oversized fleece tebal, warna signal orange yang mencolok.",
    description:
      "Hoodie dengan fit oversized dan fleece tebal di bagian dalam, dirancang untuk statement look yang santai. Warna signal orange dipilih supaya tetap standout meski dipakai simpel.",
    material: "Fleece katun 80%, poliester 20%",
    care: ["Cuci bolak-balik air dingin", "Jangan pakai pengering suhu tinggi", "Jemur mendatar"],
    colors: [{ name: "Signal Orange", hex: "#E8622A" }, { name: "Ink Black", hex: "#111111" }],
    sizes: clothingSizes,
    images: ["priaLook6", "detailTeesColorful"],
    tags: ["new"],
  },
  {
    id: "p-12",
    slug: "kaos-graphic-skeleton",
    name: "Kaos Graphic Skeleton",
    categorySlug: "pria",
    gender: "pria",
    price: 179000,
    rating: 4.6,
    sold: 1980,
    shortDescription: "Kaos graphic print tangan skeleton, katun tebal dengan hem drop shoulder.",
    description:
      "Kaos dengan sablon graphic besar di dada, potongan drop shoulder yang nyaman untuk gerak bebas. Katun tebal 24s membuat print tetap awet meski dicuci berkali-kali.",
    material: "Katun combed 24s",
    care: ["Cuci bolak-balik", "Setrika dari dalam", "Jangan disikat pada area sablon"],
    colors: [{ name: "Ink Black", hex: "#111111" }, { name: "Cool Grey", hex: "#D9DDE5" }],
    sizes: clothingSizes,
    images: ["priaGraphicTee", "detailTeesGreen"],
    tags: ["bestseller"],
  },
  {
    id: "p-13",
    slug: "kaos-basic-statement-white",
    name: "Kaos Basic Statement White",
    categorySlug: "pria",
    gender: "pria",
    price: 149000,
    rating: 4.8,
    sold: 3210,
    shortDescription: "Kaos basic potongan regular, katun premium dengan jahitan rapi.",
    description:
      "Kaos basic dengan potongan regular fit, dibuat dari katun premium yang lembut dan tidak mudah melar. Jadi item wajib untuk dilayer dengan outer apa saja.",
    material: "Katun combed 30s",
    care: ["Cuci bolak-balik", "Jemur di tempat teduh", "Setrika suhu sedang"],
    colors: [{ name: "Ice White", hex: "#F5F7FA" }, { name: "Ink Black", hex: "#111111" }],
    sizes: clothingSizes,
    images: ["priaLook2", "detailRackWhite"],
    tags: ["bestseller"],
  },
  {
    id: "p-14",
    slug: "jaket-denim-washed",
    name: "Jaket Denim Washed",
    categorySlug: "pria",
    gender: "pria",
    price: 399000,
    rating: 4.7,
    sold: 610,
    shortDescription: "Jaket denim washed dengan detail kancing kayu dan kantong depan.",
    description:
      "Jaket denim dengan proses washed supaya warnanya terlihat lebih lawas, dilengkapi kancing kayu dan dua kantong depan. Cocok jadi outer untuk hampir semua tampilan kasual.",
    material: "Denim katun 100%, 12oz",
    care: ["Cuci terpisah", "Balik sebelum cuci", "Jemur di tempat teduh"],
    colors: [{ name: "Washed Blue", hex: "#5B7398" }],
    sizes: clothingSizes,
    images: ["priaLook4", "detailDenimWall"],
    tags: ["featured"],
  },
  {
    id: "p-15",
    slug: "jaket-parka-olive",
    name: "Jaket Parka Olive",
    categorySlug: "pria",
    gender: "pria",
    price: 469000,
    rating: 4.6,
    sold: 290,
    shortDescription: "Parka dengan hood dan banyak kantong utility, warna olive.",
    description:
      "Parka dengan hood yang bisa dilepas dan beberapa kantong utility di bagian depan. Warna olive membuatnya mudah dipadukan dengan basic apa saja tanpa terlihat berlebihan.",
    material: "Cotton twill dengan water repellent finish",
    care: ["Dry clean disarankan", "Jangan disetrika pada zipper", "Simpan tergantung"],
    colors: [{ name: "Olive", hex: "#6B7052" }, { name: "Ink Black", hex: "#111111" }],
    sizes: clothingSizes,
    images: ["priaLook1", "detailRackWarm"],
    tags: [],
  },
  {
    id: "p-16",
    slug: "celana-cargo-utility",
    name: "Celana Cargo Utility",
    categorySlug: "pria",
    gender: "pria",
    price: 329000,
    originalPrice: 389000,
    discountLabel: "Sale",
    rating: 4.7,
    sold: 860,
    shortDescription: "Celana cargo dengan banyak kantong utility dan tali serut di ujung kaki.",
    description:
      "Celana cargo dengan enam kantong utility fungsional dan tali serut di ujung kaki untuk siluet yang lebih tapered. Bahan tebal tapi tetap fleksibel untuk gerak aktif.",
    material: "Ripstop katun 98%, spandex 2%",
    care: ["Cuci bolak-balik", "Jangan disetrika pada kantong resleting", "Jemur mendatar"],
    colors: [{ name: "Cool Grey", hex: "#D9DDE5" }, { name: "Ink Black", hex: "#111111" }],
    sizes: clothingSizes,
    images: ["priaGroupLifestyle", "detailDenimWall"],
    tags: ["sale"],
  },

  // ---------------- AKSESORI ----------------
  {
    id: "p-17",
    slug: "sneakers-classic-white-orange",
    name: "Sneakers Classic White-Orange",
    categorySlug: "aksesori",
    gender: "unisex",
    price: 349000,
    rating: 4.8,
    sold: 1420,
    shortDescription: "Sneakers low top dengan aksen orange gradient di sisi outsole.",
    description:
      "Sneakers low top dengan upper mesh breathable dan aksen gradient orange di outsole. Ringan dipakai jalan jauh maupun sekadar dipadukan dengan outfit harian.",
    material: "Upper mesh, outsole rubber",
    care: ["Lap dengan kain lembab", "Jangan dicuci mesin", "Simpan dengan shoe tree"],
    colors: [{ name: "Ice White / Coral", hex: "#F14F45" }],
    sizes: shoeSizes,
    images: ["aksesoriSneakerWhite", "detailRackWhite"],
    tags: ["new", "bestseller"],
  },
  {
    id: "p-18",
    slug: "sneakers-colorblock-statement",
    name: "Sneakers Colorblock Statement",
    categorySlug: "aksesori",
    gender: "unisex",
    price: 459000,
    originalPrice: 529000,
    discountLabel: "Sale",
    rating: 4.7,
    sold: 380,
    shortDescription: "Sneakers chunky dengan panel warna-warni dan tali signature merah.",
    description:
      "Sneakers dengan siluet chunky dan panel warna-warni di setiap sisi, dilengkapi tali signature merah yang jadi ciri khasnya. Dibuat untuk yang ingin tampil paling standout.",
    material: "Upper synthetic multi-panel, outsole EVA",
    care: ["Lap dengan kain lembab", "Jangan direndam", "Simpan di kotak aslinya"],
    colors: [{ name: "Multicolor", hex: "#2457F5" }],
    sizes: shoeSizes,
    images: ["aksesoriSneakerColor", "detailTeesColorful"],
    tags: ["sale", "featured"],
  },
  {
    id: "p-19",
    slug: "tas-tangan-kulit-red",
    name: "Tas Tangan Kulit Red",
    categorySlug: "aksesori",
    gender: "unisex",
    price: 389000,
    rating: 4.9,
    sold: 260,
    shortDescription: "Handbag kulit sintetis dengan struktur box dan gesper metal.",
    description:
      "Handbag berstruktur box dengan gesper metal di bagian depan, cukup untuk membawa barang harian tanpa kehilangan bentuknya. Warna merah membuatnya jadi aksen di setiap outfit.",
    material: "Kulit sintetis PU dengan rangka internal",
    care: ["Lap dengan kain kering", "Simpan dengan dust bag", "Hindari air"],
    colors: [{ name: "Coral Red", hex: "#F14F45" }, { name: "Ink Black", hex: "#111111" }],
    sizes: oneSize,
    images: ["aksesoriHandbagRed", "detailStoreInterior"],
    tags: ["featured"],
  },
  {
    id: "p-20",
    slug: "topi-cap-basic-white",
    name: "Topi Cap Basic White",
    categorySlug: "aksesori",
    gender: "unisex",
    price: 99000,
    rating: 4.6,
    sold: 980,
    shortDescription: "Cap enam panel dengan strap adjustable dan bordir logo kecil.",
    description:
      "Cap enam panel klasik dengan strap belakang yang bisa diatur, bordir logo kecil di depan supaya tetap minimal. Cocok jadi finishing touch untuk outfit apa saja.",
    material: "Cotton twill 100%",
    care: ["Lap dengan kain lembab", "Jangan dicuci mesin", "Jemur di tempat teduh"],
    colors: [{ name: "Ice White", hex: "#F5F7FA" }, { name: "Ink Black", hex: "#111111" }],
    sizes: oneSize,
    images: ["priaCap", "detailRackWhite"],
    tags: ["new"],
  },
  {
    id: "p-21",
    slug: "heels-floral-statement",
    name: "Heels Floral Statement",
    categorySlug: "aksesori",
    gender: "wanita",
    price: 419000,
    rating: 4.7,
    sold: 190,
    shortDescription: "Heels stiletto dengan motif floral print, tinggi 9cm.",
    description:
      "Heels stiletto dengan motif floral yang playful, tinggi hak 9cm untuk siluet yang elegan tanpa mengorbankan kenyamanan berjalan. Sol dalam empuk dengan padding tambahan.",
    material: "Upper satin print, outsole rubber",
    care: ["Lap dengan kain kering", "Simpan di kotak aslinya", "Hindari air"],
    colors: [{ name: "Electric Blue Floral", hex: "#2457F5" }],
    sizes: shoeSizes,
    images: ["aksesoriHeelsFloral", "detailRackWarm"],
    tags: ["new", "featured"],
  },
  {
    id: "p-22",
    slug: "boots-suede-cognac",
    name: "Boots Suede Cognac",
    categorySlug: "aksesori",
    gender: "wanita",
    price: 459000,
    rating: 4.8,
    sold: 520,
    shortDescription: "Ankle boots suede warna cognac dengan heel block 6cm.",
    description:
      "Ankle boots berbahan suede dengan warna cognac hangat, heel block 6cm memberi tambahan tinggi tanpa mengurangi kenyamanan. Cocok dipadukan dengan dress maupun celana panjang.",
    material: "Suede sintetis, outsole rubber",
    care: ["Sikat khusus suede", "Jangan terkena air langsung", "Simpan dengan shoe tree"],
    colors: [{ name: "Cognac", hex: "#9B6B43" }],
    sizes: shoeSizes,
    images: ["aksesoriFlatlayBoots", "detailDenimWall"],
    tags: ["bestseller"],
  },
  {
    id: "p-23",
    slug: "sepatu-formal-leather-brown",
    name: "Sepatu Formal Leather Brown",
    categorySlug: "aksesori",
    gender: "pria",
    price: 389000,
    rating: 4.7,
    sold: 340,
    shortDescription: "Sepatu formal kulit sintetis model oxford, warna brown.",
    description:
      "Sepatu formal model oxford dengan finishing kulit sintetis yang halus, cocok untuk kebutuhan kerja maupun acara semi-formal. Sol dalam empuk untuk pemakaian sepanjang hari.",
    material: "Kulit sintetis PU, outsole rubber",
    care: ["Lap dengan kain kering", "Gunakan shoe polish khusus", "Simpan dengan shoe tree"],
    colors: [{ name: "Brown", hex: "#6B4A34" }, { name: "Ink Black", hex: "#111111" }],
    sizes: shoeSizes,
    images: ["aksesoriShoesFlatlay", "detailStoreInterior"],
    tags: [],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(categorySlug: string) {
  return products.filter((product) => product.categorySlug === categorySlug);
}

export function getProductsByGender(gender: Gender) {
  return products.filter((product) => product.gender === gender || product.gender === "unisex");
}

export function getProductsByTag(tag: ProductTag) {
  return products.filter((product) => product.tags.includes(tag));
}

export function productImage(product: Product, index = 0, width = 1200) {
  const key = product.images[index] ?? product.images[0];
  return photo(key, width);
}

export function productImages(product: Product, width = 1200) {
  return product.images.map((key) => photo(key, width));
}
