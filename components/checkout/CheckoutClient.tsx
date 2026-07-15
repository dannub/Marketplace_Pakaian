"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/components/shared/Toast";
import { getProductBySlug, productImage } from "@/data/products";
import { formatIDR } from "@/lib/currency";
import { addresses } from "@/data/addresses";
import { shippingOptions, paymentMethods } from "@/data/shipping";

export function CheckoutClient() {
  const router = useRouter();
  const { lines, subtotal, discount, voucher, clearCart, isHydrated } = useCart();
  const { showToast } = useToast();

  const [addressId, setAddressId] = useState(addresses[0].id);
  const [shippingId, setShippingId] = useState(shippingOptions[0].id);
  const [paymentId, setPaymentId] = useState(paymentMethods[0].id);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shipping = shippingOptions.find((option) => option.id === shippingId) ?? shippingOptions[0];
  const payment = paymentMethods.find((method) => method.id === paymentId) ?? paymentMethods[0];
  const total = Math.max(subtotal - discount, 0) + shipping.price;

  const detailedLines = useMemo(
    () =>
      lines.map((line) => {
        const product = getProductBySlug(line.productSlug);
        return { line, product, unitPrice: product?.price ?? 0 };
      }),
    [lines],
  );

  function handleSubmit() {
    setIsSubmitting(true);
    const orderNumber = `MS-${Math.floor(100000 + Math.random() * 899999)}`;
    setTimeout(() => {
      clearCart();
      showToast("Pesanan berhasil dibuat");
      router.push(`/payment?order=${orderNumber}&total=${total}&method=${payment.name}`);
    }, 700);
  }

  if (isHydrated && lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center md:px-6">
        <h1 className="font-heading text-2xl">Keranjangmu kosong</h1>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Tambahkan produk ke keranjang dulu sebelum lanjut checkout.
        </p>
        <Link
          href="/koleksi"
          className="mt-6 inline-flex items-center gap-2 bg-ink-black px-6 py-3 text-sm font-semibold text-pure-white transition hover:bg-electric-blue"
        >
          Jelajahi Koleksi
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-6 md:py-14">
      <h1 className="font-heading text-[32px] md:text-[38px]">Checkout</h1>
      <p className="mt-1 text-sm text-muted">Lengkapi detail pengiriman dan pembayaran pesananmu.</p>

      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_380px]">
        <div className="space-y-8">
          <section className="border border-ink-black bg-pure-white p-5">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <MapPin className="h-4 w-4 text-electric-blue" />
              Alamat Pengiriman
            </p>
            <div className="mt-4 space-y-3">
              {addresses.map((address) => (
                <label
                  key={address.id}
                  className={`flex cursor-pointer items-start gap-3 border px-4 py-3.5 transition ${
                    addressId === address.id
                      ? "border-electric-blue bg-electric-blue/5"
                      : "border-ink-black/20 hover:border-electric-blue/60"
                  }`}
                >
                  <input
                    type="radio"
                    name="address"
                    checked={addressId === address.id}
                    onChange={() => setAddressId(address.id)}
                    className="mt-1 h-4 w-4 accent-electric-blue"
                  />
                  <span>
                    <span className="flex items-center gap-2 text-sm font-medium">
                      {address.label}
                      {address.isDefault && (
                        <span className="border border-ink-black/20 px-2 py-0.5 text-[10px] uppercase text-muted">
                          Utama
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block text-xs text-muted">
                      {address.recipient} · {address.phone}
                    </span>
                    <span className="mt-1 block text-xs text-foreground/70">{address.detail}</span>
                  </span>
                </label>
              ))}
            </div>
            <button type="button" className="mt-3 text-xs font-medium text-electric-blue">
              + Tambah alamat baru
            </button>
          </section>

          <section className="border border-ink-black bg-pure-white p-5">
            <p className="text-sm font-semibold">Ekspedisi</p>
            <div className="mt-4 space-y-3">
              {shippingOptions.map((option) => (
                <label
                  key={option.id}
                  className={`flex cursor-pointer items-center justify-between border px-4 py-3.5 transition ${
                    shippingId === option.id
                      ? "border-electric-blue bg-electric-blue/5"
                      : "border-ink-black/20 hover:border-electric-blue/60"
                  }`}
                >
                  <span className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingId === option.id}
                      onChange={() => setShippingId(option.id)}
                      className="mt-1 h-4 w-4 accent-electric-blue"
                    />
                    <span>
                      <span className="block text-sm font-medium">{option.name}</span>
                      <span className="block text-xs text-muted">{option.description}</span>
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-medium">{formatIDR(option.price)}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="border border-ink-black bg-pure-white p-5">
            <p className="text-sm font-semibold">Metode Pembayaran</p>
            <div className="mt-4 space-y-3">
              {paymentMethods.map((method) => (
                <label
                  key={method.id}
                  className={`flex cursor-pointer items-start gap-3 border px-4 py-3.5 transition ${
                    paymentId === method.id
                      ? "border-electric-blue bg-electric-blue/5"
                      : "border-ink-black/20 hover:border-electric-blue/60"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentId === method.id}
                    onChange={() => setPaymentId(method.id)}
                    className="mt-1 h-4 w-4 accent-electric-blue"
                  />
                  <span>
                    <span className="flex items-center gap-2 text-sm font-medium">
                      {method.name}
                      <span className="border border-ink-black/20 px-2 py-0.5 text-[10px] uppercase text-muted">
                        {method.group}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs text-muted">{method.description}</span>
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <div className="md:sticky md:top-24 md:self-start">
          <div className="border border-ink-black bg-pure-white p-5">
            <p className="text-sm font-semibold">Ringkasan Pesanan</p>
            <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
              {detailedLines.map(({ line, product, unitPrice }) =>
                product ? (
                  <div key={line.id} className="flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-cool-grey/30">
                      <Image src={productImage(product, 0, 200)} alt={product.name} fill className="object-cover" sizes="48px" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium">{product.name}</p>
                      <p className="text-xs text-muted">Qty {line.quantity}</p>
                    </div>
                    <p className="shrink-0 text-xs font-semibold">{formatIDR(unitPrice * line.quantity)}</p>
                  </div>
                ) : null,
              )}
            </div>

            <div className="mt-4 space-y-2.5 border-t border-ink-black/20 pt-4 text-sm">
              <div className="flex justify-between text-foreground/80">
                <span>Subtotal</span>
                <span>{formatIDR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-foreground/80">
                <span>Ongkos kirim</span>
                <span>{formatIDR(shipping.price)}</span>
              </div>
              {voucher && discount > 0 && (
                <div className="flex justify-between text-coral-red">
                  <span>Voucher {voucher.code}</span>
                  <span>-{formatIDR(discount)}</span>
                </div>
              )}
            </div>
            <div className="mt-4 flex justify-between border-t border-ink-black/20 pt-4 text-base font-semibold">
              <span>Total Bayar</span>
              <span>{formatIDR(total)}</span>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="mt-5 flex w-full items-center justify-center gap-2 bg-ink-black px-6 py-3.5 text-sm font-semibold text-pure-white transition hover:bg-electric-blue disabled:opacity-60"
            >
              {isSubmitting ? "Memproses..." : "Buat Pesanan"}
              {!isSubmitting && <ArrowRight className="h-4 w-4" />}
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-electric-blue" />
              Simulasi checkout — tidak ada transaksi nyata yang terjadi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
