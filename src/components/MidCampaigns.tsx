import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Megaphone, Sprout, Shield } from "lucide-react";
import { midWallpapers } from "@/data/site";

const meta = [
  {
    eyebrow: "Just landed",
    title: "New Arrivals Alert",
    blurb: "Fresh farming essentials for this season",
    Icon: Megaphone,
    accent: "from-[#C85A32] to-[#E5A93C]",
  },
  {
    eyebrow: "Seed store",
    title: "Pick the right seed",
    blurb: "Better genetics for better harvests",
    Icon: Sprout,
    accent: "from-[#2F6B3A] to-[#6FBF4A]",
  },
  {
    eyebrow: "Farm protection",
    title: "Durable tarpaulin",
    blurb: "Shield crops from rain & sun",
    Icon: Shield,
    accent: "from-[#1F5C2E] to-[#3F8F4A]",
  },
] as const;

export default function MidCampaigns() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <div className="mb-4 flex items-end justify-between gap-3 px-1">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-bh-green">
            Campaign wall
          </p>
          <h2 className="mt-1 text-2xl font-bold text-bh-ink sm:text-3xl">
            Fresh picks for the farm
          </h2>
        </div>
        <Link
          href="/category/offers"
          className="hidden text-sm font-bold text-bh-green hover:underline sm:inline"
        >
          View all offers
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {midWallpapers.map((w, i) => {
          const m = meta[i] || meta[0];
          return (
            <Link
              key={w.name}
              href={w.href}
              className="group relative overflow-hidden rounded-[1.5rem] border border-bh-border/70 bg-[#fffcf8] shadow-[0_12px_32px_rgba(44,34,30,0.08)] transition duration-300 hover:-translate-y-1 hover:border-bh-green/35 hover:shadow-[0_18px_40px_rgba(200,90,50,0.16)]"
            >
              <div className="relative aspect-[2/1] overflow-hidden bg-bh-soft">
                <Image
                  src={w.image}
                  alt={w.name}
                  fill
                  quality={100}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center transition duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/55 via-transparent to-transparent opacity-80" />
              </div>

              <div className="relative px-4 py-4">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${m.accent} px-2.5 py-1 text-[11px] font-bold text-white shadow-sm`}
                >
                  <m.Icon className="h-3.5 w-3.5" />
                  {m.eyebrow}
                </span>
                <h3 className="mt-2 text-lg font-bold text-bh-ink">{m.title}</h3>
                <p className="mt-1 text-sm text-bh-muted">{m.blurb}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-bh-green transition group-hover:gap-2.5">
                  Shop now
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
