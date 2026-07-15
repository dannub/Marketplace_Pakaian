import type { Metadata } from "next";
import { WishlistClient } from "@/components/wishlist/WishlistClient";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Produk-produk favorit yang kamu simpan di MONO Studio.",
};

export default function WishlistPage() {
  return <WishlistClient />;
}
