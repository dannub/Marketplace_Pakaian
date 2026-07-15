import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CategoriesGrid } from "@/components/admin/CategoriesGrid";
import { categories } from "@/data/categories";

export const metadata: Metadata = { title: "Kategori" };

export default function AdminCategoriesPage() {
  return (
    <div>
      <AdminPageHeader title="Kategori Produk" description={`${categories.length} kategori aktif saat ini`} />
      <div className="mt-6">
        <CategoriesGrid />
      </div>
    </div>
  );
}
