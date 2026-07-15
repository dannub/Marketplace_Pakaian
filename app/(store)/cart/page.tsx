import type { Metadata } from "next";
import { CartClient } from "@/components/cart/CartClient";

export const metadata: Metadata = {
  title: "Keranjang",
  description: "Tinjau kembali produk yang sudah kamu pilih sebelum checkout.",
};

export default function CartPage() {
  return <CartClient />;
}
