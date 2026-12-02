"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { PackageSearch, ShieldCheck } from "lucide-react";
import { banners } from "@/data/site";

export default function TrackOrderBox() {
  const router = useRouter();
  const [mobile, setMobile] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mobile.length < 10) return;
    router.push(`/track-order?mobile=${encodeURIComponent(mobile)}`);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6">
      <div className="overflow-hidden rounded-3xl border border-bh-border/80 bg-[#fffcf8] shadow-[0_14px_40px_rgba(44,34,30,0.08)] ring-1 ring-white/60">
        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)]">
          {/* Logistics photo panel */}
          <div className="relative hidden min-h-[200px] overflow-hidden lg:block">
            <Image
              src={banners.trackOrderLocal}
              alt="Order dispatch and warehouse logistics"
              fill
              sizes="420px"
              className="object-cover object-center"
              quality={90}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2C221E]/35 via-transparent to-[#fffcf8]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/70 via-[#2C221E]/15 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bh-orange">
                Dispatch desk
              </p>
              <p className="mt-1 text-lg font-bold text-white">Live order status</p>
              <p className="mt-1 text-sm text-white/80">
                Real-time updates from warehouse to farm gate.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="relative p-5 sm:p-7 lg:p-8">
            <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-bh-orange/15 blur-2xl" />
            <div className="relative">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-bh-green to-bh-green-dark text-white shadow-md">
                  <PackageSearch className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-bh-ink sm:text-2xl">Track your order</h2>
                  <p className="mt-1 text-sm text-bh-muted">
                    Enter the mobile number used at checkout to view shipment status.
                  </p>
                </div>
              </div>

              <form
                onSubmit={onSubmit}
                className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch"
              >
                <div className="flex flex-1 items-center overflow-hidden rounded-2xl border border-bh-border bg-white shadow-sm focus-within:border-bh-orange/60 focus-within:ring-2 focus-within:ring-bh-orange/20">
                  <span className="border-r border-bh-border bg-bh-soft/60 px-4 py-3.5 text-sm font-semibold text-bh-ink">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="10-digit mobile number"
                    className="w-full bg-transparent px-4 py-3.5 text-base text-bh-ink outline-none placeholder:text-bh-muted/70"
                    aria-label="Mobile Number"
                  />
                </div>
                <button
                  type="submit"
                  disabled={mobile.length < 10}
                  className="rounded-2xl bg-gradient-to-r from-bh-green to-bh-green-dark px-6 py-3.5 text-base font-bold text-white shadow-md transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Track Order
                </button>
              </form>

              <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-bh-muted sm:text-sm">
                <ShieldCheck className="h-4 w-4 text-bh-green" />
                Secure lookup · We never share your number
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
