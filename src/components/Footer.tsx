import Link from "next/link";
import {
  BadgePercent,
  Clock3,
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Truck,
  Youtube,
} from "lucide-react";
import { BRAND_NAME, BRAND_PHONE, stats } from "@/data/site";
import DemoLogo from "@/components/DemoLogo";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Reach Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Return & Refund Policy", href: "/returns" },
  { label: "Terms of Service", href: "/terms" },
  { label: "FAQ", href: "/faq" },
  { label: "Careers", href: "/careers" },
  { label: "Shipping/Delivery Policy", href: "/shipping" },
];

const trustBits = [
  { icon: ShieldCheck, label: "Genuine products" },
  { icon: Truck, label: "Pan-India delivery" },
  { icon: Phone, label: "Expert support" },
];

export default function Footer() {
  return (
    <footer className="mt-10 pb-24 lg:pb-0">
      {/* Stats band */}
      <div className="relative overflow-hidden bg-brand-gradient text-white">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-bh-orange/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:py-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-bh-trust">
            India&apos;s Trusted Agriculture Platform
          </p>
          <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/15 bg-white/5 px-4 py-4 backdrop-blur-sm"
              >
                <p className="text-3xl font-bold text-white sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-sm text-white/80">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="border-t border-bh-border/60 bg-[#fffcf8]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <DemoLogo height={46} />
            <p className="mt-4 max-w-sm text-base leading-relaxed text-bh-muted">
              {BRAND_NAME} helps farmers get quality seeds, crop protection, nutrition and equipment
              — with trusted brands and fast delivery.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {trustBits.map((t) => (
                <span
                  key={t.label}
                  className="inline-flex items-center gap-2 rounded-2xl border border-bh-border/80 bg-gradient-to-br from-white to-bh-soft/70 px-3.5 py-2 text-xs font-semibold text-bh-ink shadow-sm"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-bh-green-deep text-bh-orange">
                    <t.icon className="h-3.5 w-3.5" />
                  </span>
                  {t.label}
                </span>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Facebook, label: "Facebook" },
                { icon: Youtube, label: "YouTube" },
                { icon: Linkedin, label: "LinkedIn" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-bh-border bg-white text-bh-muted transition hover:border-bh-green hover:bg-bh-soft hover:text-bh-green"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-bold text-bh-ink">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-bh-muted transition hover:text-bh-green hover:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-bh-ink">Contact Us</h3>
            <a
              href={`tel:${BRAND_PHONE.replace(/-/g, "")}`}
              className="mt-4 flex items-start gap-3 rounded-2xl border border-bh-border bg-white p-4 transition hover:border-bh-green"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-bh-green to-bh-orange text-white">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-bh-muted">
                  Missed call to order
                </span>
                <span className="mt-0.5 block text-lg font-bold text-bh-green">{BRAND_PHONE}</span>
              </span>
            </a>

            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-bh-border bg-white p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bh-green-deep text-bh-orange">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-bh-ink">Corporate Office</p>
                <p className="mt-1 text-sm leading-relaxed text-bh-muted">
                  {BRAND_NAME} Agro Pvt Ltd
                  <br />
                  Demo Address — update later
                  <br />
                  Bangalore, Karnataka, India
                </p>
              </div>
            </div>
          </div>

          {/* Apps */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-bh-ink">Download Mobile App</h3>
            <p className="mt-2 text-sm text-bh-muted">
              Extra offers on first app order · Track & reorder easily
            </p>
            <div className="mt-4 space-y-2.5">
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-bh-border bg-bh-green-deep px-4 py-3.5 text-white transition hover:brightness-110"
              >
                <Smartphone className="h-6 w-6 text-bh-orange" />
                <span>
                  <span className="block text-[11px] text-white/70">Get it on</span>
                  <span className="block text-sm font-bold">Google Play</span>
                </span>
              </a>
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-bh-border bg-white px-4 py-3.5 transition hover:border-bh-green"
              >
                <Smartphone className="h-6 w-6 text-bh-ink" />
                <span>
                  <span className="block text-[11px] text-bh-muted">Download on the</span>
                  <span className="block text-sm font-bold text-bh-ink">App Store</span>
                </span>
              </a>
            </div>
            <ul className="mt-5 space-y-2.5 rounded-2xl border border-bh-border bg-white p-3.5">
              {[
                { icon: BadgePercent, text: "App-only deals & first-order extras" },
                { icon: RefreshCw, text: "One-tap reorder of past purchases" },
                { icon: Clock3, text: "Live order tracking round the clock" },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-2.5 text-sm text-bh-ink">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-bh-soft text-bh-green">
                    <item.icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="leading-snug">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-bh-border">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-sm text-bh-muted sm:flex-row sm:text-left">
            <p>
              Copyright © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
            </p>
            <p className="text-xs sm:text-sm">Made for Indian farmers · Demo branding</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
