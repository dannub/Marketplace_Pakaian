import { photo, type PhotoKey } from "./images";

export type Review = {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  productSlug: string;
  avatar: PhotoKey;
  date: string;
};

export const reviews: Review[] = [
  {
    id: "r-01",
    name: "Amelia Putri",
    location: "Jakarta Selatan",
    rating: 5,
    comment:
      "Blazer electric blue-nya bener-bener statement piece, bahannya juga nggak murahan. Dipakai ke kantor langsung banyak yang nanya belinya di mana.",
    productSlug: "blazer-oversized-electric",
    avatar: "portraitWoman1",
    date: "3 hari lalu",
  },
  {
    id: "r-02",
    name: "Bagas Wirawan",
    location: "Bandung",
    rating: 5,
    comment:
      "Bomber rust ini worth it banget, warnanya nggak pasaran dan jahitannya rapi. Ukurannya juga true to size.",
    productSlug: "jaket-bomber-rust",
    avatar: "portraitMan1",
    date: "1 minggu lalu",
  },
  {
    id: "r-03",
    name: "Citra Ayu Lestari",
    location: "Yogyakarta",
    rating: 4,
    comment:
      "Dress coral-nya cantik dan bahannya jatuh banget, cuma menurut saya size chart-nya perlu dicek dulu, punyaku agak longgar di pinggang.",
    productSlug: "dress-midi-coral-statement",
    avatar: "portraitWoman2",
    date: "2 minggu lalu",
  },
  {
    id: "r-04",
    name: "Dimas Aditya",
    location: "Surabaya",
    rating: 5,
    comment:
      "Sneakers colorblock-nya jadi centerpiece outfit tiap dipakai. Sudah tiga bulan pakai dan solnya masih awet.",
    productSlug: "sneakers-colorblock-statement",
    avatar: "portraitMan2",
    date: "5 hari lalu",
  },
  {
    id: "r-05",
    name: "Eka Rahmawati",
    location: "Malang",
    rating: 5,
    comment:
      "Wide leg trousers-nya bikin kaki kelihatan lebih panjang, bahannya juga nggak gampang kusut dibawa kerja seharian.",
    productSlug: "wide-leg-trousers-stripe",
    avatar: "portraitWoman3",
    date: "4 hari lalu",
  },
  {
    id: "r-06",
    name: "Farrel Nugraha",
    location: "Tangerang",
    rating: 4,
    comment:
      "Hoodie signal orange-nya tebal dan hangat, warnanya juga persis seperti foto. Semoga next drop ada size XXL.",
    productSlug: "hoodie-oversized-signal-orange",
    avatar: "portraitWoman4",
    date: "1 minggu lalu",
  },
  {
    id: "r-07",
    name: "Gita Puspitasari",
    location: "Depok",
    rating: 5,
    comment:
      "Handbag merahnya solid banget bentuknya, gesper metalnya juga kokoh. Pas dipakai daily jadi aksen di outfit netral.",
    productSlug: "tas-tangan-kulit-red",
    avatar: "portraitWoman5",
    date: "6 hari lalu",
  },
  {
    id: "r-08",
    name: "Hendra Saputra",
    location: "Semarang",
    rating: 5,
    comment:
      "Kaos graphic skeleton-nya sablonnya awet meski sudah dicuci berkali-kali, katunnya juga nggak panas dipakai.",
    productSlug: "kaos-graphic-skeleton",
    avatar: "portraitWoman6",
    date: "2 hari lalu",
  },
];

export function reviewAvatar(review: Review, width = 200) {
  return photo(review.avatar, width);
}
