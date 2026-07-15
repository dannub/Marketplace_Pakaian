"use client";

import Image from "next/image";
import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/components/shared/Toast";
import { banners } from "@/data/banners";
import { photo } from "@/data/images";
import { getProductsByTag } from "@/data/products";
import { formatIDR } from "@/lib/currency";

export function PromoList() {
  const { showToast } = useToast();
  const [activeMap, setActiveMap] = useState<Record<string, boolean>>(
    () => Object.fromEntries(banners.map((banner) => [banner.id, true])),
  );
  const promoProducts = getProductsByTag("sale");

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">Banner Promo</p>
          <button
            type="button"
            onClick={() => showToast("Form tambah banner hanya simulasi pada prototipe ini")}
            className="flex items-center gap-1.5 bg-electric-blue px-4 py-2.5 text-sm font-semibold text-pure-white transition hover:bg-ink-black"
          >
            <Plus className="h-4 w-4" />
            Tambah Banner
          </button>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {banners.map((banner) => (
            <div key={banner.id} className="border border-cool-grey bg-pure-white">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image src={photo(banner.image, 500)} alt={banner.title} fill className="object-cover" sizes="360px" />
              </div>
              <div className="p-4">
                <p className="text-sm font-medium leading-snug">{banner.title}</p>
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMap((prev) => ({ ...prev, [banner.id]: !prev[banner.id] }))
                    }
                    className={`px-3 py-1 text-xs font-medium transition ${
                      activeMap[banner.id] ? "bg-electric-blue/10 text-electric-blue" : "bg-ice-white text-muted"
                    }`}
                  >
                    {activeMap[banner.id] ? "Tayang" : "Disembunyikan"}
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => showToast(`Form edit banner "${banner.title}" hanya simulasi`)}
                      className="flex h-8 w-8 items-center justify-center border border-cool-grey text-foreground/70 transition hover:border-electric-blue hover:text-electric-blue"
                      aria-label="Edit banner"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast("Hapus banner hanya simulasi pada prototipe ini")}
                      className="flex h-8 w-8 items-center justify-center border border-cool-grey text-foreground/70 transition hover:border-coral-red hover:text-coral-red"
                      aria-label="Hapus banner"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold">Produk dengan Label Promo Hari Ini</p>
        <div className="mt-4 border border-cool-grey bg-pure-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-cool-grey text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-3 font-medium">Produk</th>
                <th className="px-5 py-3 font-medium">Harga Normal</th>
                <th className="px-5 py-3 font-medium">Harga Promo</th>
                <th className="px-5 py-3 font-medium">Label</th>
              </tr>
            </thead>
            <tbody>
              {promoProducts.map((product) => (
                <tr key={product.id} className="border-b border-cool-grey last:border-b-0">
                  <td className="px-5 py-3.5 font-medium">{product.name}</td>
                  <td className="px-5 py-3.5 text-muted line-through">
                    {product.originalPrice ? formatIDR(product.originalPrice) : "-"}
                  </td>
                  <td className="px-5 py-3.5">{formatIDR(product.price)}</td>
                  <td className="px-5 py-3.5">
                    <span className="bg-coral-red/10 px-2.5 py-1 text-xs font-medium text-coral-red">
                      {product.discountLabel}
                    </span>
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
