import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PromoBar } from "@/components/layout/PromoBar";
import { ChatWidget } from "@/components/shared/ChatWidget";
import { CompareBar } from "@/components/shared/CompareBar";

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PromoBar />
      <Suspense fallback={<div className="h-[73px] border-b border-border bg-pure-white" />}>
        <Navbar />
      </Suspense>
      <main className="flex-1">{children}</main>
      <Footer />
      <ChatWidget />
      <CompareBar />
    </div>
  );
}
