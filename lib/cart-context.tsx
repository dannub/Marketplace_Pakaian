"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProductBySlug } from "@/data/products";
import { getVoucherByCode, calculateDiscount, type Voucher } from "@/data/vouchers";

export type CartLine = {
  id: string;
  productSlug: string;
  quantity: number;
  size?: string;
  color?: string;
};

type AddInput = {
  productSlug: string;
  quantity?: number;
  size?: string;
  color?: string;
};

type CartContextValue = {
  lines: CartLine[];
  addLine: (input: AddInput) => void;
  removeLine: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  voucherCode: string | null;
  voucher: Voucher | null;
  voucherMessage: string | null;
  applyVoucher: (code: string) => void;
  removeVoucher: () => void;
  discount: number;
  isHydrated: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "mono-studio-cart";
const VOUCHER_KEY = "mono-studio-voucher";

function buildLineId(input: AddInput) {
  return [input.productSlug, input.size ?? "", input.color ?? ""].join("__");
}

function lineTotal(line: CartLine) {
  const product = getProductBySlug(line.productSlug);
  if (!product) return 0;
  return product.price * line.quantity;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [voucherCode, setVoucherCode] = useState<string | null>(null);
  const [voucherMessage, setVoucherMessage] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // Sinkronisasi satu kali dari localStorage saat komponen mount di browser.
    // Server selalu merender cart kosong supaya tidak ada hydration mismatch.
    try {
      const savedLines = window.localStorage.getItem(STORAGE_KEY);
      const savedVoucher = window.localStorage.getItem(VOUCHER_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sinkronisasi awal dari localStorage, bukan derived state
      if (savedLines) setLines(JSON.parse(savedLines));
      if (savedVoucher) setVoucherCode(savedVoucher);
    } catch {
      // localStorage tidak tersedia, lanjut dengan cart kosong
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    if (voucherCode) window.localStorage.setItem(VOUCHER_KEY, voucherCode);
    else window.localStorage.removeItem(VOUCHER_KEY);
  }, [voucherCode, isHydrated]);

  const addLine = useCallback((input: AddInput) => {
    const id = buildLineId(input);
    const quantity = input.quantity ?? 1;
    setLines((prev) => {
      const existing = prev.find((line) => line.id === id);
      if (existing) {
        return prev.map((line) =>
          line.id === id ? { ...line, quantity: line.quantity + quantity } : line,
        );
      }
      return [
        ...prev,
        {
          id,
          productSlug: input.productSlug,
          quantity,
          size: input.size,
          color: input.color,
        },
      ];
    });
  }, []);

  const removeLine = useCallback((id: string) => {
    setLines((prev) => prev.filter((line) => line.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setLines((prev) =>
      quantity <= 0
        ? prev.filter((line) => line.id !== id)
        : prev.map((line) => (line.id === id ? { ...line, quantity } : line)),
    );
  }, []);

  const clearCart = useCallback(() => {
    setLines([]);
    setVoucherCode(null);
  }, []);

  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + lineTotal(line), 0),
    [lines],
  );

  const itemCount = useMemo(
    () => lines.reduce((sum, line) => sum + line.quantity, 0),
    [lines],
  );

  const voucher = useMemo(
    () => (voucherCode ? getVoucherByCode(voucherCode) ?? null : null),
    [voucherCode],
  );

  const discount = useMemo(
    () => (voucher ? calculateDiscount(voucher, subtotal) : 0),
    [voucher, subtotal],
  );

  const applyVoucher = useCallback(
    (code: string) => {
      const found = getVoucherByCode(code);
      if (!found) {
        setVoucherMessage("Kode voucher tidak ditemukan.");
        setVoucherCode(null);
        return;
      }
      if (subtotal < found.minSpend) {
        setVoucherMessage(
          `Minimum belanja untuk voucher ini adalah Rp${found.minSpend.toLocaleString("id-ID")}.`,
        );
        setVoucherCode(null);
        return;
      }
      setVoucherCode(found.code);
      setVoucherMessage(`Voucher "${found.title}" berhasil dipakai.`);
    },
    [subtotal],
  );

  const removeVoucher = useCallback(() => {
    setVoucherCode(null);
    setVoucherMessage(null);
  }, []);

  const value: CartContextValue = {
    lines,
    addLine,
    removeLine,
    updateQuantity,
    clearCart,
    itemCount,
    subtotal,
    voucherCode,
    voucher,
    voucherMessage,
    applyVoucher,
    removeVoucher,
    discount,
    isHydrated,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart harus dipakai di dalam CartProvider");
  return context;
}

export { lineTotal };
