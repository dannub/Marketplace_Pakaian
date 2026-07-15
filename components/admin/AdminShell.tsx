"use client";

import { useState, type ReactNode } from "react";
import { Bell, Menu, Search, X } from "lucide-react";
import { AdminSidebar } from "./AdminSidebar";

export function AdminShell({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ice-white md:grid md:grid-cols-[260px_1fr]">
      <aside className="hidden md:block">
        <div className="sticky top-0 h-screen">
          <AdminSidebar />
        </div>
      </aside>

      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-64">
            <div className="relative h-full">
              <button
                type="button"
                aria-label="Tutup menu"
                onClick={() => setIsOpen(false)}
                className="absolute right-3 top-5 flex h-8 w-8 items-center justify-center border border-white/20 bg-white/10 text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <AdminSidebar onNavigate={() => setIsOpen(false)} />
            </div>
          </div>
        </div>
      )}

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-cool-grey bg-ice-white px-4 py-4 md:px-8">
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="flex h-9 w-9 items-center justify-center border border-cool-grey md:hidden"
            aria-label="Buka menu admin"
          >
            <Menu className="h-4 w-4" />
          </button>
          <div className="relative hidden max-w-xs flex-1 sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              placeholder="Cari sesuatu..."
              className="w-full border border-cool-grey bg-pure-white py-2 pl-9 pr-4 text-sm outline-none placeholder:text-muted"
            />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center border border-cool-grey bg-pure-white text-foreground/70"
              aria-label="Notifikasi"
            >
              <Bell className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center bg-electric-blue text-xs font-semibold text-pure-white">
                MS
              </div>
              <div className="hidden text-left sm:block">
                <p className="text-sm font-medium leading-none">Admin MONO Studio</p>
                <p className="text-xs leading-none text-muted">Super Admin</p>
              </div>
            </div>
          </div>
        </header>
        <main className="px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
