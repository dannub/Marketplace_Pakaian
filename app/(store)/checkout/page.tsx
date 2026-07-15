import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Lengkapi alamat, ekspedisi, dan metode pembayaran pesananmu.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
