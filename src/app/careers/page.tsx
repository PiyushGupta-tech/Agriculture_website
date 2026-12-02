import Link from "next/link";
import {
  Briefcase,
  HeartHandshake,
  Leaf,
  MapPin,
  Rocket,
  Users,
} from "lucide-react";
import InfoPageShell, { ContentCard } from "@/components/InfoPageShell";
import { BRAND_NAME } from "@/data/site";

const openings = [
  {
    role: "Agronomy Content Associate",
    type: "Full-time · Hybrid",
    loc: "Bangalore",
    blurb: "Turn crop science into clear product guides, kits and farmer-facing tips.",
  },
  {
    role: "Customer Success Executive",
    type: "Full-time · On-site / Remote",
    loc: "Bangalore / Remote",
    blurb: "Help farmers with orders, product fit and delivery questions over call and chat.",
  },
  {
    role: "Category Merchandiser – Seeds & Nutrition",
    type: "Full-time · Hybrid",
    loc: "Bangalore",
    blurb: "Curate listings, packs and seasonal campaigns across seeds and crop nutrition.",
  },
  {
    role: "Frontend Engineer (Next.js)",
    type: "Full-time · Remote-friendly",
    loc: "India",
    blurb: "Build fast shopping experiences for farmers on web — performance, UX and reliability.",
  },
];

const values = [
  {
    icon: Leaf,
    title: "Farm empathy",
    desc: "We design for seasonal urgency, pack clarity and honest product information.",
  },
  {
    icon: Users,
    title: "Team ownership",
    desc: "Small teams, clear goals, and room to improve the farmer journey end to end.",
  },
  {
    icon: Rocket,
    title: "Build & ship",
    desc: "Ship useful features weekly — offers, kits, tracking and content that reduce friction.",
  },
];

export default function CareersPage() {
  return (
    <InfoPageShell
      eyebrow="Work with us"
      title="Careers"
      description={`Join ${BRAND_NAME} and help build India's favourite place to buy farm inputs online — product, support, content and engineering roles open for people who care about agriculture.`}
      chips={[
        { icon: Briefcase, label: "Open roles" },
        { icon: HeartHandshake, label: "Farmer impact" },
        { icon: MapPin, label: "Bangalore + remote" },
      ]}
      cta={{ href: "/contact", label: "Send your profile" }}
    >
      <div className="grid gap-4 md:grid-cols-3">
        {values.map((v) => (
          <div
            key={v.title}
            className="rounded-3xl border border-bh-border/80 bg-[#fffcf8] p-5 shadow-[0_10px_28px_rgba(44,34,30,0.05)]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-bh-green to-bh-orange text-white">
              <v.icon className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-lg font-bold text-bh-ink">{v.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-bh-muted">{v.desc}</p>
          </div>
        ))}
      </div>

      <section className="mt-6">
        <div className="mb-4 flex items-end justify-between gap-3 px-1">
          <div>
            <h2 className="text-2xl font-bold text-bh-ink">Open positions</h2>
            <p className="mt-1 text-sm text-bh-muted">Demo listings — update with live openings anytime.</p>
          </div>
        </div>
        <div className="grid gap-3 lg:grid-cols-2">
          {openings.map((job) => (
            <article
              key={job.role}
              className="rounded-3xl border border-bh-border bg-white p-5 shadow-sm transition hover:border-bh-green/40 hover:shadow-[0_12px_28px_rgba(200,90,50,0.1)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-lg font-bold text-bh-ink">{job.role}</h3>
                <span className="rounded-full bg-bh-soft px-2.5 py-1 text-[11px] font-bold text-bh-green">
                  Hiring
                </span>
              </div>
              <p className="mt-2 text-sm text-bh-muted">
                {job.type}
                <span className="mx-1.5 text-bh-border">·</span>
                {job.loc}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-bh-ink/80">{job.blurb}</p>
              <Link
                href="/contact"
                className="mt-4 inline-flex text-sm font-bold text-bh-green hover:underline"
              >
                Apply via Reach Us →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-6">
        <ContentCard title="How to apply" icon={Briefcase}>
          <p>
            Email your CV and a short note on why you want to work in agri-commerce to{" "}
            <span className="font-semibold text-bh-ink">careers@agrifarm.demo</span>, or use the
            Reach Us form with topic “Partnership / careers”.
          </p>
          <p>
            Mention the role title in the subject line. We review applications on a rolling basis
            and reply to shortlisted candidates.
          </p>
        </ContentCard>
      </div>
    </InfoPageShell>
  );
}
