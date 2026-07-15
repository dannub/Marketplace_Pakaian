import type { Metadata } from "next";
import { CompareTable } from "@/components/compare/CompareTable";

export const metadata: Metadata = {
  title: "Bandingkan Produk",
  description: "Bandingkan spesifikasi beberapa produk MONO Studio secara berdampingan.",
};

export default function ComparePage() {
  return <CompareTable />;
}
