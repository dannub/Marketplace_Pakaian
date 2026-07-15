export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  totalOrders: number;
  totalSpend: number;
  joinedAt: string;
  status: "Aktif" | "Tidak Aktif";
};

export const customers: Customer[] = [
  { id: "c-01", name: "Amelia Putri", email: "amelia.putri@mail.com", phone: "0812-3456-7801", city: "Jakarta Selatan", totalOrders: 24, totalSpend: 1820000, joinedAt: "Jan 2025", status: "Aktif" },
  { id: "c-02", name: "Bagas Wirawan", email: "bagas.w@mail.com", phone: "0812-3456-7802", city: "Bandung", totalOrders: 18, totalSpend: 1340000, joinedAt: "Mar 2025", status: "Aktif" },
  { id: "c-03", name: "Citra Ayu Lestari", email: "citra.ayu@mail.com", phone: "0812-3456-7803", city: "Yogyakarta", totalOrders: 9, totalSpend: 620000, joinedAt: "Mei 2025", status: "Aktif" },
  { id: "c-04", name: "Dimas Aditya", email: "dimas.aditya@mail.com", phone: "0812-3456-7804", city: "Surabaya", totalOrders: 31, totalSpend: 2450000, joinedAt: "Nov 2024", status: "Aktif" },
  { id: "c-05", name: "Eka Rahmawati", email: "eka.rahma@mail.com", phone: "0812-3456-7805", city: "Malang", totalOrders: 5, totalSpend: 210000, joinedAt: "Jun 2025", status: "Tidak Aktif" },
  { id: "c-06", name: "Farrel Nugraha", email: "farrel.n@mail.com", phone: "0812-3456-7806", city: "Tangerang", totalOrders: 12, totalSpend: 890000, joinedAt: "Feb 2025", status: "Aktif" },
  { id: "c-07", name: "Gita Puspitasari", email: "gita.puspita@mail.com", phone: "0812-3456-7807", city: "Depok", totalOrders: 7, totalSpend: 430000, joinedAt: "Apr 2025", status: "Aktif" },
  { id: "c-08", name: "Hendra Saputra", email: "hendra.s@mail.com", phone: "0812-3456-7808", city: "Semarang", totalOrders: 3, totalSpend: 150000, joinedAt: "Jul 2025", status: "Tidak Aktif" },
];
