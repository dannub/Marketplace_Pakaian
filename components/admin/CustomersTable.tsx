"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Customer } from "@/data/customers";
import { formatIDR, formatNumber } from "@/lib/currency";

export function CustomersTable({ initialCustomers }: { initialCustomers: Customer[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      initialCustomers.filter((customer) =>
        [customer.name, customer.email, customer.city].some((field) =>
          field.toLowerCase().includes(query.toLowerCase()),
        ),
      ),
    [initialCustomers, query],
  );

  return (
    <div>
      <div className="relative max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari pelanggan..."
          className="w-full border border-cool-grey bg-pure-white py-2.5 pl-9 pr-4 text-sm outline-none placeholder:text-muted"
        />
      </div>

      <div className="mt-5 border border-cool-grey bg-pure-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-cool-grey text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-medium">Nama</th>
                <th className="px-5 py-3 font-medium">Kota</th>
                <th className="px-5 py-3 font-medium">Total Pesanan</th>
                <th className="px-5 py-3 font-medium">Total Belanja</th>
                <th className="px-5 py-3 font-medium">Bergabung</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((customer) => (
                <tr key={customer.id} className="border-b border-cool-grey last:border-b-0">
                  <td className="px-5 py-3.5">
                    <p className="font-medium">{customer.name}</p>
                    <p className="text-xs text-muted">{customer.email}</p>
                  </td>
                  <td className="px-5 py-3.5 text-muted">{customer.city}</td>
                  <td className="px-5 py-3.5">{formatNumber(customer.totalOrders)}</td>
                  <td className="px-5 py-3.5">{formatIDR(customer.totalSpend)}</td>
                  <td className="px-5 py-3.5 text-muted">{customer.joinedAt}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`px-3 py-1 text-xs font-medium ${
                        customer.status === "Aktif"
                          ? "bg-electric-blue/10 text-electric-blue"
                          : "bg-ice-white text-muted"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-sm text-muted">
                    Pelanggan tidak ditemukan.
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
