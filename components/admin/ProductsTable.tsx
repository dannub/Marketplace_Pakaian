"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Pencil, Plus, Search, Star, Trash2 } from "lucide-react";
import { useToast } from "@/components/shared/Toast";
import { categories } from "@/data/categories";
import { productImage, type Product } from "@/data/products";
import { formatIDR, formatNumber } from "@/lib/currency";

export function ProductsTable({ initialProducts }: { initialProducts: Product[] }) {
  const { showToast } = useToast();
  const [items, setItems] = useState(initialProducts);
  const [statusMap, setStatusMap] = useState<Record<string, boolean>>(
    () => Object.fromEntries(initialProducts.map((product) => [product.id, true])),
  );
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    return items.filter((product) => {
      const matchQuery = product.name.toLowerCase().includes(query.toLowerCase());
      const matchCategory = category === "all" || product.categorySlug === category;
      return matchQuery && matchCategory;
    });
  }, [items, query, category]);

  function handleDelete(id: string, name: string) {
    setItems((prev) => prev.filter((product) => product.id !== id));
    showToast(`"${name}" dihapus dari daftar produk (simulasi)`);
  }

  function toggleStatus(id: string) {
    setStatusMap((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <div className="relative sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari produk..."
              className="w-full border border-cool-grey bg-pure-white py-2.5 pl-9 pr-4 text-sm outline-none placeholder:text-muted sm:w-64"
            />
          </div>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="border border-cool-grey bg-pure-white px-4 py-2.5 text-sm outline-none"
          >
            <option value="all">Semua kategori</option>
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={() => showToast("Form tambah produk baru hanya simulasi pada prototipe ini")}
          className="flex items-center justify-center gap-1.5 bg-electric-blue px-4 py-2.5 text-sm font-semibold text-pure-white transition hover:bg-ink-black"
        >
          <Plus className="h-4 w-4" />
          Tambah Produk
        </button>
      </div>

      <div className="mt-5 border border-cool-grey bg-pure-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-cool-grey text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-medium">Produk</th>
                <th className="px-5 py-3 font-medium">Kategori</th>
                <th className="px-5 py-3 font-medium">Harga</th>
                <th className="px-5 py-3 font-medium">Rating</th>
                <th className="px-5 py-3 font-medium">Terjual</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => {
                const category = categories.find((item) => item.slug === product.categorySlug);
                const isActive = statusMap[product.id];
                return (
                  <tr key={product.id} className="border-b border-cool-grey last:border-b-0">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden bg-ice-white">
                          <Image src={productImage(product, 0, 150)} alt={product.name} fill className="object-cover" sizes="44px" />
                        </div>
                        <span className="font-medium">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-muted">{category?.name}</td>
                    <td className="px-5 py-3.5">{formatIDR(product.price)}</td>
                    <td className="px-5 py-3.5">
                      <span className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-current text-electric-blue" />
                        {product.rating.toFixed(1)}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-muted">{formatNumber(product.sold)}</td>
                    <td className="px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => toggleStatus(product.id)}
                        className={`px-3 py-1 text-xs font-medium transition ${
                          isActive ? "bg-electric-blue/10 text-electric-blue" : "bg-ice-white text-muted"
                        }`}
                      >
                        {isActive ? "Aktif" : "Nonaktif"}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => showToast(`Form edit "${product.name}" hanya simulasi pada prototipe ini`)}
                          className="flex h-8 w-8 items-center justify-center border border-cool-grey text-foreground/70 transition hover:border-electric-blue hover:text-electric-blue"
                          aria-label={`Edit ${product.name}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(product.id, product.name)}
                          className="flex h-8 w-8 items-center justify-center border border-cool-grey text-foreground/70 transition hover:border-coral-red hover:text-coral-red"
                          aria-label={`Hapus ${product.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-sm text-muted">
                    Tidak ada produk yang cocok dengan filter.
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
