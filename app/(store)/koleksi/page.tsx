import type { Metadata } from "next";
import { KoleksiClient } from "@/components/koleksi/KoleksiClient";

export const metadata: Metadata = {
  title: "Koleksi",
  description: "Jelajahi semua koleksi wanita, pria, dan aksesori di MONO Studio.",
};

type KoleksiPageProps = {
  searchParams: Promise<{ category?: string; gender?: string; tag?: string; sort?: string; q?: string }>;
};

export default async function KoleksiPage({ searchParams }: KoleksiPageProps) {
  const params = await searchParams;

  return (
    <KoleksiClient
      initialCategory={params.category}
      initialGender={params.gender}
      initialTag={params.tag}
      initialSort={params.sort}
      initialQuery={params.q}
    />
  );
}
