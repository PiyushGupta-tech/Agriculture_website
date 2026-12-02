import Image from "next/image";
import Link from "next/link";
import { getProductsByCategory, getProductsBySection, products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import TrustTipsStrip from "@/components/TrustTipsStrip";
import { categoryLabels } from "@/data/site";
import { getCategoryTheme } from "@/data/categoryThemes";

export function generateStaticParams() {
  const slugs = new Set<string>();
  products.forEach((p) => {
    slugs.add(p.category);
    if (p.subcategory) slugs.add(p.subcategory);
    p.section?.forEach((s) => slugs.add(s));
  });
  [
    "offers",
    "organic",
    "animal-husbandry",
    "urban-gardening",
    "herbicides",
    "nutrients",
    "flower-seeds",
    "growth-promoters",
  ].forEach((s) => slugs.add(s));
  return Array.from(slugs).map((slug) => ({ slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title =
    categoryLabels[slug] || slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const theme = getCategoryTheme(slug, title);

  let list =
    slug === "offers"
      ? [...getProductsBySection("todays-offer"), ...getProductsBySection("best-selling")]
      : getProductsByCategory(slug);

  const seen = new Set<string>();
  list = list.filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });

  if (list.length === 0) list = products.slice(0, 24);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <nav className="mb-4 text-sm text-bh-muted">
        <Link href="/" className="hover:text-bh-green">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="font-medium text-bh-ink">{theme.title}</span>
      </nav>

      <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-bh-green-deep via-[#5C3A2C] to-bh-green p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full bg-bh-orange/30 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-8 left-1/4 h-32 w-32 rounded-full bg-bh-trust/15 blur-2xl" />
        {theme.image && (
          <div className="pointer-events-none absolute bottom-2 right-6 hidden h-32 w-32 opacity-25 sm:block">
            <div className="relative h-full w-full">
              <Image src={theme.image} alt="" fill className="object-contain" sizes="128px" />
            </div>
          </div>
        )}

        <p className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.16em] text-bh-trust">
          <theme.PackIcon className="h-4 w-4 text-bh-orange" />
          {theme.eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{theme.title}</h1>
        <p className="mt-2 max-w-xl text-base text-white/85">
          {list.length} products · {theme.description}
        </p>

        {theme.chips && theme.chips.length > 0 && (
          <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
            {theme.chips.map((c) => (
              <span
                key={c.label}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium backdrop-blur"
              >
                {c.label}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mb-4 overflow-hidden rounded-3xl border border-bh-border/80 shadow-sm">
        <TrustTipsStrip items={theme.tips} />
      </div>

      <div className="rounded-3xl border border-bh-border/70 bg-gradient-to-b from-[#f4efe6]/80 via-[#fffcf8] to-transparent p-3 sm:p-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {list.map((p) => (
            <div key={p.id} className="flex justify-center">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
