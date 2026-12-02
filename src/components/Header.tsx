"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
  ChevronDown,
} from "lucide-react";
import { FormEvent, useState } from "react";
import { BRAND_NAME, BRAND_PHONE, navItems } from "@/data/site";
import { useStore } from "@/context/StoreContext";
import DemoLogo from "@/components/DemoLogo";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount, wishlistCount } = useStore();
  const [query, setQuery] = useState("");
  const [mobileSearch, setMobileSearch] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setMobileSearch(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-bh-border/70 bg-[#faf7f2]/88 shadow-[0_8px_30px_rgba(44,34,30,0.07)] backdrop-blur-xl">
      {/* Top bar - desktop */}
      <div className="hidden bg-brand-gradient text-sm text-white/90 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
          <div className="flex items-center gap-5">
            <Link href="/sell" className="hover:text-white">
              Sell on {BRAND_NAME}
            </Link>
            <Link href="/bulk" className="hover:text-white">
              Bulk Order Inquiries
            </Link>
            <Link href="/corporate" className="hover:text-white">
              Corporate Site
            </Link>
          </div>
          <a
            href={`tel:${BRAND_PHONE.replace(/-/g, "")}`}
            className="rounded-full bg-bh-orange px-4 py-1.5 font-semibold text-bh-ink shadow-sm shadow-[rgba(229,169,60,0.35)]"
          >
            Missed Call To Order: {BRAND_PHONE}
          </a>
        </div>
      </div>

      {/* Main header */}
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-3 sm:px-4 sm:py-3.5">
        <button
          type="button"
          className="rounded p-1.5 lg:hidden"
          aria-label="Menu"
          onClick={() => setMenuOpen(true)}
        >
          <Menu className="h-7 w-7 text-gray-800" />
        </button>

        <DemoLogo height={40} className="shrink-0 sm:hidden" />
        <DemoLogo height={46} className="hidden shrink-0 sm:inline-flex" />

        <form
          onSubmit={onSearch}
          className="relative mx-auto hidden max-w-2xl flex-1 md:block"
        >
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-bh-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-full border border-bh-border bg-[#fffcf8] py-3.5 pl-12 pr-4 text-base shadow-sm outline-none transition focus:border-bh-green focus:ring-2 focus:ring-bh-green/20"
          />
        </form>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            className="rounded-full p-2 md:hidden"
            aria-label="Open search"
            onClick={() => setMobileSearch(true)}
          >
            <Search className="h-6 w-6" />
          </button>

          <button
            type="button"
            className="hidden items-center gap-1 rounded-full px-2 py-1.5 text-base text-bh-muted sm:flex"
          >
            <span className="font-medium text-gray-800">En</span>
            <ChevronDown className="h-4 w-4" />
          </button>

          <Link
            href="/track-order"
            className="hidden text-base text-bh-muted hover:text-bh-green lg:inline"
          >
            Track Order
          </Link>

          <Link href="/wishlist" className="relative rounded-full p-2" aria-label="Wishlist">
            <Heart className="h-6 w-6" />
            {wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-bh-red px-1 text-xs font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link href="/login" className="hidden items-center gap-1.5 rounded-full p-2 text-base sm:flex">
            <User className="h-6 w-6" />
            <span className="hidden lg:inline">Login</span>
          </Link>

          <Link href="/cart" className="relative rounded-full p-2" aria-label="Cart">
            <ShoppingCart className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-bh-green px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Category nav */}
      <nav className="hidden bg-gradient-to-r from-[#2C221E] via-[#3D2A1F] to-[#4A3226] shadow-[inset_0_-1px_0_rgba(229,169,60,0.28)] lg:block">
        <div className="hide-scrollbar mx-auto flex max-w-7xl items-center gap-0.5 overflow-x-auto px-3 text-[13px] font-semibold uppercase tracking-[0.12em]">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`group relative shrink-0 px-3.5 py-3.5 transition-colors duration-200 ${
                  isActive ? "text-[#F0C25A]" : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#F0C25A] via-[#E5A93C] to-[#C85A32] shadow-[0_0_12px_rgba(229,169,60,0.55)] transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile search overlay */}
      {mobileSearch && (
        <div className="absolute inset-x-0 top-0 z-50 border-b border-bh-border bg-white p-3 md:hidden">
          <form onSubmit={onSearch} className="flex items-center gap-2">
            <button type="button" onClick={() => setMobileSearch(false)} aria-label="Close">
              <X className="h-5 w-5" />
            </button>
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-1 rounded-full border border-gray-300 px-4 py-3 text-base outline-none focus:border-bh-green"
            />
            <button type="submit" className="rounded-full bg-bh-green p-2.5 text-white">
              <Search className="h-5 w-5" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="absolute left-0 top-0 flex h-full w-[80%] max-w-xs flex-col bg-white shadow-xl animate-fade-in">
            <div className="flex items-center justify-between border-b border-bh-border p-4">
              <DemoLogo height={32} />
              <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-3.5 text-base font-medium text-gray-800 hover:bg-bh-soft"
                >
                  {item.label}
                </Link>
              ))}
              <hr className="my-2 border-bh-border" />
              <Link href="/track-order" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3.5 text-base">
                Track Order
              </Link>
              <Link href="/login" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3.5 text-base">
                Login
              </Link>
              <a
                href={`tel:${BRAND_PHONE.replace(/-/g, "")}`}
                className="mt-3 block rounded-lg bg-bh-orange px-3 py-3.5 text-center text-base font-semibold text-white"
              >
                Missed Call: {BRAND_PHONE}
              </a>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
