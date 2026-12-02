import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import TrustTipsStrip from "@/components/TrustTipsStrip";
import { getCategoryTheme, type CategoryTheme } from "@/data/categoryThemes";

export default function CategoryShowcase({
  themeKey,
  products,
  theme: themeOverride,
}: {
  themeKey: string;
  products: Product[];
  theme?: CategoryTheme;
}) {
  if (!products.length) return null;

  const theme = themeOverride || getCategoryTheme(themeKey);

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <div className="overflow-hidden rounded-[1.75rem] border border-bh-border/80 bg-[#fffcf8] shadow-[0_16px_40px_rgba(44,34,30,0.06)]">
        <div className="relative overflow-hidden bg-gradient-to-r from-bh-green-deep via-[#5C3A2C] to-bh-green px-5 py-6 text-white sm:px-7 sm:py-7">
          <div className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full bg-bh-orange/30 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-6 left-1/3 h-28 w-28 rounded-full bg-bh-trust/20 blur-2xl" />
          {theme.image && (
            <div className="pointer-events-none absolute bottom-2 right-6 hidden h-28 w-28 opacity-35 sm:block">
              <div className="relative h-full w-full">
                <Image src={theme.image} alt="" fill className="object-contain" sizes="120px" />
              </div>
            </div>
          )}

          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.16em] text-bh-trust">
                <theme.PackIcon className="h-4 w-4 text-bh-orange" />
                {theme.eyebrow}
              </p>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{theme.title}</h2>
              <p className="mt-1 max-w-lg text-sm text-white/85 sm:text-base">{theme.description}</p>
            </div>
            <Link
              href={theme.href}
              className="inline-flex w-fit items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-bh-green shadow-md transition hover:gap-3"
            >
              {theme.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {theme.chips && theme.chips.length > 0 && (
            <div className="relative mt-5 flex gap-2 overflow-x-auto pb-1">
              {theme.chips.map((c) => (
                <Link
                  key={c.label}
                  href={c.href || theme.href}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium backdrop-blur transition hover:bg-white/20"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="bg-gradient-to-b from-[#f4efe6]/70 via-[#fffcf8] to-[#fffcf8] px-3 py-5 sm:px-5">
          <div className="hide-scrollbar flex gap-4 overflow-x-auto pb-2">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        <TrustTipsStrip items={theme.tips} />
      </div>
    </section>
  );
}
