import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { PromoList } from "@/components/admin/PromoList";

export const metadata: Metadata = { title: "Promo" };

export default function AdminPromoPage() {
  return (
    <div>
      <AdminPageHeader title="Promo" description="Kelola banner promo dan produk yang sedang didiskon." />
      <div className="mt-6">
        <PromoList />
      </div>
    </div>
  );
}
