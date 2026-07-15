"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Clock, Copy, MessageCircle, XCircle } from "lucide-react";
import { formatIDR } from "@/lib/currency";
import { buildWhatsappLink } from "@/lib/whatsapp";

type Status = "pending" | "success" | "failed";

export function PaymentClient({
  orderNumber,
  total,
  method,
}: {
  orderNumber: string;
  total: number;
  method: string;
}) {
  const [status, setStatus] = useState<Status>("pending");
  const [copied, setCopied] = useState(false);
  const referenceCode = `${method.replace(/\s+/g, "").toUpperCase()}-${orderNumber.replace("MS-", "")}`;

  function handleCopy() {
    navigator.clipboard?.writeText(referenceCode).catch(() => null);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-16 text-center md:px-6">
      {status === "pending" && (
        <>
          <div className="flex h-16 w-16 items-center justify-center border border-cool-grey bg-cool-grey/30">
            <Clock className="h-7 w-7 text-ink-black" />
          </div>
          <h1 className="mt-6 font-heading text-2xl">Menunggu Pembayaran</h1>
          <p className="mt-2 text-sm text-muted">
            Selesaikan pembayaran menggunakan {method} sebelum batas waktu berakhir.
          </p>
        </>
      )}
      {status === "success" && (
        <>
          <div className="flex h-16 w-16 items-center justify-center border border-electric-blue bg-electric-blue/10">
            <CheckCircle2 className="h-7 w-7 text-electric-blue" />
          </div>
          <h1 className="mt-6 font-heading text-2xl">Pembayaran Berhasil</h1>
          <p className="mt-2 text-sm text-muted">
            Terima kasih! Pesananmu sedang disiapkan oleh tim MONO Studio.
          </p>
        </>
      )}
      {status === "failed" && (
        <>
          <div className="flex h-16 w-16 items-center justify-center border border-coral-red bg-coral-red/10">
            <XCircle className="h-7 w-7 text-coral-red" />
          </div>
          <h1 className="mt-6 font-heading text-2xl">Pembayaran Gagal</h1>
          <p className="mt-2 text-sm text-muted">
            Terjadi masalah saat memproses pembayaranmu. Silakan coba lagi.
          </p>
        </>
      )}

      <div className="mt-8 w-full border border-ink-black bg-pure-white p-5 text-left">
        <div className="flex justify-between text-sm">
          <span className="text-muted">No. Pesanan</span>
          <span className="font-medium">{orderNumber}</span>
        </div>
        <div className="mt-2.5 flex justify-between text-sm">
          <span className="text-muted">Metode Pembayaran</span>
          <span className="font-medium">{method}</span>
        </div>
        <div className="mt-2.5 flex justify-between text-sm">
          <span className="text-muted">Total Pembayaran</span>
          <span className="font-semibold">{formatIDR(total)}</span>
        </div>

        {status === "pending" && (
          <div className="mt-4 flex items-center justify-between border border-ink-black/20 bg-ice-white px-3.5 py-3">
            <span className="font-mono text-sm">{referenceCode}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs font-medium text-electric-blue"
            >
              <Copy className="h-3.5 w-3.5" />
              {copied ? "Tersalin" : "Salin"}
            </button>
          </div>
        )}
      </div>

      {status === "pending" && (
        <div className="mt-8 flex w-full flex-col gap-3">
          <button
            type="button"
            onClick={() => setStatus("success")}
            className="bg-ink-black px-6 py-3.5 text-sm font-semibold text-pure-white transition hover:bg-electric-blue"
          >
            Saya Sudah Bayar
          </button>
          <button
            type="button"
            onClick={() => setStatus("failed")}
            className="text-xs text-muted underline-offset-2 hover:underline"
          >
            Simulasikan pembayaran gagal (demo)
          </button>
        </div>
      )}

      {status === "success" && (
        <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
          <Link
            href="/orders"
            className="flex-1 bg-ink-black px-6 py-3.5 text-sm font-semibold text-pure-white transition hover:bg-electric-blue"
          >
            Lihat Pesanan
          </Link>
          <Link
            href="/"
            className="flex-1 border border-ink-black/20 px-6 py-3.5 text-sm font-medium text-foreground/80 transition hover:border-electric-blue"
          >
            Kembali ke Beranda
          </Link>
        </div>
      )}

      {status === "failed" && (
        <div className="mt-8 flex w-full flex-col gap-3">
          <button
            type="button"
            onClick={() => setStatus("pending")}
            className="bg-ink-black px-6 py-3.5 text-sm font-semibold text-pure-white transition hover:bg-electric-blue"
          >
            Coba Bayar Lagi
          </button>
          <a
            href={buildWhatsappLink(`Halo MONO Studio, saya butuh bantuan untuk pesanan ${orderNumber}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border border-ink-black/20 px-6 py-3.5 text-sm font-medium text-foreground/80 transition hover:border-electric-blue"
          >
            <MessageCircle className="h-4 w-4" />
            Hubungi CS via WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
