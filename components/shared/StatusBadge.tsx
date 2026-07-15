import type { OrderStatus } from "@/data/orders";
import { statusStyles } from "@/lib/status";

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${statusStyles[status]}`}>
      {status}
    </span>
  );
}
