import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = { title: "Showcase" };

type Block = {
  label: string;
  heading: string;
  description: string;
  links: { label: string; href: string }[];
  bg: string;
  text: string;
  buttonClass: string;
};

const blocks: Block[] = [
  {
    label: "Storefront",
    heading: "Pengalaman Storefront",
    description:
      "Jelajahi koleksi wanita, pria, dan aksesori lewat hero editorial, grid kategori, dan rail produk yang mudah dipindai — dari beranda sampai halaman koleksi lengkap.",
    links: [
      { label: "Lihat Beranda", href: "/" },
      { label: "Lihat Koleksi", href: "/koleksi" },
    ],
    bg: "bg-electric-blue",
    text: "text-pure-white",
    buttonClass: "bg-pure-white text-electric-blue",
  },
  {
    label: "Product Detail",
    heading: "Detail Produk",
    description:
      "Halaman produk menampilkan galeri gambar, pilihan warna dan ukuran, deskripsi material dan perawatan, hingga rating & ulasan — semua dalam satu tampilan yang jelas.",
    links: [{ label: "Lihat Contoh Produk", href: "/product/blazer-oversized-electric" }],
    bg: "bg-ink-black",
    text: "text-pure-white",
    buttonClass: "bg-pure-white text-ink-black",
  },
  {
    label: "Akun",
    heading: "Akun & Wishlist",
    description:
      "Kelola profil, alamat pengiriman, riwayat pesanan, dan daftar produk favorit yang disimpan untuk dibeli belakangan.",
    links: [{ label: "Lihat Akun", href: "/account" }],
    bg: "bg-soft-lavender",
    text: "text-ink-black",
    buttonClass: "bg-ink-black text-pure-white",
  },
  {
    label: "Promo",
    heading: "Promo & Diskon",
    description:
      "Voucher dan label diskon otomatis diterapkan di halaman koleksi bertag sale hingga keranjang belanja, lengkap dengan perhitungan potongan harga.",
    links: [
      { label: "Lihat Produk Sale", href: "/koleksi?tag=sale" },
      { label: "Lihat Keranjang", href: "/cart" },
    ],
    bg: "bg-coral-red",
    text: "text-pure-white",
    buttonClass: "bg-pure-white text-coral-red",
  },
  {
    label: "Admin",
    heading: "Admin Interface",
    description:
      "Dasbor pengelolaan toko — produk, kategori, pesanan, promo, voucher, dan pelanggan — dengan tampilan utilitarian yang tetap konsisten dengan sistem desain yang sama.",
    links: [{ label: "Lihat Admin", href: "/admin" }],
    bg: "bg-ice-white",
    text: "text-ink-black",
    buttonClass: "bg-ink-black text-pure-white",
  },
];

export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-ice-white text-ink-black">
      <Link
        href="/"
        className="fixed left-5 top-5 z-40 label-tag flex items-center gap-1.5 bg-pure-white px-3 py-2 text-[11px] text-ink-black shadow-none"
      >
        ← MONO Studio
      </Link>

      <section className="flex min-h-[85vh] flex-col justify-center px-6 py-24 md:px-16">
        <p className="label-tag text-electric-blue">Case Study / Prototype</p>
        <h1 className="mt-5 max-w-4xl font-heading text-4xl leading-[1.05] md:text-6xl">
          Rancangan marketplace fashion yang berani dan mudah digunakan.
        </h1>
        <p className="mt-6 max-w-xl text-base text-muted md:text-lg">
          Prototype ini memperlihatkan pengalaman berbelanja, memilih ukuran, menyimpan produk,
          menggunakan promo, checkout, dan pengelolaan toko.
        </p>
      </section>

      {blocks.map((block) => (
        <section key={block.label} className={`${block.bg} ${block.text} px-6 py-20 md:px-16 md:py-28`}>
          <div className="mx-auto flex max-w-5xl flex-col gap-6">
            <p className="label-tag">{block.label}</p>
            <h2 className="font-heading text-3xl leading-tight md:text-5xl">{block.heading}</h2>
            <p className="max-w-2xl text-base opacity-90 md:text-lg">{block.description}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              {block.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${block.buttonClass} label-tag flex items-center gap-2 px-5 py-3 text-xs transition hover:opacity-90`}
                >
                  {link.label}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <footer className="flex flex-col items-center gap-3 px-6 py-16 text-center">
        <p className="font-heading text-xl">MONO Studio</p>
        <p className="text-sm text-muted">Prototype presentasi — dibangun dengan Next.js &amp; Tailwind CSS.</p>
      </footer>
    </div>
  );
}
