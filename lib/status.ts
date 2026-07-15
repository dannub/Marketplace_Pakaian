import type { OrderStatus } from "@/data/orders";

export const statusStyles: Record<OrderStatus, string> = {
  "Menunggu Pembayaran": "bg-cool-grey/40 text-ink-black border-cool-grey",
  Diproses: "bg-soft-lavender text-ink-black border-soft-lavender",
  Dikirim: "bg-electric-blue text-pure-white border-electric-blue",
  Selesai: "bg-pure-white text-electric-blue border-electric-blue",
  Dibatalkan: "bg-coral-red/10 text-coral-red border-coral-red/30",
};
