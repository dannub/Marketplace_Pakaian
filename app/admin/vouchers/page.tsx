import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { VouchersTable } from "@/components/admin/VouchersTable";
import { vouchers } from "@/data/vouchers";

export const metadata: Metadata = { title: "Voucher" };

export default function AdminVouchersPage() {
  return (
    <div>
      <AdminPageHeader title="Voucher" description={`${vouchers.length} voucher sedang berjalan`} />
      <div className="mt-6">
        <VouchersTable initialVouchers={vouchers} />
      </div>
    </div>
  );
}
