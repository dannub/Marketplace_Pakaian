import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ClipboardList, Star, TrendingUp, Users, Wallet } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { orders } from "@/data/orders";
import { customers } from "@/data/customers";
import { products, productImage } from "@/data/products";
import { formatIDR, formatNumber } from "@/lib/currency";

export const metadata: Metadata = { title: "Dashboard" };

const weeklyRevenue = [
  { day: "Sen", value: 2_140_000 },
  { day: "Sel", value: 1_860_000 },
  { day: "Rab", value: 2_480_000 },
  { day: "Kam", value: 2_050_000 },
  { day: "Jum", value: 3_120_000 },
  { day: "Sab", value: 3_640_000 },
  { day: "Min", value: 2_970_000 },
];

export default function AdminDashboardPage() {
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const activeCustomers = customers.filter((customer) => customer.status === "Aktif").length;
  const totalSold = products.reduce((sum, product) => sum + product.sold, 0);
  const topProducts = [...products].sort((a, b) => b.sold - a.sold).slice(0, 5);
  const recentOrders = orders.slice(0, 5);
  const maxRevenue = Math.max(...weeklyRevenue.map((item) => item.value));

  const stats = [
    { label: "Total Pesanan", value: formatNumber(orders.length * 187), icon: ClipboardList, change: "+12.4%" },
    { label: "Pendapatan (bulan ini)", value: formatIDR(totalRevenue * 42), icon: Wallet, change: "+8.1%" },
    { label: "Pelanggan Aktif", value: formatNumber(activeCustomers * 154), icon: Users, change: "+3.6%" },
    { label: "Produk Terjual", value: formatNumber(totalSold), icon: TrendingUp, change: "+15.2%" },
  ];

  return (
    <div>
      <AdminPageHeader
        title="Dashboard"
        description="Ringkasan performa toko MONO Studio hari ini."
      />

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="border border-cool-grey bg-pure-white p-5">
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center bg-electric-blue/10 text-electric-blue">
                <stat.icon className="h-4 w-4" />
              </span>
              <span className="flex items-center gap-0.5 text-xs font-medium text-electric-blue">
                <ArrowUpRight className="h-3.5 w-3.5" />
                {stat.change}
              </span>
            </div>
            <p className="mt-4 font-heading text-2xl">{stat.value}</p>
            <p className="mt-1 text-xs text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="border border-cool-grey bg-pure-white p-5">
          <p className="text-sm font-semibold">Pendapatan 7 Hari Terakhir</p>
          <div className="mt-6 flex h-48 items-end gap-3">
            {weeklyRevenue.map((item) => (
              <div key={item.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-40 w-full items-end">
                  <div
                    className="w-full bg-electric-blue"
                    style={{ height: `${(item.value / maxRevenue) * 100}%` }}
                    title={formatIDR(item.value)}
                  />
                </div>
                <span className="text-[11px] text-muted">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-cool-grey bg-pure-white p-5">
          <p className="text-sm font-semibold">Produk Terlaris</p>
          <div className="mt-4 space-y-3.5">
            {topProducts.map((product, index) => (
              <Link
                key={product.id}
                href={`/admin/produk`}
                className="flex items-center gap-3 transition hover:bg-ice-white"
              >
                <span className="w-4 text-xs font-medium text-muted">{index + 1}</span>
                <div className="relative h-10 w-10 shrink-0 overflow-hidden bg-ice-white">
                  <Image src={productImage(product, 0, 150)} alt={product.name} fill className="object-cover" sizes="40px" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{product.name}</p>
                  <p className="flex items-center gap-1 text-xs text-muted">
                    <Star className="h-3 w-3 fill-current text-electric-blue" />
                    {product.rating.toFixed(1)} · {formatNumber(product.sold)} terjual
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 border border-cool-grey bg-pure-white">
        <div className="flex items-center justify-between border-b border-cool-grey px-5 py-4">
          <p className="text-sm font-semibold">Pesanan Terbaru</p>
          <Link href="/admin/orders" className="text-xs font-medium text-electric-blue">
            Lihat semua
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-cool-grey text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-medium">No. Pesanan</th>
                <th className="px-5 py-3 font-medium">Tanggal</th>
                <th className="px-5 py-3 font-medium">Total</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-cool-grey last:border-b-0">
                  <td className="px-5 py-3.5 font-medium">{order.orderNumber}</td>
                  <td className="px-5 py-3.5 text-muted">{order.date}</td>
                  <td className="px-5 py-3.5">{formatIDR(order.total)}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={order.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
