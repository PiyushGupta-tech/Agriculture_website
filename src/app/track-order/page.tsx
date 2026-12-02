"use client";

import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function TrackForm() {
  const params = useSearchParams();
  const [mobile, setMobile] = useState(params.get("mobile") || "");
  const [result, setResult] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mobile.length >= 10) setResult(true);
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-10">
      <h1 className="text-2xl font-bold text-bh-ink">Track your order</h1>
      <p className="mt-1 text-sm text-bh-muted">Enter the mobile number used while ordering</p>

      <form onSubmit={onSubmit} className="mt-6 space-y-3 rounded-2xl border border-bh-border bg-[#fffcf8] p-5">
        <div className="flex overflow-hidden rounded-xl border border-bh-border bg-white">
          <span className="border-r border-bh-border px-3 py-2.5 text-sm text-bh-muted">+91</span>
          <input
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
            placeholder="Mobile Number"
            className="w-full px-3 py-2.5 text-sm outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={mobile.length < 10}
          className="w-full rounded-xl bg-bh-green py-3 text-sm font-bold text-white disabled:opacity-50"
        >
          Track Order
        </button>
      </form>

      {result && (
        <div className="mt-6 rounded-2xl border border-bh-border bg-[#fffcf8] p-5">
          <p className="font-semibold text-bh-ink">Demo tracking result</p>
          <p className="mt-2 text-sm text-bh-muted">
            No recent live orders for +91 {mobile}. Place an order from checkout to see tracking
            here.
          </p>
          <ol className="mt-4 space-y-2 text-sm text-bh-muted">
            <li>✓ Order confirmed</li>
            <li>○ Packed</li>
            <li>○ Shipped</li>
            <li>○ Out for delivery</li>
            <li>○ Delivered</li>
          </ol>
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-bh-muted">Loading…</div>}>
      <TrackForm />
    </Suspense>
  );
}
