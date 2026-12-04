import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SectionHeader({
  title,
  href,
}: {
  title: string;
  href?: string;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4 border-b border-bh-border/70 pb-3 px-1">
      <div className="flex items-center gap-3">
        <span
          className="h-7 w-1.5 rounded-full bg-gradient-to-b from-bh-orange via-bh-green to-bh-green-deep"
          aria-hidden
        />
        <h2 className="text-xl font-bold tracking-tight text-bh-ink sm:text-2xl">
          {title}
        </h2>
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-bh-border bg-[#fffcf8] px-3.5 py-1.5 text-sm font-semibold text-bh-ink shadow-xs transition hover:border-bh-green hover:bg-bh-green hover:text-white"
        >
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
