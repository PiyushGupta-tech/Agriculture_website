import Link from "next/link";

export default function SectionHeader({
  title,
  href,
}: {
  title: string;
  href?: string;
}) {
  return (
    <div className="mb-4 flex items-center justify-between px-1">
      <div className="flex items-center gap-2.5">
        <span
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-bh-green to-bh-orange text-sm font-bold text-white shadow-sm"
          aria-hidden
        >
          ›
        </span>
        <h2 className="text-xl font-bold text-bh-ink sm:text-2xl">{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className="text-base font-semibold text-bh-green hover:underline"
        >
          View All
        </Link>
      )}
    </div>
  );
}
