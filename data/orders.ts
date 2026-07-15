import { getProductBySlug } from "./products";

export type OrderStatus = "Menunggu Pembayaran" | "Diproses" | "Dikirim" | "Selesai" | "Dibatalkan";

export type OrderItem = {
  productSlug: string;
  quantity: number;
  size?: string;
  color?: string;
};

export type Order = {
  id: string;
  orderNumber: string;
  date: string;
  status: OrderStatus;
  items: OrderItem[];
  address: string;
  shippingMethod: string;
  paymentMethod: string;
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
};

export const orders: Order[] = [
  {
    id: "o-1042",
    orderNumber: "MS-241042",
    date: "12 Juli 2026, 12.41",
    status: "Selesai",
    items: [
      { productSlug: "blazer-oversized-electric", quantity: 1, size: "M", color: "Electric Blue" },
      { productSlug: "kaos-basic-statement-white", quantity: 2, size: "L", color: "Ice White" },
    ],
    address: "Jl. Kemang Raya No. 21, Jakarta Selatan",
    shippingMethod: "Instant",
    paymentMethod: "QRIS",
    subtotal: 727000,
    shippingFee: 20000,
    discount: 50000,
    total: 697000,
  },
  {
    id: "o-1039",
    orderNumber: "MS-241039",
    date: "9 Juli 2026, 19.05",
    status: "Selesai",
    items: [
      { productSlug: "jaket-bomber-rust", quantity: 1, size: "L", color: "Rust" },
      { productSlug: "sneakers-classic-white-orange", quantity: 1, size: "42", color: "Ice White / Coral" },
    ],
    address: "Jl. Kemang Raya No. 21, Jakarta Selatan",
    shippingMethod: "Reguler",
    paymentMethod: "GoPay",
    subtotal: 808000,
    shippingFee: 15000,
    discount: 0,
    total: 823000,
  },
  {
    id: "o-1031",
    orderNumber: "MS-241031",
    date: "2 Juli 2026, 08.14",
    status: "Dikirim",
    items: [
      { productSlug: "dress-midi-coral-statement", quantity: 1, size: "S", color: "Coral Red" },
      { productSlug: "heels-floral-statement", quantity: 1, size: "39", color: "Electric Blue Floral" },
    ],
    address: "Jl. Kemang Raya No. 21, Jakarta Selatan",
    shippingMethod: "Instant",
    paymentMethod: "OVO",
    subtotal: 808000,
    shippingFee: 20000,
    discount: 0,
    total: 828000,
  },
  {
    id: "o-1024",
    orderNumber: "MS-241024",
    date: "28 Juni 2026, 17.52",
    status: "Diproses",
    items: [
      { productSlug: "hoodie-oversized-signal-orange", quantity: 1, size: "L", color: "Signal Orange" },
      { productSlug: "topi-cap-basic-white", quantity: 1, size: "One Size", color: "Ice White" },
    ],
    address: "Jl. Kemang Raya No. 21, Jakarta Selatan",
    shippingMethod: "Reguler",
    paymentMethod: "Transfer BCA",
    subtotal: 388000,
    shippingFee: 15000,
    discount: 0,
    total: 403000,
  },
  {
    id: "o-1018",
    orderNumber: "MS-241018",
    date: "20 Juni 2026, 13.30",
    status: "Dibatalkan",
    items: [{ productSlug: "wide-leg-trousers-stripe", quantity: 1, size: "M", color: "Ink Black / Ice White" }],
    address: "Jl. Kemang Raya No. 21, Jakarta Selatan",
    shippingMethod: "Instant",
    paymentMethod: "DANA",
    subtotal: 329000,
    shippingFee: 20000,
    discount: 0,
    total: 349000,
  },
];

export function getOrderItemsDetailed(order: Order) {
  return order.items.map((item) => {
    const product = getProductBySlug(item.productSlug);
    return { ...item, product };
  });
}

export function getOrderById(id: string) {
  return orders.find((order) => order.id === id || order.orderNumber === id);
}
