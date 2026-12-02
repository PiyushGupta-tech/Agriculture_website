"use client";

import Link from "next/link";
import { Heart, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { useMemo, useState } from "react";
import { getProductPackTheme } from "@/data/categoryThemes";
import { pricingForSize } from "@/lib/pricing";
import ProductImage from "@/components/ProductImage";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [size, setSize] = useState(product.size);
  const [added, setAdded] = useState(false);
  const wished = isInWishlist(product.id);
  const pack = getProductPackTheme(product);
  const Icon = pack.PackIcon;

  const pricing = useMemo(() => pricingForSize(product, size), [product, size]);

  const handleAdd = () => {
    addToCart(product, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="group relative flex w-[230px] shrink-0 flex-col overflow-hidden rounded-3xl border border-bh-border/70 bg-[#fffcf8] shadow-[0_10px_28px_rgba(44,34,30,0.07)] transition duration-300 hover:-translate-y-1 hover:border-bh-green/40 hover:shadow-[0_18px_36px_rgba(200,90,50,0.16)] sm:w-[250px] [[class*='grid']_&]:w-full [[class*='grid']_&]:max-w-none">
      <div
        className="relative px-3.5 pb-3 pt-10"
        style={{
          background: `linear-gradient(165deg, ${pack.packFrom} 0%, ${pack.packTo} 100%)`,
        }}
      >
        <button
          type="button"
          aria-label="Wishlist"
          onClick={() => toggleWishlist(product)}
          className="absolute right-3 top-3 z-10 rounded-full bg-white/95 p-2 shadow-sm"
        >
          <Heart
            className={`h-5 w-5 ${wished ? "fill-bh-red text-bh-red" : "text-bh-muted"}`}
          />
        </button>

        {pricing.discount > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-md bg-bh-red px-2 py-1 text-xs font-bold text-white">
            {pricing.discount}% OFF
          </span>
        )}

        <span
          className={`absolute bottom-3 left-3 z-10 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${pack.packChip}`}
        >
          <Icon className="h-3.5 w-3.5" />
          {pack.packLabel}
        </span>

        <Link
          href={`/product/${product.slug}`}
          className="relative mx-auto block aspect-square w-[88%] overflow-hidden rounded-2xl bg-white shadow-inner ring-1 ring-black/5"
        >
          <span className="pointer-events-none absolute right-1.5 top-1.5 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-bh-green shadow-sm ring-1 ring-bh-border/60 transition duration-300 group-hover:scale-110">
            <Icon className="h-3.5 w-3.5" />
          </span>
          <ProductImage
            src={product.image}
            alt={product.name}
            sizes="(max-width: 640px) 50vw, 250px"
            paddingClass="p-1.5 sm:p-2"
            className="transition duration-300 group-hover:scale-[1.04]"
          />
        </Link>
      </div>

      <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-3">
        {product.badge && (
          <p className="mb-1 truncate text-xs font-semibold text-bh-orange sm:text-sm">
            {product.badge}
          </p>
        )}

        <div className="flex items-center gap-1.5 text-sm text-bh-muted">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span className="font-semibold text-bh-ink">{product.rating}</span>
          <span>| {product.reviews}</span>
        </div>

        <Link href={`/product/${product.slug}`} className="mt-1.5">
          <h3 className="line-clamp-2 min-h-[2.75rem] text-sm font-semibold leading-snug text-bh-ink hover:text-bh-green sm:min-h-[3rem] sm:text-[15px]">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 truncate text-sm text-bh-muted">{product.brand}</p>

        <div className="mt-2.5 flex items-baseline gap-2">
          <span
            key={pricing.price}
            className="text-lg font-bold text-bh-ink transition-all sm:text-xl"
          >
            ₹{pricing.price}
          </span>
          {pricing.mrp > pricing.price && (
            <span className="text-sm text-bh-muted line-through">₹{pricing.mrp}</span>
          )}
        </div>

        <label className="mt-3 block text-sm font-medium text-bh-muted">
          Pack size
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-bh-border bg-white px-3 py-2.5 text-sm text-bh-ink outline-none focus:border-bh-green"
          >
            {(product.sizes || [product.size]).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-3 w-full rounded-xl py-3 text-sm font-bold transition sm:text-[15px] ${
            added
              ? "bg-bh-green-dark text-white"
              : "border-2 border-bh-green/50 bg-[#fffcf8] text-bh-green hover:bg-bh-green hover:text-white"
          }`}
        >
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
