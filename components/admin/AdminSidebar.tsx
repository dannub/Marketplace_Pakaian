"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ClipboardList,
  LayoutDashboard,
  Percent,
  ShoppingBag,
  Tags,
  Ticket,
  Users,
} from "lucide-react";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/produk", label: "Produk", icon: ShoppingBag },
  { href: "/admin/categories", label: "Kategori", icon: Tags },
  { href: "/admin/orders", label: "Pesanan", icon: ClipboardList },
  { href: "/admin/promo", label: "Promo", icon: Percent },
  { href: "/admin/vouchers", label: "Voucher", icon: Ticket },
  { href: "/admin/customers", label: "Pelanggan", icon: Users },
];

export function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-ink-black text-pure-white/80">
      <div className="flex items-center gap-2 px-6 py-6">
        <span className="font-heading text-xl text-pure-white">MONO</span>
        <span className="font-heading text-xl text-pure-white/60">Studio</span>
        <span className="label-tag ml-auto border border-white/20 px-2 py-0.5 text-[10px] text-white/60">
          Admin
        </span>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {links.map((link) => {
          const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 px-3.5 py-2.5 text-sm transition ${
                active
                  ? "bg-electric-blue text-pure-white"
                  : "text-white/65 hover:bg-white/5 hover:text-white"
              }`}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 px-6 py-5">
        <Link href="/" className="text-xs text-white/50 transition hover:text-white/80">
          ← Kembali ke situs utama
        </Link>
      </div>
    </div>
  );
}
