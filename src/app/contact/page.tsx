"use client";

import { FormEvent, useState } from "react";
import {
  Clock3,
  Headphones,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import InfoPageShell, { ContentCard } from "@/components/InfoPageShell";
import { BRAND_NAME, BRAND_PHONE } from "@/data/site";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-bh-border bg-white px-4 py-3 text-base text-bh-ink outline-none transition placeholder:text-bh-muted/60 focus:border-bh-green focus:ring-2 focus:ring-bh-green/15";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <InfoPageShell
      eyebrow="We're listening"
      title="Reach Us"
      description={`Questions on products, orders, delivery or returns? The ${BRAND_NAME} support desk is built for farmers — call, message or write to us.`}
      chips={[
        { icon: Phone, label: "Missed-call ordering" },
        { icon: Headphones, label: "Crop & order help" },
        { icon: Clock3, label: "Daily support hours" },
      ]}
      cta={{ href: `tel:${BRAND_PHONE.replace(/-/g, "")}`, label: `Call ${BRAND_PHONE}` }}
    >
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          <a
            href={`tel:${BRAND_PHONE.replace(/-/g, "")}`}
            className="flex items-start gap-3 rounded-3xl border border-bh-border bg-[#fffcf8] p-5 shadow-sm transition hover:border-bh-green"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-bh-green to-bh-orange text-white">
              <Phone className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wide text-bh-muted">
                Missed call to order
              </span>
              <span className="mt-1 block text-xl font-bold text-bh-green">{BRAND_PHONE}</span>
              <span className="mt-1 block text-sm text-bh-muted">
                Give a missed call and our team will call you back.
              </span>
            </span>
          </a>

          <div className="rounded-3xl border border-bh-border bg-[#fffcf8] p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-bh-soft text-bh-green">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-bh-muted">Email</p>
                <p className="mt-1 text-base font-bold text-bh-ink">support@agrifarm.demo</p>
                <p className="mt-1 text-sm text-bh-muted">Orders, returns & product queries</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-bh-border bg-[#fffcf8] p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-bh-soft text-bh-green">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-bh-muted">
                  Corporate office
                </p>
                <p className="mt-1 text-base font-bold text-bh-ink">{BRAND_NAME} Agro Pvt Ltd</p>
                <p className="mt-1 text-sm leading-relaxed text-bh-muted">
                  Demo Address — update later
                  <br />
                  Bangalore, Karnataka, India
                </p>
              </div>
            </div>
          </div>

          <ContentCard title="Support hours" icon={Clock3}>
            <p>Monday – Saturday: 9:00 AM – 7:00 PM IST</p>
            <p>Sunday: 10:00 AM – 5:00 PM IST (order & delivery help)</p>
          </ContentCard>
        </div>

        <div className="rounded-3xl border border-bh-border/80 bg-[#fffcf8] p-5 shadow-[0_10px_28px_rgba(44,34,30,0.05)] sm:p-6 lg:col-span-3">
          <h2 className="flex items-center gap-2 text-xl font-bold text-bh-ink">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-bh-soft text-bh-green">
              <MessageSquare className="h-4 w-4" />
            </span>
            Send a message
          </h2>
          <p className="mt-2 text-sm text-bh-muted">
            Tell us your crop, order ID or product question — we respond during support hours.
          </p>

          {sent ? (
            <div className="mt-6 rounded-2xl border border-bh-green/30 bg-bh-soft/70 px-5 py-8 text-center">
              <p className="text-lg font-bold text-bh-ink">Message received</p>
              <p className="mt-2 text-sm text-bh-muted">
                Thanks for writing to {BRAND_NAME}. Our team will get back to you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-4 text-sm font-semibold text-bh-green hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-bh-ink">
                Full name
                <input required className={fieldClass} placeholder="Your name" />
              </label>
              <label className="block text-sm font-semibold text-bh-ink">
                Mobile number
                <input required className={fieldClass} placeholder="10-digit mobile" />
              </label>
              <label className="block text-sm font-semibold text-bh-ink sm:col-span-2">
                Topic
                <select required className={fieldClass} defaultValue="">
                  <option value="" disabled>
                    Select a topic
                  </option>
                  <option>Order / delivery</option>
                  <option>Product recommendation</option>
                  <option>Return / refund</option>
                  <option>Payment issue</option>
                  <option>Partnership / careers</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="block text-sm font-semibold text-bh-ink sm:col-span-2">
                Message
                <textarea
                  required
                  rows={5}
                  className={fieldClass}
                  placeholder="Share crop name, product, or order details…"
                />
              </label>
              <button
                type="submit"
                className="sm:col-span-2 rounded-2xl bg-gradient-to-r from-bh-green to-bh-green-dark px-5 py-3.5 text-base font-bold text-white shadow-md transition hover:brightness-105"
              >
                Submit message
              </button>
            </form>
          )}
        </div>
      </div>
    </InfoPageShell>
  );
}
