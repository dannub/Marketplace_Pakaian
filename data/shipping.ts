export type ShippingOption = {
  id: string;
  name: string;
  description: string;
  price: number;
  eta: string;
};

export const shippingOptions: ShippingOption[] = [
  {
    id: "instant",
    name: "Instant",
    description: "Diantar kurir dalam 30-45 menit",
    price: 12000,
    eta: "30-45 menit",
  },
  {
    id: "reguler",
    name: "Reguler",
    description: "Diantar dalam 1-2 jam, lebih hemat",
    price: 8000,
    eta: "1-2 jam",
  },
  {
    id: "jadwal",
    name: "Jadwalkan Pengiriman",
    description: "Pilih sendiri jam antar sesuai kebutuhanmu",
    price: 8000,
    eta: "Sesuai jadwal pilihan",
  },
];

export type PaymentMethod = {
  id: string;
  name: string;
  group: "E-Wallet" | "Transfer Bank" | "Bayar di Tempat" | "QRIS";
  description: string;
};

export const paymentMethods: PaymentMethod[] = [
  { id: "qris", name: "QRIS", group: "QRIS", description: "Bayar pakai aplikasi e-wallet atau m-banking apa saja." },
  { id: "gopay", name: "GoPay", group: "E-Wallet", description: "Saldo GoPay langsung terpotong otomatis." },
  { id: "ovo", name: "OVO", group: "E-Wallet", description: "Bayar cepat pakai saldo OVO kamu." },
  { id: "dana", name: "DANA", group: "E-Wallet", description: "Pembayaran instan dengan saldo DANA." },
  { id: "bca", name: "Transfer BCA", group: "Transfer Bank", description: "Transfer virtual account BCA otomatis terverifikasi." },
  { id: "bni", name: "Transfer BNI", group: "Transfer Bank", description: "Transfer virtual account BNI otomatis terverifikasi." },
  { id: "cod", name: "Bayar di Tempat (COD)", group: "Bayar di Tempat", description: "Bayar tunai langsung ke kurir saat pesanan tiba." },
];
