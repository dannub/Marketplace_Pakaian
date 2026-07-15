import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { OrdersTable } from "@/components/admin/OrdersTable";
import { orders } from "@/data/orders";

export const metadata: Metadata = { title: "Pesanan" };

export default function AdminOrdersPage() {
  return (
    <div>
      <AdminPageHeader title="Pesanan" description={`${orders.length} pesanan pada 30 hari terakhir`} />
      <div className="mt-6">
        <OrdersTable initialOrders={orders} />
      </div>
    </div>
  );
}
