import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CustomersTable } from "@/components/admin/CustomersTable";
import { customers } from "@/data/customers";

export const metadata: Metadata = { title: "Pelanggan" };

export default function AdminCustomersPage() {
  return (
    <div>
      <AdminPageHeader title="Pelanggan" description={`${customers.length} pelanggan terdaftar`} />
      <div className="mt-6">
        <CustomersTable initialCustomers={customers} />
      </div>
    </div>
  );
}
