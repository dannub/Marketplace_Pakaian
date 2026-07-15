import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ProductsTable } from "@/components/admin/ProductsTable";
import { products } from "@/data/products";

export const metadata: Metadata = { title: "Produk" };

export default function AdminProdukPage() {
  return (
    <div>
      <AdminPageHeader title="Daftar Produk" description={`${products.length} produk terdaftar di seluruh koleksi`} />
      <div className="mt-6">
        <ProductsTable initialProducts={products} />
      </div>
    </div>
  );
}
