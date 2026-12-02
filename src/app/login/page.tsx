"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { BRAND_NAME } from "@/data/site";

export default function LoginPage() {
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-2xl border border-bh-border bg-[#fffcf8] p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-bh-ink">Login to {BRAND_NAME}</h1>
        <p className="mt-1 text-sm text-bh-muted">Enter mobile number to continue</p>

        {done ? (
          <div className="mt-6 text-center">
            <p className="font-semibold text-bh-green">OTP sent (demo)</p>
            <Link href="/" className="mt-4 inline-block text-sm text-bh-green hover:underline">
              Continue shopping
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <label className="block text-sm">
              <span className="font-medium text-bh-ink">Mobile Number</span>
              <div className="mt-1 flex overflow-hidden rounded-xl border border-bh-border bg-white">
                <span className="border-r border-bh-border px-3 py-2.5 text-bh-muted">+91</span>
                <input
                  required
                  type="tel"
                  maxLength={10}
                  pattern="[0-9]{10}"
                  className="w-full px-3 py-2.5 outline-none"
                  placeholder="10-digit mobile"
                />
              </div>
            </label>
            <button
              type="submit"
              className="w-full rounded-xl bg-bh-green py-3 text-sm font-bold text-white"
            >
              Get OTP
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
