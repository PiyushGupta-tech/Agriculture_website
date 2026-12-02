"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Truck,
  ShieldCheck,
  BadgePercent,
  ArrowRight,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { pricingForSize } from "@/lib/pricing";
import TrustTipsStrip from "@/components/TrustTipsStrip";

function itemUnit(item: { product: { price: number; mrp: number; size: string; sizes?: string[]; discount?: number }; size: string; unitPrice?: number; unitMrp?: number }) {
  if (typeof item.unitPrice === "number" && typeof item.unitMrp === "number") {
    return { price: item.unitPrice, mrp: item.unitMrp };
  }
  return pricingForSize(item.product, item.size);
}

export default function CartPage() {
  const { cart, updateQty, removeFromCart, cartTotal, clearCart, cartCount } = useStore();

  const mrpTotal = cart.reduce((s, i) => s + itemUnit(i).mrp * i.quantity, 0);
  const savings = Math.max(0, mrpTotal - cartTotal);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-bh-soft to-bh-orange/20 shadow-inner">
          <ShoppingBag className="h-10 w-10 text-bh-green" />
        </div>
        <h1 className="mt-6 text-3xl font-bold text-bh-ink">Your cart is empty</h1>
        <p className="mt-2 text-base text-bh-muted">
          Looks like you haven&apos;t added any farm inputs yet.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-bh-green to-bh-green-dark px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-[rgba(200,90,50,0.3)] transition hover:brightness-105"
        >
          Browse products
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
      {/* Page hero strip */}
      <div className="relative mb-6 overflow-hidden rounded-3xl bg-brand-gradient p-5 text-white shadow-lg sm:p-7">
        <div className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full bg-bh-orange/30 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 left-1/3 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-bh-trust">
              AgriFarm Cart
            </p>
            <h1 className="mt-1 text-3xl font-bold sm:text-4xl">
              Cart{" "}
              <span className="text-bh-orange">
                ({cartCount} {cartCount === 1 ? "item" : "items"})
              </span>
            </h1>
            {savings > 0 && (
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-bh-trust">
                <BadgePercent className="h-4 w-4" />
                You&apos;re saving ₹{savings} on this order
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={clearCart}
            className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            Clear cart
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <ul className="space-y-4">
          {cart.map((item) => {
            const unit = itemUnit(item);
            const line = unit.price * item.quantity;
            const lineMrp = unit.mrp * item.quantity;
            return (
              <li
                key={`${item.product.id}-${item.size}`}
                className="group relative overflow-hidden rounded-3xl border border-bh-border/80 bg-[#fffcf8]/95 p-4 shadow-[0_10px_30px_rgba(44,34,30,0.06)] transition hover:-translate-y-0.5 hover:border-bh-green/35 hover:shadow-[0_16px_40px_rgba(200,90,50,0.12)] sm:p-5"
              >
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-bh-green to-bh-orange opacity-80" />
                <div className="flex gap-4 sm:gap-5">
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-bh-soft to-white ring-1 ring-bh-border sm:h-32 sm:w-32"
                  >
                    <Image
                      src={item.product.image
                        .replace(/([?&])q=\d+/g, "$1q=100")
                        .replace(/([?&])w=\d+/g, "$1w=800")
                        .replace(/&?compress=true/g, "")}
                      alt={item.product.name}
                      fill
                      quality={100}
                      className="object-contain object-center p-1.5"
                      sizes="128px"
                    />
                    {item.product.discount > 0 && (
                      <span className="absolute left-2 top-2 rounded-md bg-bh-red px-1.5 py-0.5 text-[11px] font-bold text-white">
                        {item.product.discount}% OFF
                      </span>
                    )}
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/product/${item.product.slug}`}
                          className="line-clamp-2 text-base font-bold leading-snug text-bh-ink transition hover:text-bh-green sm:text-lg"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-1.5 text-sm text-bh-muted">
                          {item.product.brand}
                          <span className="mx-1.5 text-bh-border">·</span>
                          Size:{" "}
                          <span className="font-semibold text-bh-ink">{item.size}</span>
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-lg font-bold text-bh-ink sm:text-xl">₹{line}</p>
                        {lineMrp > line && (
                          <p className="text-sm text-bh-muted line-through">₹{lineMrp}</p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <div className="inline-flex items-center overflow-hidden rounded-full border border-bh-border bg-white shadow-sm">
                        <button
                          type="button"
                          className="px-3.5 py-2.5 text-bh-ink transition hover:bg-bh-soft"
                          onClick={() =>
                            updateQty(item.product.id, item.size, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-10 text-center text-base font-bold text-bh-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="px-3.5 py-2.5 text-bh-ink transition hover:bg-bh-soft"
                          onClick={() =>
                            updateQty(item.product.id, item.size, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id, item.size)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-bh-border bg-white px-3.5 py-2.5 text-sm font-semibold text-bh-muted transition hover:border-bh-red/40 hover:bg-red-50 hover:text-bh-red"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </button>

                      <p className="ml-auto text-sm font-medium text-bh-muted">
                        ₹{unit.price} each
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}

          {/* Trust row under items */}
          <li className="overflow-hidden rounded-3xl border border-bh-border/80 shadow-sm">
            <TrustTipsStrip
              items={[
                { title: "Free delivery", desc: "On eligible orders", Icon: Truck },
                { title: "Genuine products", desc: "Trusted brands only", Icon: ShieldCheck },
                { title: "Best prices", desc: "Live marketplace deals", Icon: BadgePercent },
              ]}
            />
          </li>
        </ul>

        <aside className="h-fit overflow-hidden rounded-3xl border border-bh-border/80 bg-[#fffcf8] shadow-[0_16px_40px_rgba(44,34,30,0.08)] lg:sticky lg:top-28">
          <div className="bg-gradient-to-r from-bh-green-deep via-bh-green to-bh-orange px-5 py-4 text-white">
            <h2 className="text-lg font-bold">Order Summary</h2>
            <p className="mt-0.5 text-sm text-white/80">{cartCount} item(s) ready to checkout</p>
          </div>

          <div className="space-y-3 px-5 py-5 text-base">
            <div className="flex justify-between text-bh-muted">
              <span>Subtotal (MRP)</span>
              <span className="line-through">₹{mrpTotal}</span>
            </div>
            <div className="flex justify-between text-bh-muted">
              <span>Item total</span>
              <span className="font-semibold text-bh-ink">₹{cartTotal}</span>
            </div>
            {savings > 0 && (
              <div className="flex justify-between text-bh-green">
                <span>Discount</span>
                <span className="font-semibold">− ₹{savings}</span>
              </div>
            )}
            <div className="flex justify-between text-bh-muted">
              <span>Delivery</span>
              <span className="font-bold text-bh-green">FREE</span>
            </div>
            <div className="flex justify-between border-t border-dashed border-bh-border pt-4 text-lg font-bold text-bh-ink">
              <span>Total payable</span>
              <span>₹{cartTotal}</span>
            </div>
          </div>

          <div className="px-5 pb-5">
            <Link
              href="/checkout"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-bh-green to-bh-green-dark py-3.5 text-base font-bold text-white shadow-lg shadow-[rgba(200,90,50,0.28)] transition hover:brightness-105"
            >
              Proceed to Buy
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/"
              className="mt-3 block rounded-2xl border border-bh-border bg-white py-3 text-center text-base font-semibold text-bh-green transition hover:border-bh-green hover:bg-bh-soft"
            >
              Continue Shopping
            </Link>
            <p className="mt-3 text-center text-xs text-bh-muted">
              COD · UPI · Cards available at checkout
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
