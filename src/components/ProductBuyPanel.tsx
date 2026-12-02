"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Heart, Minus, Plus, ShoppingCart, Zap, Star, Truck } from "lucide-react";
import type { ProductFull } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { pricingForSize } from "@/lib/pricing";

export default function ProductBuyPanel({ product }: { product: ProductFull }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [size, setSize] = useState(product.size);
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState("");
  const wished = isInWishlist(product.id);

  const pricing = useMemo(() => pricingForSize(product, size), [product, size]);
  const lineTotal = pricing.price * qty;
  const lineMrp = pricing.mrp * qty;

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 1600);
  };

  const onAdd = () => {
    addToCart(product, size, qty);
    flash("Added to cart");
  };

  const onBuy = () => {
    addToCart(product, size, qty);
    router.push("/checkout");
  };

  return (
    <div className="space-y-4">
      {product.badge && (
        <span className="inline-block rounded-md bg-bh-orange/20 px-2.5 py-1 text-xs font-bold text-bh-green-dark">
          {product.badge}
        </span>
      )}

      <div className="flex flex-wrap items-center gap-2 text-base">
        <span className="inline-flex items-center gap-1.5 rounded bg-bh-green px-2.5 py-1 font-semibold text-white">
          <Star className="h-4 w-4 fill-white" />
          {product.rating}
        </span>
        <span className="text-bh-muted">{product.reviews} Reviews</span>
        {product.orderedRecently ? (
          <span className="text-sm font-medium text-bh-green">
            {product.orderedRecently}+ farmers ordered recently
          </span>
        ) : null}
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <span key={lineTotal} className="text-4xl font-bold text-bh-ink">
          ₹{lineTotal}
        </span>
        {lineMrp > lineTotal && (
          <>
            <span className="text-xl text-bh-muted line-through">₹{lineMrp}</span>
            <span className="rounded bg-bh-red px-2.5 py-1 text-sm font-bold text-white">
              {pricing.discount}% OFF
            </span>
          </>
        )}
      </div>
      <p className="text-sm text-bh-muted">
        Inclusive of all taxes
        {qty > 1 || size !== product.size ? (
          <span className="ml-1 text-bh-ink">
            · ₹{pricing.price} / {size}
          </span>
        ) : null}
      </p>

      <div className="flex items-center gap-2 text-sm text-bh-green-dark">
        <Truck className="h-4 w-4" />
        Free Delivery available on eligible orders
      </div>

      <div>
        <p className="mb-2 text-base font-semibold text-bh-ink">Size</p>
        <div className="flex flex-wrap gap-2.5">
          {(product.sizes || [product.size]).map((s) => {
            const option = pricingForSize(product, s);
            return (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`rounded-xl border px-4 py-2.5 text-left text-base font-medium transition ${
                  size === s
                    ? "border-bh-green bg-bh-green text-white"
                    : "border-bh-border bg-[#fffcf8] text-bh-ink hover:border-bh-green"
                }`}
              >
                <span className="block leading-tight">{s}</span>
                <span
                  className={`mt-0.5 block text-xs font-semibold ${
                    size === s ? "text-white/85" : "text-bh-muted"
                  }`}
                >
                  ₹{option.price}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-2 text-base font-semibold text-bh-ink">Quantity</p>
        <div className="inline-flex items-center overflow-hidden rounded-xl border border-bh-border bg-[#fffcf8]">
          <button
            type="button"
            aria-label="Decrease"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-4 py-3 hover:bg-bh-soft"
          >
            <Minus className="h-5 w-5" />
          </button>
          <span className="min-w-12 text-center text-base font-semibold">{qty}</span>
          <button
            type="button"
            aria-label="Increase"
            onClick={() => setQty((q) => q + 1)}
            className="px-4 py-3 hover:bg-bh-soft"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-bh-green bg-[#fffcf8] px-4 py-3.5 text-base font-bold text-bh-green transition hover:bg-bh-soft"
        >
          <ShoppingCart className="h-5 w-5" />
          Add to Cart
        </button>
        <button
          type="button"
          onClick={onBuy}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-bh-green to-bh-green-dark px-4 py-3.5 text-base font-bold text-white shadow-md shadow-[rgba(200,90,50,0.3)] transition hover:brightness-105"
        >
          <Zap className="h-5 w-5 fill-white" />
          Buy Now
        </button>
      </div>

      <button
        type="button"
        onClick={() => {
          toggleWishlist(product);
          flash(wished ? "Removed from wishlist" : "Saved to wishlist");
        }}
        className="inline-flex items-center gap-2 text-base font-medium text-bh-muted hover:text-bh-green"
      >
        <Heart className={`h-5 w-5 ${wished ? "fill-bh-red text-bh-red" : ""}`} />
        {wished ? "Wishlisted" : "Add to Wishlist"}
      </button>

      {toast && (
        <div className="fixed bottom-24 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-bh-ink px-4 py-2 text-sm font-medium text-white shadow-lg lg:bottom-8">
          {toast}
        </div>
      )}
    </div>
  );
}
