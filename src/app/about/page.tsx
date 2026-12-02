import Link from "next/link";
import {
  BadgeCheck,
  Leaf,
  MapPinned,
  Sprout,
  Target,
  Users,
} from "lucide-react";
import InfoPageShell, { ContentCard } from "@/components/InfoPageShell";
import { BRAND_NAME, stats } from "@/data/site";

const pillars = [
  {
    icon: BadgeCheck,
    title: "Genuine agri inputs",
    desc: "Seeds, crop protection, nutrition and equipment from verified brands farmers already trust.",
  },
  {
    icon: Sprout,
    title: "Crop-first shopping",
    desc: "Browse by crop, pest, nutrient need or kit — built around real farm decisions, not just catalogues.",
  },
  {
    icon: Users,
    title: "Farmer support",
    desc: "Order help, product guidance and delivery updates so you spend less time chasing answers.",
  },
];

export default function AboutPage() {
  return (
    <InfoPageShell
      eyebrow={`${BRAND_NAME} story`}
      title="About Us"
      description={`${BRAND_NAME} is a harvest-ready farm store helping Indian farmers buy quality agri inputs online — with trusted brands, clear pricing and dependable delivery.`}
      chips={[
        { icon: Leaf, label: "Farmer-first" },
        { icon: Target, label: "Quality focus" },
        { icon: MapPinned, label: "Pan-India reach" },
      ]}
      cta={{ href: "/category/offers", label: "Shop today's offers" }}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {pillars.map((p) => (
          <div
            key={p.title}
            className="rounded-3xl border border-bh-border/80 bg-[#fffcf8] p-5 shadow-[0_10px_28px_rgba(44,34,30,0.05)]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-bh-green to-bh-orange text-white">
              <p.icon className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-lg font-bold text-bh-ink">{p.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-bh-muted">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-3xl border border-bh-border bg-white px-5 py-5 text-center shadow-sm"
          >
            <p className="text-3xl font-bold text-bh-green">{s.value}</p>
            <p className="mt-1 text-sm font-medium text-bh-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ContentCard title="What we stand for" icon={Target}>
          <p>
            Farming decisions are seasonal and high-stakes. {BRAND_NAME} exists to make buying
            inputs simpler — honest listings, useful product detail, and support that understands
            crops, pests and field timing.
          </p>
          <p>
            From hybrid seeds and crop kits to nutrition and sprayers, we organise the store the
            way farmers think: by problem, crop and outcome.
          </p>
        </ContentCard>
        <ContentCard title="How we help on every order" icon={Leaf}>
          <ul className="list-disc space-y-2 pl-5">
            <li>Clear pack sizes with price updates as you choose variants</li>
            <li>Trusted brand pages and category kits for common crop issues</li>
            <li>Cart, wishlist, checkout and order tracking in one flow</li>
            <li>Policies written for farm purchases — returns, shipping and support</li>
          </ul>
          <p className="pt-2">
            Looking for something specific?{" "}
            <Link href="/contact" className="font-semibold text-bh-green hover:underline">
              Reach our team
            </Link>{" "}
            or explore{" "}
            <Link href="/brands" className="font-semibold text-bh-green hover:underline">
              brands
            </Link>
            .
          </p>
        </ContentCard>
      </div>
    </InfoPageShell>
  );
}
