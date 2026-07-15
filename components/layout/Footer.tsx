import Link from "next/link";
import { AtSign, Mail, MessageCircle } from "lucide-react";
import { buildWhatsappLink } from "@/lib/whatsapp";

const categoryLinks = [
  { label: "Wanita", href: "/koleksi?category=wanita" },
  { label: "Pria", href: "/koleksi?category=pria" },
  { label: "Aksesori", href: "/koleksi?category=aksesori" },
  { label: "Sale", href: "/koleksi?tag=sale", coral: true },
];

const serviceLinks = [
  { label: "Cara Belanja", href: "#" },
  { label: "Panduan Ukuran", href: "#" },
  { label: "Pengiriman", href: "#" },
  { label: "Retur & Tukar", href: "#" },
];

const whatsappLink = buildWhatsappLink("Halo MONO Studio, saya mau tanya-tanya soal produk kalian 🙏");

export function Footer() {
  return (
    <footer className="bg-ink-black text-pure-white">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <span className="font-heading text-2xl font-bold leading-none">
              MONO<span className="font-medium text-cool-grey"> Studio</span>
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cool-grey">
              Marketplace fashion kontemporer untuk gaya sehari-hari yang berani. Koleksi wanita,
              pria, dan aksesori dengan potongan tegas dan warna yang gampang dipadukan.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center border border-white/20 text-pure-white/70 transition hover:border-electric-blue hover:text-electric-blue"
                aria-label="WhatsApp MONO Studio"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com/monostudio.id"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center border border-white/20 text-pure-white/70 transition hover:border-electric-blue hover:text-electric-blue"
                aria-label="Instagram MONO Studio"
              >
                <AtSign className="h-4 w-4" />
              </a>
              <a
                href="mailto:halo@monostudio.id"
                className="flex h-9 w-9 items-center justify-center border border-white/20 text-pure-white/70 transition hover:border-electric-blue hover:text-electric-blue"
                aria-label="Email MONO Studio"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="label-tag text-[11px] text-cool-grey">Kategori</p>
            <ul className="mt-4 space-y-2.5">
              {categoryLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`underline-hover text-sm transition-colors duration-150 ${
                      link.coral ? "text-coral-red" : "text-pure-white/85 hover:text-electric-blue"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="label-tag text-[11px] text-cool-grey">Layanan</p>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="underline-hover text-sm text-pure-white/85 transition-colors duration-150 hover:text-electric-blue"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="label-tag text-[11px] text-cool-grey">Hubungi Kami</p>
            <ul className="mt-4 space-y-3 text-sm text-pure-white/85">
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-cool-grey" />
                +62 812-3456-7890 (WhatsApp)
              </li>
              <li className="flex items-center gap-2">
                <AtSign className="h-4 w-4 shrink-0 text-cool-grey" />
                @monostudio.id
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-cool-grey" />
                halo@monostudio.id
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-cool-grey md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} MONO Studio</p>
          <p>Prototipe frontend untuk keperluan portofolio.</p>
        </div>
      </div>
    </footer>
  );
}
