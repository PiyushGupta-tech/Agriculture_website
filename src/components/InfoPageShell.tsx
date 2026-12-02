import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { BRAND_NAME } from "@/data/site";

export type InfoChip = {
  icon: ComponentType<{ className?: string }>;
  label: string;
};

export default function InfoPageShell({
  eyebrow,
  title,
  description,
  chips,
  children,
  cta,
}: {
  eyebrow: string;
  title: string;
  description: string;
  chips?: InfoChip[];
  children: ReactNode;
  cta?: { href: string; label: string };
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <nav className="mb-4 text-sm text-bh-muted">
        <Link href="/" className="hover:text-bh-green">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="font-medium text-bh-ink">{title}</span>
      </nav>

      <div className="relative mb-8 overflow-hidden rounded-3xl bg-brand-gradient p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full bg-bh-orange/30 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/4 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-bh-trust">
              {eyebrow}
            </p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h1>
            <p className="mt-2 max-w-2xl text-base text-white/85">{description}</p>
            {chips && chips.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {chips.map((chip) => (
                  <span
                    key={chip.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium backdrop-blur"
                  >
                    <chip.icon className="h-3.5 w-3.5 text-bh-orange" />
                    {chip.label}
                  </span>
                ))}
              </div>
            )}
          </div>
          {cta &&
            (cta.href.startsWith("tel:") || cta.href.startsWith("mailto:") ? (
              <a
                href={cta.href}
                className="inline-flex w-fit items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-bh-green shadow-lg transition hover:gap-3"
              >
                {cta.label}
                <ArrowRight className="h-4 w-4" />
              </a>
            ) : (
              <Link
                href={cta.href}
                className="inline-flex w-fit items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-bh-green shadow-lg transition hover:gap-3"
              >
                {cta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
        </div>
      </div>

      {children}

      <div className="mt-10 overflow-hidden rounded-3xl border border-bh-border bg-gradient-to-r from-bh-soft via-[#fffcf8] to-bh-orange/15 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-bh-green">
              Need help?
            </p>
            <h2 className="mt-1 text-2xl font-bold text-bh-ink">Talk to the {BRAND_NAME} team</h2>
            <p className="mt-1 max-w-xl text-sm text-bh-muted sm:text-base">
              Crop advice, order support, returns, and delivery questions — we are here for farmers
              every day.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-2xl bg-bh-green px-5 py-3 text-sm font-bold text-white transition hover:bg-bh-green-dark"
            >
              Reach Us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 rounded-2xl border border-bh-border bg-white px-5 py-3 text-sm font-bold text-bh-ink transition hover:border-bh-green"
            >
              Browse FAQ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContentCard({
  title,
  children,
  icon: Icon,
}: {
  title: string;
  children: ReactNode;
  icon?: ComponentType<{ className?: string }>;
}) {
  return (
    <section className="rounded-3xl border border-bh-border/80 bg-[#fffcf8] p-5 shadow-[0_10px_28px_rgba(44,34,30,0.05)] sm:p-6">
      <h2 className="flex items-center gap-2 text-xl font-bold text-bh-ink">
        {Icon && (
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-bh-soft text-bh-green">
            <Icon className="h-4 w-4" />
          </span>
        )}
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-bh-muted sm:text-base">
        {children}
      </div>
    </section>
  );
}
