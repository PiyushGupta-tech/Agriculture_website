import Link from "next/link";
import { BRAND_NAME, BRAND_TAGLINE } from "@/data/site";

type DemoLogoProps = {
  className?: string;
  height?: number;
  showWordmark?: boolean;
};

/**
 * AgriFarm wordmark — bold lowercase logotype with a leaf sprouting
 * from the "i" (the leaf replaces the dot). Solid fills only so duplicate
 * instances in the header never depend on shared SVG gradient ids.
 */
export default function DemoLogo({
  className = "",
  height = 36,
  showWordmark = true,
}: DemoLogoProps) {
  const fontSize = Math.round(height * 0.62);
  const tagSize = Math.max(8, Math.round(height * 0.2));

  return (
    <Link
      href="/"
      className={`group inline-flex items-center no-underline ${className}`}
      aria-label={`${BRAND_NAME} Home`}
    >
      {showWordmark && (
        <span className="inline-flex flex-col leading-none">
          <span
            className="relative inline-flex items-baseline font-extrabold lowercase tracking-[-0.04em] transition-transform duration-300 group-hover:-translate-y-px"
            style={{ fontSize }}
          >
            <span className="text-bh-ink">agr</span>
            <span className="relative inline-block text-bh-ink">
              ı
              {/* Leaf replaces the dot of the "i" */}
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="absolute left-1/2 -translate-x-1/2 transition-transform duration-500 group-hover:-rotate-12"
                style={{ width: "0.62em", height: "0.62em", top: "-0.42em" }}
              >
                <path d="M3 21C3 11 9 4 21 3c-1 12-8 18-18 18z" fill="#5E9E3A" />
                <path d="M3 21C8 15 12 11 16 8" stroke="#E5A93C" strokeWidth="1.6" strokeLinecap="round" fill="none" />
              </svg>
            </span>
            <span className="text-bh-green">farm</span>
          </span>

          <span
            className="mt-1 flex items-center gap-1.5 font-semibold uppercase tracking-[0.22em] text-bh-muted"
            style={{ fontSize: tagSize }}
          >
            <span aria-hidden className="h-px w-2.5 bg-bh-orange" />
            {BRAND_TAGLINE}
            <span aria-hidden className="h-px w-2.5 bg-bh-orange" />
          </span>
        </span>
      )}
    </Link>
  );
}
