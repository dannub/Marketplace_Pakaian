export type Voucher = {
  code: string;
  title: string;
  description: string;
  type: "percentage" | "fixed" | "shipping";
  value: number;
  minSpend: number;
  maxDiscount?: number;
};

export const vouchers: Voucher[] = [
  {
    code: "MONO10",
    title: "Diskon 10% Belanja Pertama",
    description: "Berlaku untuk semua kategori, maksimal potongan Rp50.000.",
    type: "percentage",
    value: 10,
    minSpend: 150000,
    maxDiscount: 50000,
  },
  {
    code: "GRATISONGKIR",
    title: "Gratis Ongkos Kirim",
    description: "Ongkos kirim gratis untuk pesanan minimal Rp600.000.",
    type: "shipping",
    value: 0,
    minSpend: 600000,
  },
  {
    code: "HEMAT50K",
    title: "Potongan Rp50.000",
    description: "Potongan langsung untuk pesanan minimal Rp400.000.",
    type: "fixed",
    value: 50000,
    minSpend: 400000,
  },
  {
    code: "DROP03",
    title: "Diskon 15% Koleksi Drop 03",
    description: "Khusus produk baru koleksi Drop 03, maksimal potongan Rp75.000.",
    type: "percentage",
    value: 15,
    minSpend: 300000,
    maxDiscount: 75000,
  },
];

export function getVoucherByCode(code: string) {
  return vouchers.find((voucher) => voucher.code.toLowerCase() === code.toLowerCase());
}

export function calculateDiscount(voucher: Voucher, subtotal: number) {
  if (subtotal < voucher.minSpend) return 0;
  if (voucher.type === "fixed") return voucher.value;
  if (voucher.type === "shipping") return 0;
  const discount = Math.round((voucher.value / 100) * subtotal);
  return voucher.maxDiscount ? Math.min(discount, voucher.maxDiscount) : discount;
}
