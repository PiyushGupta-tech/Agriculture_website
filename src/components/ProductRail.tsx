import type { Product } from "@/data/products";
import CategoryShowcase from "./CategoryShowcase";
import { getCategoryTheme } from "@/data/categoryThemes";

/** Map rail titles / hrefs to theme keys */
function themeKeyFrom(title: string, href?: string): string {
  const fromHref = href?.replace("/category/", "") || "";
  const map: Record<string, string> = {
    "Featured for you": "featured",
    "Today’s Offer": "todays-offer",
    "Todays Offer": "todays-offer",
    "Best Selling": "best-selling",
    Seeds: "seeds",
    "Growth Regulators": "growth-regulators",
    "Smart Farming": "smart-farming",
    Sprayers: "sprayers",
  };
  if (map[title]) return map[title];
  if (fromHref && fromHref !== "offers") return fromHref;
  return fromHref || "featured";
}

export default function ProductRail({
  title,
  products,
  href,
}: {
  title: string;
  products: Product[];
  href?: string;
}) {
  if (!products.length) return null;

  const key = themeKeyFrom(title, href);
  const base = getCategoryTheme(key, title);
  const theme = {
    ...base,
    title,
    href: href || base.href,
  };

  return <CategoryShowcase themeKey={key} products={products} theme={theme} />;
}
