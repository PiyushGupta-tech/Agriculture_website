"use client";

import type { Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";

/** @deprecated Use ProductCard — kept for compatibility. */
export default function SeedProductCard({ product }: { product: Product }) {
  return <ProductCard product={product} />;
}
