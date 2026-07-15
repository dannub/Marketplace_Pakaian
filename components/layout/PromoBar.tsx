import { Truck } from "lucide-react";

export function PromoBar() {
  return (
    <div className="flex items-center justify-center gap-2 bg-ink-black py-2 text-pure-white">
      <Truck className="h-3.5 w-3.5" />
      <p className="label-tag text-[11px]">Gratis pengiriman untuk pembelian minimal Rp600.000</p>
    </div>
  );
}
