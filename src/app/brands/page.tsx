import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, Search, Sparkles } from "lucide-react";
import { brands, hdMedia } from "@/data/site";

const featured = brands.slice(0, 4);

export default function BrandsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      {/* Hero */}
      <div className="relative mb-8 overflow-hidden rounded-3xl bg-brand-gradient p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full bg-bh-orange/30 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/4 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-bh-trust">
              <Sparkles className="h-4 w-4 text-bh-orange" />
              Trusted partners
            </p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Shop by Brands</h1>
            <p className="mt-2 max-w-xl text-base text-white/85">
              Explore {brands.length}+ genuine agri brands — seeds, crop protection, nutrition &
              equipment farmers trust.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { icon: Building2, label: `${brands.length} brands` },
                { icon: BadgeCheck, label: "Verified sellers" },
                { icon: Search, label: "Easy brand filter" },
              ].map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium backdrop-blur"
                >
                  <chip.icon className="h-3.5 w-3.5 text-bh-orange" />
                  {chip.label}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="/category/offers"
            className="inline-flex w-fit items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-bh-green shadow-lg transition hover:gap-3"
          >
            View today&apos;s offers
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Featured strip */}
      <div className="mb-8">
        <div className="mb-3 flex items-center justify-between px-1">
          <h2 className="text-xl font-bold text-bh-ink">Featured brands</h2>
          <span className="text-sm font-medium text-bh-muted">Top picks for farmers</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((b, i) => (
            <Link
              key={b.slug}
              href={`/brand/${b.slug}`}
              className="group relative overflow-hidden rounded-3xl border border-bh-border/80 bg-gradient-to-br from-[#fffcf8] to-bh-soft p-5 shadow-[0_10px_28px_rgba(44,34,30,0.06)] transition hover:-translate-y-0.5 hover:border-bh-green/40 hover:shadow-[0_16px_36px_rgba(200,90,50,0.14)]"
            >
              <span className="absolute right-3 top-3 rounded-full bg-bh-orange/20 px-2 py-0.5 text-[11px] font-bold text-bh-green-dark">
                #{i + 1}
              </span>
              <span className="relative mx-auto block h-20 w-full">
                <Image
                  src={hdMedia(b.image, 512)}
                  alt={b.name}
                  fill
                  quality={90}
                  className="object-contain transition group-hover:scale-105"
                  sizes="200px"
                />
              </span>
              <p className="mt-3 text-center text-base font-bold text-bh-ink">{b.name}</p>
              <p className="mt-1 text-center text-xs font-semibold text-bh-green">
                Shop products →
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* All brands */}
      <div className="mb-3 flex items-center justify-between px-1">
        <h2 className="text-xl font-bold text-bh-ink">All brands</h2>
        <span className="text-sm text-bh-muted">{brands.length} listed</span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {brands.map((b) => (
          <Link
            key={b.slug}
            href={`/brand/${b.slug}`}
            className="group flex flex-col items-center gap-3 overflow-hidden rounded-3xl border border-bh-border/80 bg-[#fffcf8] p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-bh-green/45 hover:shadow-[0_14px_32px_rgba(200,90,50,0.14)]"
          >
            <span className="relative flex h-24 w-full items-center justify-center rounded-2xl bg-gradient-to-b from-white to-bh-soft/80 ring-1 ring-bh-border/60">
              <span className="relative h-16 w-[85%]">
                <Image
                  src={hdMedia(b.image, 512)}
                  alt={b.name}
                  fill
                  quality={90}
                  className="object-contain transition duration-300 group-hover:scale-110"
                  sizes="160px"
                />
              </span>
            </span>
            <span className="text-center text-sm font-bold text-bh-ink group-hover:text-bh-green">
              {b.name}
            </span>
            <span className="rounded-full bg-bh-soft px-2.5 py-1 text-[11px] font-semibold text-bh-muted opacity-0 transition group-hover:opacity-100">
              View range
            </span>
          </Link>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-10 overflow-hidden rounded-3xl border border-bh-border bg-gradient-to-r from-bh-soft via-[#fffcf8] to-bh-orange/15 p-6 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-xl font-bold text-bh-ink">Can&apos;t find your brand?</h3>
            <p className="mt-1 text-sm text-bh-muted sm:text-base">
              Browse all categories or search products by name on AgriFarm.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/categories"
              className="rounded-2xl border border-bh-border bg-white px-5 py-3 text-sm font-bold text-bh-green transition hover:border-bh-green"
            >
              All categories
            </Link>
            <Link
              href="/category/offers"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-bh-green to-bh-green-dark px-5 py-3 text-sm font-bold text-white shadow-md"
            >
              Shop offers
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
