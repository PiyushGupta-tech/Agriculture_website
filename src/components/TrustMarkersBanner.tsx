import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Leaf,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import { BRAND_NAME, stats } from "@/data/site";

const trustPoints = [
  {
    icon: Users,
    title: "30M+ farmers",
    desc: "Trusted by growers across seasons",
  },
  {
    icon: BadgeCheck,
    title: "Genuine brands",
    desc: "Verified agri inputs only",
  },
  {
    icon: Truck,
    title: "Pan-India delivery",
    desc: "Pin-code ready shipping",
  },
  {
    icon: ShieldCheck,
    title: "Quality assured",
    desc: "Safe packing & support desk",
  },
];

export default function TrustMarkersBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4">
      <Link
        href="/about"
        className="group relative block overflow-hidden rounded-[1.75rem] border border-[#d7c4a4]/70 bg-gradient-to-br from-[#3D2A1F] via-[#5C3A2C] to-[#C85A32] shadow-[0_16px_40px_rgba(44,34,30,0.18)] ring-1 ring-white/10"
      >
        {/* Atmosphere */}
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#E5A93C]/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.95) 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />

        <div className="relative grid gap-6 px-5 py-6 text-white sm:px-7 sm:py-7 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-8">
          {/* Left copy */}
          <div>
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.18em] text-[#F0D59A]">
              <Sparkles className="h-4 w-4 text-[#E5A93C]" />
              India&apos;s trusted agri store
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
              Why farmers choose {BRAND_NAME}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">
              From seeds and crop protection to nutrition and equipment — shop genuine brands with
              clear pricing, seasonal kits, and support built for the field.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {stats.map((s) => (
                <span
                  key={s.label}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-sm"
                >
                  <span className="text-lg font-bold text-[#F0C25A]">{s.value}</span>
                  <span className="text-xs font-medium text-white/85 sm:text-sm">{s.label}</span>
                </span>
              ))}
            </div>

            <span className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-[#C85A32] shadow-md transition group-hover:gap-3">
              Know more about us
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>

          {/* Right detail cards */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {trustPoints.map((t) => (
              <div
                key={t.title}
                className="rounded-2xl border border-white/15 bg-[#2C221E]/35 p-3.5 backdrop-blur-sm transition group-hover:bg-[#2C221E]/45 sm:p-4"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#E5A93C] to-[#C85A32] text-[#2C221E] shadow-sm">
                  <t.icon className="h-4 w-4" />
                </span>
                <p className="mt-2.5 text-sm font-bold text-white sm:text-base">{t.title}</p>
                <p className="mt-1 text-xs leading-snug text-white/75 sm:text-sm">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom cue strip */}
        <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#2C221E]/40 px-5 py-3 text-xs text-white/80 sm:px-7 sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <Leaf className="h-3.5 w-3.5 text-[#E5A93C]" />
            Crop-first shopping · Seeds, protection, nutrition
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPinned className="h-3.5 w-3.5 text-[#E5A93C]" />
            Delivery across serviceable pin codes
          </span>
        </div>
      </Link>
    </section>
  );
}
