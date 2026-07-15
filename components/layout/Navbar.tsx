"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, Sparkles, User, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { SearchOverlay } from "@/components/layout/SearchOverlay";

type NavLink = {
  href: string;
  label: string;
  match: (pathname: string, params: URLSearchParams) => boolean;
  coral?: boolean;
};

const navLinks: NavLink[] = [
  {
    href: "/koleksi?category=wanita",
    label: "Wanita",
    match: (pathname, params) => pathname === "/koleksi" && params.get("category") === "wanita",
  },
  {
    href: "/koleksi?category=pria",
    label: "Pria",
    match: (pathname, params) => pathname === "/koleksi" && params.get("category") === "pria",
  },
  {
    href: "/koleksi",
    label: "Koleksi",
    match: (pathname, params) =>
      pathname === "/koleksi" && !params.get("category") && !params.get("tag"),
  },
  {
    href: "/koleksi?tag=new",
    label: "Produk Baru",
    match: (pathname, params) => pathname === "/koleksi" && params.get("tag") === "new",
  },
  {
    href: "/koleksi?tag=sale",
    label: "Sale",
    match: (pathname, params) => pathname === "/koleksi" && params.get("tag") === "sale",
    coral: true,
  },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (!isShortcut) return;
      event.preventDefault();
      setIsSearchOpen(true);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled ? "border-border bg-pure-white" : "border-transparent bg-background"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link
          href="/"
          className="flex items-center leading-none font-heading font-bold tracking-tight"
          onClick={() => setIsOpen(false)}
        >
          <span className="text-2xl text-ink-black">MONO</span>
          <span className="text-2xl font-medium text-muted"> Studio</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => {
            const active = link.match(pathname, searchParams);
            return (
              <Link
                key={link.label}
                href={link.href}
                data-active={active ? "true" : undefined}
                className={`underline-hover label-tag relative text-[13px] transition-colors duration-150 ${
                  link.coral ? "text-coral-red" : active ? "text-electric-blue" : "text-ink-black"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden items-center sm:flex">
            <button
              type="button"
              aria-label="Cari produk (Ctrl+K)"
              onClick={() => setIsSearchOpen(true)}
              className="flex h-10 w-10 items-center justify-center text-ink-black/70 transition hover:text-electric-blue"
            >
              <Search className="h-[19px] w-[19px]" />
            </button>
          </div>
          <Link
            href="/studio"
            aria-label="Style Studio"
            className="hidden h-10 w-10 items-center justify-center text-ink-black/70 transition hover:text-electric-blue sm:flex"
          >
            <Sparkles className="h-[19px] w-[19px]" />
          </Link>
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative hidden h-10 w-10 items-center justify-center text-ink-black/70 transition hover:text-electric-blue sm:flex"
          >
            <Heart className="h-[19px] w-[19px]" />
            {wishlistCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-electric-blue px-1 text-[10px] font-semibold leading-none text-pure-white">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link
            href="/account"
            aria-label="Akun saya"
            className="hidden h-10 w-10 items-center justify-center text-ink-black/70 transition hover:text-electric-blue sm:flex"
          >
            <User className="h-[19px] w-[19px]" />
          </Link>
          <Link
            href="/cart"
            aria-label="Keranjang"
            className="relative flex h-10 w-10 items-center justify-center text-ink-black/70 transition hover:text-electric-blue"
          >
            <ShoppingBag className="h-[19px] w-[19px]" />
            {itemCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-electric-blue px-1 text-[10px] font-semibold leading-none text-pure-white">
                {itemCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
            className="flex h-10 w-10 items-center justify-center text-ink-black md:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-40 bg-ink-black/50 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <nav
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 right-0 z-40 flex w-full max-w-sm flex-col bg-pure-white transition-transform duration-300 ease-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <span className="font-heading text-xl font-bold text-ink-black">MONO Studio</span>
          <button
            type="button"
            aria-label="Tutup menu"
            className="flex h-10 w-10 items-center justify-center text-ink-black"
            onClick={() => setIsOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-1 flex-col justify-between overflow-y-auto px-4 py-8">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = link.match(pathname, searchParams);
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`label-tag block py-3 text-2xl ${
                      link.coral
                        ? "text-coral-red"
                        : active
                          ? "text-electric-blue"
                          : "text-ink-black"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-10 flex items-center gap-6 border-t border-border pt-6">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setIsSearchOpen(true);
              }}
              aria-label="Cari produk"
              className="flex items-center gap-2 text-sm text-ink-black"
            >
              <Search className="h-[18px] w-[18px]" /> Cari
            </button>
            <Link
              href="/studio"
              onClick={() => setIsOpen(false)}
              aria-label="Style Studio"
              className="flex items-center gap-2 text-sm text-ink-black"
            >
              <Sparkles className="h-[18px] w-[18px]" /> Studio
            </Link>
            <Link
              href="/wishlist"
              onClick={() => setIsOpen(false)}
              aria-label="Wishlist"
              className="flex items-center gap-2 text-sm text-ink-black"
            >
              <Heart className="h-[18px] w-[18px]" /> Wishlist
              {wishlistCount > 0 && (
                <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-electric-blue px-1 text-[10px] font-semibold leading-none text-pure-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              href="/account"
              onClick={() => setIsOpen(false)}
              aria-label="Akun saya"
              className="flex items-center gap-2 text-sm text-ink-black"
            >
              <User className="h-[18px] w-[18px]" /> Akun
            </Link>
            <Link
              href="/cart"
              onClick={() => setIsOpen(false)}
              aria-label="Keranjang"
              className="flex items-center gap-2 text-sm text-ink-black"
            >
              <ShoppingBag className="h-[18px] w-[18px]" /> Keranjang
              {itemCount > 0 && (
                <span className="flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-electric-blue px-1 text-[10px] font-semibold leading-none text-pure-white">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header>
  );
}
