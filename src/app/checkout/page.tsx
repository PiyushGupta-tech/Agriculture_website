"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  CreditCard,
  MapPin,
  Phone,
  ShoppingBag,
  Truck,
  User,
  ShieldCheck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { BRAND_PHONE } from "@/data/site";
import { pricingForSize } from "@/lib/pricing";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-bh-border bg-white px-4 py-3.5 text-base text-bh-ink outline-none transition placeholder:text-bh-muted/60 focus:border-bh-green focus:ring-2 focus:ring-bh-green/15";

function itemUnit(item: {
  product: { price: number; mrp: number; size: string; sizes?: string[]; discount?: number };
  size: string;
  unitPrice?: number;
  unitMrp?: number;
}) {
  if (typeof item.unitPrice === "number" && typeof item.unitMrp === "number") {
    return { price: item.unitPrice, mrp: item.unitMrp };
  }
  return pricingForSize(item.product, item.size);
}

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, cartCount, clearCart } = useStore();
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");

  const mrpTotal = cart.reduce((s, i) => s + itemUnit(i).mrp * i.quantity, 0);
  const savings = Math.max(0, mrpTotal - cartTotal);

  if (cart.length === 0 && !placed) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-bh-soft to-bh-orange/20">
          <ShoppingBag className="h-10 w-10 text-bh-green" />
        </div>
        <h1 className="mt-6 text-3xl font-bold text-bh-ink">Nothing to checkout</h1>
        <p className="mt-2 text-base text-bh-muted">Add items to your cart first.</p>
        <Link
          href="/cart"
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-bh-green to-bh-green-dark px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-[rgba(200,90,50,0.28)]"
        >
          Go to cart
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const id = `AF${Date.now().toString().slice(-8)}`;
    setOrderId(id);
    clearCart();
    setPlaced(true);
  };

  if (placed) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12 sm:py-16">
        <div className="overflow-hidden rounded-3xl border border-bh-border bg-[#fffcf8] shadow-[0_20px_50px_rgba(44,34,30,0.1)]">
          <div className="bg-gradient-to-r from-bh-green-deep via-bh-green to-bh-orange px-6 py-8 text-center text-white">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-bh-green shadow-lg">
              <Check className="h-8 w-8 stroke-[3]" />
            </span>
            <h1 className="mt-4 text-3xl font-bold">Order Placed!</h1>
            <p className="mt-2 text-sm text-white/85">Thanks for shopping with AgriFarm</p>
          </div>
          <div className="space-y-4 px-6 py-6 text-center">
            <div className="rounded-2xl border border-dashed border-bh-border bg-bh-soft/60 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-bh-muted">
                Order ID
              </p>
              <p className="mt-1 text-xl font-bold text-bh-ink">{orderId}</p>
            </div>
            <p className="text-base text-bh-muted">
              Delivery usually takes <span className="font-semibold text-bh-ink">4–7 working days</span>.
              We&apos;ll keep you updated on your mobile.
            </p>
            <p className="text-sm text-bh-muted">
              Need help?{" "}
              <a href={`tel:${BRAND_PHONE.replace(/-/g, "")}`} className="font-semibold text-bh-green">
                {BRAND_PHONE}
              </a>
            </p>
            <div className="flex flex-col gap-2 pt-2 sm:flex-row">
              <button
                type="button"
                onClick={() => router.push("/track-order")}
                className="flex-1 rounded-2xl border border-bh-border bg-white py-3.5 text-base font-semibold text-bh-green transition hover:border-bh-green"
              >
                Track order
              </button>
              <button
                type="button"
                onClick={() => router.push("/")}
                className="flex-1 rounded-2xl bg-gradient-to-r from-bh-green to-bh-green-dark py-3.5 text-base font-bold text-white shadow-md"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
      {/* Hero */}
      <div className="relative mb-6 overflow-hidden rounded-3xl bg-brand-gradient p-5 text-white shadow-lg sm:p-7">
        <div className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-bh-orange/25 blur-2xl" />
        <div className="relative">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-bh-trust">
            Secure checkout
          </p>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Checkout</h1>
          <p className="mt-2 text-base text-white/85">
            {cartCount} item(s) · Total ₹{cartTotal}
          </p>

          {/* Steps */}
          <ol className="mt-5 flex flex-wrap items-center gap-2 text-sm font-semibold">
            <li className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-bh-orange text-xs text-bh-ink">
                ✓
              </span>
              Cart
            </li>
            <span className="text-white/40">→</span>
            <li className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-bh-ink">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-bh-green text-xs text-white">
                2
              </span>
              Address & Pay
            </li>
            <span className="text-white/40">→</span>
            <li className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-white/70">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs">
                3
              </span>
              Confirm
            </li>
          </ol>
        </div>
      </div>

      <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          {/* Contact */}
          <section className="overflow-hidden rounded-3xl border border-bh-border/80 bg-[#fffcf8] shadow-[0_10px_30px_rgba(44,34,30,0.06)]">
            <div className="flex items-center gap-3 border-b border-bh-border/70 px-5 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-bh-green to-bh-orange text-white">
                <User className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-bh-ink">Contact details</h2>
                <p className="text-sm text-bh-muted">We&apos;ll send order updates here</p>
              </div>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-bh-ink">
                Full Name
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-[1.35rem] h-4 w-4 text-bh-muted" />
                  <input
                    required
                    name="name"
                    placeholder="Farmer / buyer name"
                    className={`${fieldClass} pl-10`}
                  />
                </div>
              </label>
              <label className="block text-sm font-semibold text-bh-ink">
                Mobile
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3.5 top-[1.35rem] h-4 w-4 text-bh-muted" />
                  <input
                    required
                    name="mobile"
                    type="tel"
                    maxLength={10}
                    pattern="[0-9]{10}"
                    placeholder="10-digit mobile"
                    className={`${fieldClass} pl-10`}
                  />
                </div>
              </label>
            </div>
          </section>

          {/* Address */}
          <section className="overflow-hidden rounded-3xl border border-bh-border/80 bg-[#fffcf8] shadow-[0_10px_30px_rgba(44,34,30,0.06)]">
            <div className="flex items-center gap-3 border-b border-bh-border/70 px-5 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-bh-green to-bh-orange text-white">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-bh-ink">Delivery address</h2>
                <p className="text-sm text-bh-muted">Where should we deliver?</p>
              </div>
            </div>
            <div className="space-y-4 p-5">
              <label className="block text-sm font-semibold text-bh-ink">
                Address
                <textarea
                  required
                  name="address"
                  rows={3}
                  placeholder="House / farm, village, landmark, district"
                  className={fieldClass}
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-bh-ink">
                  Pincode
                  <input
                    required
                    name="pincode"
                    maxLength={6}
                    pattern="[0-9]{6}"
                    placeholder="6-digit pincode"
                    className={fieldClass}
                  />
                </label>
                <label className="block text-sm font-semibold text-bh-ink">
                  City / District
                  <input
                    required
                    name="city"
                    placeholder="Your city"
                    className={fieldClass}
                  />
                </label>
              </div>
            </div>
          </section>

          {/* Payment */}
          <section className="overflow-hidden rounded-3xl border border-bh-border/80 bg-[#fffcf8] shadow-[0_10px_30px_rgba(44,34,30,0.06)]">
            <div className="flex items-center gap-3 border-b border-bh-border/70 px-5 py-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-bh-green to-bh-orange text-white">
                <CreditCard className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-bold text-bh-ink">Payment method</h2>
                <p className="text-sm text-bh-muted">Pay securely at delivery or online</p>
              </div>
            </div>
            <div className="grid gap-3 p-5 sm:grid-cols-2">
              {["Cash on Delivery", "UPI", "Debit / Credit Card", "Net Banking"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setPayment(opt)}
                  className={`rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition ${
                    payment === opt
                      ? "border-bh-green bg-bh-soft text-bh-green shadow-sm ring-2 ring-bh-green/20"
                      : "border-bh-border bg-white text-bh-ink hover:border-bh-green/40"
                  }`}
                >
                  {opt}
                  {payment === opt && (
                    <span className="mt-1 block text-xs font-medium text-bh-muted">Selected</span>
                  )}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="h-fit overflow-hidden rounded-3xl border border-bh-border/80 bg-[#fffcf8] shadow-[0_16px_40px_rgba(44,34,30,0.08)] lg:sticky lg:top-28">
          <div className="bg-gradient-to-r from-bh-green-deep via-bh-green to-bh-orange px-5 py-4 text-white">
            <h2 className="text-lg font-bold">Order Summary</h2>
            <p className="text-sm text-white/80">{cartCount} item(s) in bag</p>
          </div>

          <ul className="max-h-56 space-y-3 overflow-y-auto border-b border-bh-border px-4 py-4">
            {cart.map((item) => (
              <li key={`${item.product.id}-${item.size}`} className="flex gap-3">
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-bh-soft ring-1 ring-bh-border">
                  <Image
                    src={item.product.image}
                    alt={item.product.name}
                    fill
                    className="object-contain object-center p-0.5"
                    sizes="56px"
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-semibold text-bh-ink">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-bh-muted">
                    {item.size} × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-bold text-bh-ink">
                  ₹{itemUnit(item).price * item.quantity}
                </p>
              </li>
            ))}
          </ul>

          <div className="space-y-3 px-5 py-5 text-base">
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
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4" /> Delivery
              </span>
              <span className="font-bold text-bh-green">FREE</span>
            </div>
            <div className="flex justify-between border-t border-dashed border-bh-border pt-4 text-lg font-bold text-bh-ink">
              <span>Total payable</span>
              <span>₹{cartTotal}</span>
            </div>
          </div>

          <div className="px-5 pb-5">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-bh-green to-bh-green-dark py-3.5 text-base font-bold text-white shadow-lg shadow-[rgba(200,90,50,0.28)] transition hover:brightness-105"
            >
              Place Order · ₹{cartTotal}
              <ArrowRight className="h-5 w-5" />
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-bh-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-bh-green" />
              Secure checkout · Paying via {payment}
            </p>
            <Link
              href="/cart"
              className="mt-3 block text-center text-sm font-semibold text-bh-green hover:underline"
            >
              ← Back to cart
            </Link>
          </div>
        </aside>
      </form>
    </div>
  );
}
