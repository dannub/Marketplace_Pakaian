import type { Metadata } from "next";
import { PaymentClient } from "@/components/checkout/PaymentClient";

export const metadata: Metadata = {
  title: "Status Pembayaran",
  description: "Pantau status pembayaran pesananmu di MONO Studio.",
};

type PaymentPageProps = {
  searchParams: Promise<{ order?: string; total?: string; method?: string }>;
};

export default async function PaymentPage({ searchParams }: PaymentPageProps) {
  const params = await searchParams;

  return (
    <PaymentClient
      orderNumber={params.order ?? "MS-000000"}
      total={Number(params.total ?? 0)}
      method={params.method ?? "QRIS"}
    />
  );
}
