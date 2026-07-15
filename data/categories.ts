export type Category = {
  slug: "wanita" | "pria" | "aksesori";
  name: string;
  description: string;
  image: import("./images").PhotoKey;
};

import { photo } from "./images";
import { getProductsByCategory } from "./products";

export const categories: Category[] = [
  {
    slug: "wanita",
    name: "Wanita",
    description: "Potongan feminin dengan warna tegas dan detail yang mudah dipadukan.",
    image: "categoryWanitaPortrait",
  },
  {
    slug: "pria",
    name: "Pria",
    description: "Streetwear dan essential kasual untuk gerak tanpa batas.",
    image: "categoryPriaLandscape",
  },
  {
    slug: "aksesori",
    name: "Aksesori",
    description: "Detail kecil yang menyempurnakan tampilan — dari sepatu sampai tas.",
    image: "categoryAksesoriSmall",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function categoryImage(slug: string) {
  const category = getCategoryBySlug(slug);
  return category ? photo(category.image, 1200) : photo("categoryWanitaPortrait", 1200);
}

export function categoryProductCount(slug: string) {
  return getProductsByCategory(slug).length;
}
