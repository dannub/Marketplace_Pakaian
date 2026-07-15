"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useToast } from "@/components/shared/Toast";
import { statusStyles } from "@/lib/status";
import type { Order, OrderStatus } from "@/data/orders";
import { getOrderItemsDetailed } from "@/data/orders";
import { formatIDR } from "@/lib/currency";

const statusOptions: OrderStatus[] = ["Menunggu Pembayaran", "Diproses", "Dikirim", "Selesai", "Dibatalkan"];

export function OrdersTable({ initialOrders }: { initialOrders: Order[] }) {
  const { showToast } = useToast();
  const [orders, setOrders] = useState(initialOrders);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");

  const filtered = useMemo(() => {
    return orders.filter((order) => {
      const matchQuery = order.orderNumber.toLowerCase().includes(query.toLowerCase());
      const matchStatus = statusFilter === "all" || order.status === statusFilter;
      return matchQuery && matchStatus;
    });
  }, [orders, query, statusFilter]);

  function updateStatus(id: string, status: OrderStatus) {
    setOrders((prev) => prev.map((order) => (order.id === id ? { ...order, status } : order)));
    showToast(`Status pesanan diperbarui menjadi "${status}"`);
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari no. pesanan..."
            className="w-full border border-cool-grey bg-pure-white py-2.5 pl-9 pr-4 text-sm outline-none placeholder:text-muted sm:w-64"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value as OrderStatus | "all")}
          className="border border-cool-grey bg-pure-white px-4 py-2.5 text-sm outline-none"
        >
          <option value="all">Semua status</option>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5 border border-cool-grey bg-pure-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-cool-grey text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-medium">No. Pesanan</th>
                <th className="px-5 py-3 font-medium">Tanggal</th>
                <th className="px-5 py-3 font-medium">Produk</th>
                <th className="px-5 py-3 font-medium">Total</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => {
                const items = getOrderItemsDetailed(order);
                return (
                  <tr key={order.id} className="border-b border-cool-grey last:border-b-0">
                    <td className="px-5 py-3.5 font-medium">{order.orderNumber}</td>
                    <td className="px-5 py-3.5 text-muted">{order.date}</td>
                    <td className="px-5 py-3.5 text-muted">
                      {items.map((item) => item.product?.name).filter(Boolean).join(", ")}
                    </td>
                    <td className="px-5 py-3.5">{formatIDR(order.total)}</td>
                    <td className="px-5 py-3.5">
                      <select
                        value={order.status}
                        onChange={(event) => updateStatus(order.id, event.target.value as OrderStatus)}
                        className={`border px-3 py-1.5 text-xs font-medium outline-none ${statusStyles[order.status]}`}
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-sm text-muted">
                    Tidak ada pesanan yang cocok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
