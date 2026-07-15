"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/components/shared/Toast";
import type { Voucher } from "@/data/vouchers";
import { formatIDR } from "@/lib/currency";

function voucherValueLabel(voucher: Voucher) {
  if (voucher.type === "percentage") return `${voucher.value}%`;
  if (voucher.type === "shipping") return "Gratis Ongkir";
  return formatIDR(voucher.value);
}

export function VouchersTable({ initialVouchers }: { initialVouchers: Voucher[] }) {
  const { showToast } = useToast();
  const [vouchers, setVouchers] = useState(initialVouchers);

  function handleDelete(code: string) {
    setVouchers((prev) => prev.filter((voucher) => voucher.code !== code));
    showToast(`Voucher "${code}" dihapus (simulasi)`);
  }

  return (
    <div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => showToast("Form tambah voucher hanya simulasi pada prototipe ini")}
          className="flex items-center gap-1.5 bg-electric-blue px-4 py-2.5 text-sm font-semibold text-pure-white transition hover:bg-ink-black"
        >
          <Plus className="h-4 w-4" />
          Tambah Voucher
        </button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {vouchers.map((voucher) => (
          <div key={voucher.code} className="border border-dashed border-cool-grey bg-pure-white p-5">
            <div className="flex items-start justify-between">
              <div>
                <span className="label-tag bg-electric-blue/10 px-2.5 py-1 text-xs text-electric-blue">
                  {voucher.code}
                </span>
                <p className="mt-2.5 text-sm font-medium">{voucher.title}</p>
                <p className="mt-1 text-xs text-muted">{voucher.description}</p>
              </div>
              <p className="font-heading text-xl">{voucherValueLabel(voucher)}</p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-cool-grey pt-3">
              <p className="text-xs text-muted">Min. belanja {formatIDR(voucher.minSpend)}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => showToast(`Form edit voucher "${voucher.code}" hanya simulasi`)}
                  className="flex h-8 w-8 items-center justify-center border border-cool-grey text-foreground/70 transition hover:border-electric-blue hover:text-electric-blue"
                  aria-label={`Edit ${voucher.code}`}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(voucher.code)}
                  className="flex h-8 w-8 items-center justify-center border border-cool-grey text-foreground/70 transition hover:border-coral-red hover:text-coral-red"
                  aria-label={`Hapus ${voucher.code}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
