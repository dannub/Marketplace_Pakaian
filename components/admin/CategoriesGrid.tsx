"use client";

import Image from "next/image";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/components/shared/Toast";
import { categories, categoryImage } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";

export function CategoriesGrid() {
  const { showToast } = useToast();

  return (
    <div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => showToast("Form tambah kategori hanya simulasi pada prototipe ini")}
          className="flex items-center gap-1.5 bg-electric-blue px-4 py-2.5 text-sm font-semibold text-pure-white transition hover:bg-ink-black"
        >
          <Plus className="h-4 w-4" />
          Tambah Kategori
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const count = getProductsByCategory(category.slug).length;
          return (
            <div key={category.slug} className="flex items-center gap-4 border border-cool-grey bg-pure-white p-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-ice-white">
                <Image src={categoryImage(category.slug)} alt={category.name} fill className="object-cover" sizes="64px" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{category.name}</p>
                <p className="text-xs text-muted">{count} produk</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => showToast(`Form edit kategori "${category.name}" hanya simulasi`)}
                  className="flex h-8 w-8 items-center justify-center border border-cool-grey text-foreground/70 transition hover:border-electric-blue hover:text-electric-blue"
                  aria-label={`Edit ${category.name}`}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => showToast(`Kategori "${category.name}" tidak bisa dihapus (simulasi)`)}
                  className="flex h-8 w-8 items-center justify-center border border-cool-grey text-foreground/70 transition hover:border-coral-red hover:text-coral-red"
                  aria-label={`Hapus ${category.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
