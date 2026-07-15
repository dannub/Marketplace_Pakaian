import type { Metadata } from "next";
import { OutfitBuilderClient } from "@/components/outfit-builder/OutfitBuilderClient";

export const metadata: Metadata = {
  title: "Outfit Builder",
  description: "Susun outfit lengkap dari koleksi MONO Studio dan lihat total harganya sebelum checkout.",
};

export default function OutfitBuilderPage() {
  return <OutfitBuilderClient />;
}
