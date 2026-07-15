import type { PhotoKey } from "./images";

export type CampaignTone = "blue" | "black" | "coral" | "lavender";

export type Campaign = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  image: PhotoKey;
  tone: CampaignTone;
};

export const campaigns: Campaign[] = [
  {
    id: "c-wanita",
    label: "Campaign Wanita / Drop 03",
    title: "Berani tampil, sesuai suasana.",
    subtitle: "Koleksi wanita dengan potongan tegas dan warna yang gampang jadi pusat perhatian.",
    ctaLabel: "Belanja Koleksi Wanita",
    href: "/koleksi?gender=wanita",
    image: "campaignWanita",
    tone: "blue",
  },
  {
    id: "c-pria",
    label: "Campaign Pria / Drop 03",
    title: "Basic yang nggak pernah biasa.",
    subtitle: "Streetwear dan essential harian untuk gerak tanpa batas, dari kantor sampai malam minggu.",
    ctaLabel: "Belanja Koleksi Pria",
    href: "/koleksi?gender=pria",
    image: "campaignPria",
    tone: "black",
  },
  {
    id: "c-sale",
    label: "Sale / Berlaku Terbatas",
    title: "SALE SAMPAI 30%",
    subtitle: "Potongan harga untuk pilihan item terbaik — selagi ukuran dan warna favoritmu masih ada.",
    ctaLabel: "Lihat Semua Sale",
    href: "/koleksi?tag=sale",
    image: "saleShopper",
    tone: "coral",
  },
];

// Kept for backward-compat naming with earlier iterations of this file.
export const banners = campaigns;
