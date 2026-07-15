"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ShoppingBag, Ticket } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { CartLineItem } from "./CartLineItem";
import { formatIDR } from "@/lib/currency";
import { vouchers } from "@/data/vouchers";
import { shippingOptions } from "@/data/shipping";

export function CartClient() {
  const { lines, subtotal, voucher, voucherMessage, discount, applyVoucher, removeVoucher, isHydrated } = useCart();
  const [codeInput, setCodeInput] = useState("");

  const shippingFee = lines.length > 0 ? shippingOptions[0].price : 0;
  const total = Math.max(subtotal - discount, 0) + shippingFee;

  if (!isHydrated) {
    return <div className="mx-auto max-w-7xl px-4 py-16 md:px-6" />;
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center md:px-6">
        <div className="flex h-16 w-16 items-center justify-center border border-ink-black/20">
          <ShoppingBag className="h-7 w-7 text-ink-black" />
        </div>
        <h1 className="mt-6 font-heading text-2xl">Keranjangmu masih kosong</h1>
        <p className="mt-2 max-w-sm text-sm text-muted">
          Yuk mulai jelajahi koleksi terbaru dan tambahkan ke keranjang.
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
      <h1 className="font-heading text-[32px] md:text-[38px]">Keranjang</h1>
      <p className="mt-1 text-sm text-muted">{lines.length} jenis produk siap dipesan</p>

      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_360px]">
        <div>
          {lines.map((line) => (
            <CartLineItem key={line.id} line={line} />
          ))}
        </div>

        <div className="md:sticky md:top-24 md:self-start">
          <div className="border border-ink-black bg-pure-white p-5">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Ticket className="h-4 w-4 text-electric-blue" />
              Voucher
            </p>
            {voucher ? (
              <div className="mt-3 flex items-center justify-between border border-electric-blue bg-electric-blue/5 px-3.5 py-2.5">
                <div>
                  <p className="text-sm font-medium text-electric-blue">{voucher.code}</p>
                  <p className="text-xs text-electric-blue/80">{voucher.title}</p>
                </div>
                <button type="button" onClick={removeVoucher} className="text-xs font-medium text-coral-red">
                  Hapus
                </button>
              </div>
            ) : (
              <div className="mt-3 flex gap-2">
                <input
                  value={codeInput}
                  onChange={(event) => setCodeInput(event.target.value.toUpperCase())}
                  placeholder="Masukkan kode voucher"
                  className="flex-1 border border-ink-black/20 px-4 py-2 text-sm outline-none placeholder:text-muted"
                />
                <button
                  type="button"
                  onClick={() => applyVoucher(codeInput)}
                  className="shrink-0 bg-ink-black px-4 py-2 text-xs font-semibold text-pure-white transition hover:bg-electric-blue"
                >
                  Pakai
                </button>
              </div>
            )}
            {voucherMessage && !voucher && <p className="mt-2 text-xs text-coral-red">{voucherMessage}</p>}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {vouchers.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => applyVoucher(item.code)}
                  className="border border-dashed border-ink-black/30 px-2.5 py-1 text-[11px] text-muted transition hover:border-electric-blue hover:text-electric-blue"
                >
                  {item.code}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 border border-ink-black bg-pure-white p-5">
            <p className="text-sm font-semibold">Ringkasan Belanja</p>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-foreground/80">
                <span>Subtotal</span>
                <span>{formatIDR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-foreground/80">
                <span>Ongkos kirim (estimasi)</span>
                <span>{formatIDR(shippingFee)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-coral-red">
                  <span>Diskon voucher</span>
                  <span>-{formatIDR(discount)}</span>
                </div>
              )}
            </div>
            <div className="mt-4 flex justify-between border-t border-ink-black/20 pt-4 text-base font-semibold">
              <span>Total</span>
              <span>{formatIDR(total)}</span>
            </div>
            <Link
              href="/checkout"
              className="mt-5 flex items-center justify-center gap-2 bg-ink-black px-6 py-3.5 text-sm font-semibold text-pure-white transition hover:bg-electric-blue"
            >
              Lanjut ke Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
