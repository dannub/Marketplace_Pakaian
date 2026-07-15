import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import { WishlistProvider } from "@/lib/wishlist-context";
import { CompareProvider } from "@/lib/compare-context";
import { RecentlyViewedProvider } from "@/lib/recently-viewed-context";
import { ToastProvider } from "@/components/shared/Toast";
import "./globals.css";

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "MONO Studio — Bentuk baru untuk gaya sehari-hari",
    template: "%s · MONO Studio",
  },
  description:
    "MONO Studio adalah marketplace fashion kontemporer — koleksi pakaian wanita, pria, dan aksesori dengan potongan berani, warna tegas, dan detail yang mudah dipadukan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${grotesk.variable} ${inter.variable} antialiased`}>
      <body className="min-h-screen bg-background text-foreground">
        <ToastProvider>
          <WishlistProvider>
            <CompareProvider>
              <RecentlyViewedProvider>
                <CartProvider>{children}</CartProvider>
              </RecentlyViewedProvider>
            </CompareProvider>
          </WishlistProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
