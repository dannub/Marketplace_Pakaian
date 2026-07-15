import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, MessageCircle } from "lucide-react";
import { orders, getOrderItemsDetailed } from "@/data/orders";
import { productImage } from "@/data/products";
import { formatIDR } from "@/lib/currency";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { buildWhatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Riwayat Pesanan",
  description: "Lihat status dan riwayat pesananmu di MONO Studio.",
};

export default function OrdersPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="font-heading text-[32px] md:text-[38px]">Riwayat Pesanan</h1>
      <p className="mt-1 text-sm text-muted">{orders.length} pesanan tercatat pada akunmu</p>

      <div className="mt-8 space-y-4">
        {orders.map((order) => {
          const items = getOrderItemsDetailed(order);
          return (
            <details key={order.id} className="group border border-ink-black/20 bg-pure-white open:pb-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
                <div>
                  <p className="text-sm font-semibold">{order.orderNumber}</p>
                  <p className="mt-0.5 text-xs text-muted">{order.date}</p>
                </div>
                <div className="hidden text-sm text-muted sm:block">
                  {items.length} produk · {formatIDR(order.total)}
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={order.status} />
                  <ChevronDown className="h-4 w-4 text-muted transition group-open:rotate-180" />
                </div>
              </summary>

              <div className="border-t border-ink-black/20 px-5 pt-4">
                <div className="space-y-3">
                  {items.map(({ product, quantity, size, color }, index) =>
                    product ? (
                      <div key={product.slug + index} className="flex items-center gap-3">
                        <Link href={`/product/${product.slug}`} className="relative h-14 w-14 shrink-0 overflow-hidden bg-cool-grey/30">
                          <Image src={productImage(product, 0, 200)} alt={product.name} fill className="object-cover" sizes="56px" />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <Link href={`/product/${product.slug}`} className="truncate text-sm font-medium hover:text-electric-blue">
                            {product.name}
                          </Link>
                          <p className="text-xs text-muted">
                            Qty {quantity}
                            {size && ` · Ukuran ${size}`}
                            {color && ` · ${color}`}
                          </p>
                        </div>
                        <p className="shrink-0 text-sm font-medium">{formatIDR(product.price * quantity)}</p>
                      </div>
                    ) : null,
                  )}
                </div>

                <div className="mt-4 grid gap-3 border-t border-ink-black/20 pt-4 text-xs text-muted sm:grid-cols-2">
                  <p>
                    <span className="font-medium text-foreground/80">Alamat: </span>
                    {order.address}
                  </p>
                  <p>
                    <span className="font-medium text-foreground/80">Ekspedisi: </span>
                    {order.shippingMethod} · {order.paymentMethod}
                  </p>
                </div>

                <div className="mt-4 flex flex-col gap-2.5 border-t border-ink-black/20 pt-4 text-sm sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex justify-between gap-6 text-sm font-semibold sm:justify-start">
                    <span className="text-muted font-normal">Total Bayar</span>
                    <span>{formatIDR(order.total)}</span>
                  </div>
                  <div className="flex gap-2.5">
                    <Link
                      href="/koleksi"
                      className="border border-ink-black px-4 py-2 text-xs font-semibold text-ink-black transition hover:bg-ink-black hover:text-pure-white"
                    >
                      Beli Lagi
                    </Link>
                    <a
                      href={buildWhatsappLink(`Halo MONO Studio, saya mau tanya soal pesanan ${order.orderNumber}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 border border-ink-black/20 px-4 py-2 text-xs font-medium text-foreground/75 transition hover:border-electric-blue"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Bantuan
                    </a>
                  </div>
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
