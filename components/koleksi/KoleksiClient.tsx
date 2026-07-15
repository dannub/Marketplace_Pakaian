"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { categories } from "@/data/categories";
import { products, getProductsByCategory, getProductsByGender, type Product } from "@/data/products";

type SortKey = "relevan" | "terlaris" | "rating" | "harga-rendah" | "harga-tinggi";
type TagFilter = "new" | "sale" | null;

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "relevan", label: "Paling relevan" },
  { value: "terlaris", label: "Paling laris" },
  { value: "rating", label: "Rating tertinggi" },
  { value: "harga-rendah", label: "Harga terendah" },
  { value: "harga-tinggi", label: "Harga tertinggi" },
];

const genderChips: { value: "wanita" | "pria"; label: string }[] = [
  { value: "wanita", label: "Wanita" },
  { value: "pria", label: "Pria" },
];

function sortProducts(items: Product[], sort: SortKey) {
  const sorted = [...items];
  switch (sort) {
    case "terlaris":
      return sorted.sort((a, b) => b.sold - a.sold);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "harga-rendah":
      return sorted.sort((a, b) => a.price - b.price);
    case "harga-tinggi":
      return sorted.sort((a, b) => b.price - a.price);
    default:
      return sorted;
  }
}

export function KoleksiClient({
  initialCategory,
  initialGender,
  initialTag,
  initialSort,
  initialQuery,
}: {
  initialCategory?: string;
  initialGender?: string;
  initialTag?: string;
  initialSort?: string;
  initialQuery?: string;
}) {
  const [category, setCategory] = useState<string | null>(initialCategory ?? null);
  const [gender, setGender] = useState<string | null>(initialGender ?? null);
  const [tag, setTag] = useState<TagFilter>((initialTag as TagFilter) ?? null);
  const [sort, setSort] = useState<SortKey>((initialSort as SortKey) ?? "relevan");
  const [query, setQuery] = useState(initialQuery ?? "");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    let list: Product[] = products;
    if (gender) list = getProductsByGender(gender as "wanita" | "pria" | "unisex");
    else if (category) list = getProductsByCategory(category);

    if (tag === "new") list = list.filter((product) => product.tags.includes("new"));
    if (tag === "sale") list = list.filter((product) => Boolean(product.discountLabel));

    if (query.trim()) {
      const needle = query.trim().toLowerCase();
      list = list.filter((product) => product.name.toLowerCase().includes(needle));
    }
    return sortProducts(list, sort);
  }, [category, gender, tag, query, sort]);

  function selectGender(value: "wanita" | "pria") {
    setGender((prev) => (prev === value ? null : value));
    setCategory(null);
  }

  function selectCategory(value: string) {
    setCategory((prev) => (prev === value ? null : value));
    setGender(null);
  }

  function toggleTag(value: "new" | "sale") {
    setTag((prev) => (prev === value ? null : value));
  }

  function resetFilters() {
    setCategory(null);
    setGender(null);
    setTag(null);
  }

  const isWanitaActive = gender === "wanita" || category === "wanita";
  const isPriaActive = gender === "pria" || category === "pria";
  const isAksesoriActive = category === "aksesori";
  const isAllActive = !isWanitaActive && !isPriaActive && !isAksesoriActive && !tag;

  const title = (() => {
    if (tag === "new") return "Produk Baru";
    if (tag === "sale") return "Sale";
    if (isWanitaActive) return "Wanita";
    if (isPriaActive) return "Pria";
    if (isAksesoriActive) return "Aksesori";
    return "Semua Koleksi";
  })();

  const description = (() => {
    if (tag === "new") return "Item terbaru yang baru saja mendarat di MONO Studio.";
    if (tag === "sale") return "Koleksi pilihan dengan potongan harga spesial, selagi stok tersedia.";
    const activeCategory = categories.find((item) => item.slug === (isAksesoriActive ? "aksesori" : category));
    return activeCategory?.description ?? "Jelajahi seluruh koleksi wanita, pria, dan aksesori MONO Studio.";
  })();

  const filterControls = (
    <>
      <div className="no-scrollbar flex flex-wrap items-center gap-2 overflow-x-auto">
        <button
          type="button"
          onClick={resetFilters}
          className={`label-tag shrink-0 border px-3.5 py-2 text-[11px] transition ${
            isAllActive
              ? "border-ink-black bg-ink-black text-pure-white"
              : "border-border text-ink-black/75 hover:border-ink-black"
          }`}
        >
          Semua
        </button>
        {genderChips.map((chip) => (
          <button
            key={chip.value}
            type="button"
            onClick={() => selectGender(chip.value)}
            className={`label-tag shrink-0 border px-3.5 py-2 text-[11px] transition ${
              (chip.value === "wanita" ? isWanitaActive : isPriaActive)
                ? "border-ink-black bg-ink-black text-pure-white"
                : "border-border text-ink-black/75 hover:border-ink-black"
            }`}
          >
            {chip.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => selectCategory("aksesori")}
          className={`label-tag shrink-0 border px-3.5 py-2 text-[11px] transition ${
            isAksesoriActive
              ? "border-ink-black bg-ink-black text-pure-white"
              : "border-border text-ink-black/75 hover:border-ink-black"
          }`}
        >
          Aksesori
        </button>
        <span className="mx-1 h-4 w-px shrink-0 bg-border" aria-hidden />
        <button
          type="button"
          onClick={() => toggleTag("new")}
          className={`label-tag shrink-0 border px-3.5 py-2 text-[11px] transition ${
            tag === "new"
              ? "border-ink-black bg-ink-black text-pure-white"
              : "border-border text-ink-black/75 hover:border-ink-black"
          }`}
        >
          Baru
        </button>
        <button
          type="button"
          onClick={() => toggleTag("sale")}
          className={`label-tag shrink-0 border px-3.5 py-2 text-[11px] transition ${
            tag === "sale"
              ? "border-coral-red bg-coral-red text-pure-white"
              : "border-border text-coral-red hover:border-coral-red"
          }`}
        >
          Sale
        </button>
      </div>
    </>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <div className="max-w-2xl">
        <p className="label-tag text-[11px] text-muted">MONO Studio Koleksi</p>
        <h1 className="font-heading mt-2 text-[32px] font-semibold uppercase leading-[1.05] tracking-tight md:text-[44px]">
          {title}
        </h1>
        <p className="mt-2 text-sm text-muted">{description}</p>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari produk..."
            className="w-full border border-border bg-pure-white py-2.5 pl-10 pr-4 text-sm outline-none placeholder:text-muted"
          />
        </div>

        {/* Desktop: inline filters + sort. Mobile: filter drawer trigger + sort. */}
        <div className="hidden items-center gap-4 md:flex">
          {filterControls}
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            className="border border-border bg-pure-white px-3.5 py-2.5 text-sm outline-none"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="label-tag flex items-center justify-center gap-2 border border-ink-black px-4 py-2.5 text-[11px] text-ink-black md:hidden"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filter &amp; Urutkan
        </button>
      </div>

      <p className="mt-6 text-sm text-muted">Menampilkan {filtered.length} produk</p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4">
          {filtered.map((product, index) => {
            const isFeatured = index === 0 && filtered.length > 4;
            const aspectClassName = isFeatured
              ? "aspect-[16/9]"
              : index % 2 === 0
                ? "aspect-[3/4]"
                : "aspect-[4/5]";
            return (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 4}
                aspectClassName={aspectClassName}
                className={isFeatured ? "col-span-2" : ""}
              />
            );
          })}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center gap-2 py-10 text-center">
          <p className="font-heading text-xl">Produk tidak ditemukan</p>
          <p className="text-sm text-muted">Coba ganti kata kunci atau filter pencarianmu.</p>
        </div>
      )}

      {/* Mobile filter bottom drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[90] md:hidden">
          <button
            type="button"
            aria-label="Tutup filter"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-ink-black/40"
          />
          <div className="animate-reveal fixed inset-x-0 bottom-0 flex max-h-[80vh] flex-col bg-pure-white">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <p className="label-tag text-xs">Filter &amp; Urutkan</p>
              <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Tutup">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <p className="label-tag text-[11px] text-muted">Kategori</p>
              <div className="mt-3">{filterControls}</div>

              <p className="label-tag mt-6 text-[11px] text-muted">Urutkan</p>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="mt-3 w-full border border-border bg-pure-white px-3.5 py-2.5 text-sm outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="border-t border-border p-5">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="w-full bg-ink-black py-3.5 text-sm font-semibold text-pure-white transition hover:bg-electric-blue"
              >
                Terapkan Filter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
