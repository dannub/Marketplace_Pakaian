import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight,
  ClipboardList,
  Heart,
  LogOut,
  MapPin,
  MessageCircle,
  Settings,
  Ticket,
} from "lucide-react";
import { orders } from "@/data/orders";
import { addresses } from "@/data/addresses";
import { vouchers } from "@/data/vouchers";
import { formatIDR } from "@/lib/currency";
import { buildWhatsappLink } from "@/lib/whatsapp";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { AccountWishlistPreview } from "@/components/account/AccountWishlistPreview";
import { AccountRecentlyViewedPreview } from "@/components/account/AccountRecentlyViewedPreview";

export const metadata: Metadata = {
  title: "Akun Saya",
  description: "Kelola profil, alamat, dan voucher milikmu di MONO Studio.",
};

const menuItems = [
  { href: "/orders", label: "Riwayat Pesanan", description: "Lihat semua transaksimu", icon: ClipboardList },
  { href: "/koleksi", label: "Koleksi Favorit", description: "Simpan produk kesukaanmu", icon: Heart },
];

export default function AccountPage() {
  const totalOrders = orders.length;
  const defaultAddress = addresses.find((address) => address.isDefault) ?? addresses[0];
  const memberTier = totalOrders > 3 ? "Member Gold" : "Member Baru";
  const recentOrders = orders.slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="font-heading text-[32px] md:text-[38px]">Akun Saya</h1>

      <div className="mt-8 grid gap-8 md:grid-cols-[280px_1fr]">
        <div className="border border-ink-black bg-pure-white p-6 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center bg-electric-blue font-heading text-2xl text-pure-white">
            AP
          </div>
          <h2 className="mt-4 font-heading text-xl">Amelia Putri</h2>
          <p className="mt-1 text-xs font-medium text-electric-blue">{memberTier}</p>
          <p className="mt-2 text-xs text-muted">amelia.putri@mail.com</p>
          <p className="text-xs text-muted">0812-3456-7801</p>
          <button
            type="button"
            className="mt-5 flex w-full items-center justify-center gap-1.5 border border-ink-black/20 px-4 py-2.5 text-xs font-medium text-foreground/80 transition hover:border-electric-blue"
          >
            <Settings className="h-3.5 w-3.5" />
            Ubah Profil
          </button>
          <button
            type="button"
            className="mt-2 flex w-full items-center justify-center gap-1.5 border border-transparent px-4 py-2.5 text-xs font-medium text-coral-red transition hover:border-coral-red/30 hover:bg-coral-red/5"
          >
            <LogOut className="h-3.5 w-3.5" />
            Keluar
          </button>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="border border-ink-black/20 bg-pure-white py-5">
              <p className="font-heading text-2xl">{totalOrders}</p>
              <p className="mt-1 text-xs text-muted">Total pesanan</p>
            </div>
            <div className="border border-ink-black/20 bg-pure-white py-5">
              <p className="font-heading text-2xl">{vouchers.length}</p>
              <p className="mt-1 text-xs text-muted">Voucher aktif</p>
            </div>
            <div className="border border-ink-black/20 bg-pure-white py-5">
              <p className="font-heading text-2xl">{addresses.length}</p>
              <p className="mt-1 text-xs text-muted">Alamat tersimpan</p>
            </div>
          </div>

          <div className="border border-ink-black/20 bg-pure-white">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-4 border-b border-ink-black/20 px-5 py-4 last:border-b-0 transition hover:bg-ice-white"
              >
                <item.icon className="h-5 w-5 text-electric-blue" />
                <span className="flex-1">
                  <span className="block text-sm font-medium">{item.label}</span>
                  <span className="block text-xs text-muted">{item.description}</span>
                </span>
                <ChevronRight className="h-4 w-4 text-muted" />
              </Link>
            ))}
          </div>

          <div className="border border-ink-black/20 bg-pure-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Pesanan Terbaru</p>
              <Link href="/orders" className="text-xs font-medium text-electric-blue">
                Lihat semua
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {recentOrders.map((order) => (
                <Link
                  key={order.id}
                  href="/orders"
                  className="flex items-center justify-between gap-3 border border-ink-black/10 px-4 py-3 transition hover:border-electric-blue/40"
                >
                  <div>
                    <p className="text-sm font-medium">{order.orderNumber}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {order.date} · {formatIDR(order.total)}
                    </p>
                  </div>
                  <StatusBadge status={order.status} />
                </Link>
              ))}
            </div>
          </div>

          <AccountWishlistPreview />

          <div className="border border-ink-black/20 bg-pure-white p-5">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 text-sm font-semibold">
                <MapPin className="h-4 w-4 text-electric-blue" />
                Alamat Utama
              </p>
              <span className="text-xs font-medium text-electric-blue">{defaultAddress.label}</span>
            </div>
            <p className="mt-3 text-sm text-foreground/80">{defaultAddress.recipient} · {defaultAddress.phone}</p>
            <p className="mt-1 text-sm text-muted">{defaultAddress.detail}</p>
          </div>

          <div className="border border-ink-black/20 bg-pure-white p-5">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Ticket className="h-4 w-4 text-electric-blue" />
              Voucher Aktif
            </p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {vouchers.map((voucher) => (
                <div key={voucher.code} className="flex items-center justify-between gap-3 bg-soft-lavender px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{voucher.title}</p>
                    <p className="mt-0.5 truncate text-xs text-muted">{voucher.description}</p>
                  </div>
                  <span className="label-tag shrink-0 border border-ink-black/20 bg-pure-white px-2 py-1 text-[10px]">
                    {voucher.code}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <AccountRecentlyViewedPreview />

          <a
            href={buildWhatsappLink("Halo MONO Studio, saya butuh bantuan seputar akun saya 🙏")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border border-ink-black/20 bg-pure-white px-6 py-3.5 text-sm font-medium text-foreground/80 transition hover:border-electric-blue hover:text-electric-blue"
          >
            <MessageCircle className="h-4 w-4" />
            Butuh bantuan? Hubungi kami via WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
