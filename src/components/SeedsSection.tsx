import type { Product } from "@/data/products";
import CategoryShowcase from "@/components/CategoryShowcase";

/** Seeds homepage section — same polished shell as every other category rail. */
export default function SeedsSection({ products }: { products: Product[] }) {
  return <CategoryShowcase themeKey="seeds" products={products} />;
}
