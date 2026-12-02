import Link from "next/link";
import { BRAND_NAME, BRAND_TAGLINE } from "@/data/site";

type DemoLogoProps = {
  className?: string;
  height?: number;
  showWordmark?: boolean;
};

/** Temporary brand mark — replace when final logo arrives */
export default function DemoLogo({
  className = "",
  height = 36,
  showWordmark = true,
}: DemoLogoProps) {
  const iconSize = Math.round(height * 0.95);

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 no-underline ${className}`}
      aria-label={`${BRAND_NAME} Home`}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <defs>
          <linearGradient id="agriFarmLeaf" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E5A93C" />
            <stop offset="1" stopColor="#C85A32" />
          </linearGradient>
          <linearGradient id="agriFarmSeed" x1="22" y1="18" x2="30" y2="34" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F5D78A" />
            <stop offset="1" stopColor="#E5A93C" />
          </linearGradient>
          <linearGradient id="agriFarmBg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2C221E" />
            <stop offset="1" stopColor="#5C3A2C" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="14" fill="url(#agriFarmBg)" />
        <path
          d="M14 32c0-8 6.5-16 16-18-1.5 7-6 12.5-12 16.5 2.5-1 5-1.5 7.5-1.5 4.5 0 8.5 1.8 11.5 4.8C32 38 24 40 18 37c-2.5-1.2-4-3-4-5z"
          fill="url(#agriFarmLeaf)"
        />
        <path
          d="M28 14c4.5 2 7.5 6.5 8 12-5-.8-9.5-3.5-12-8 1.5.2 2.8.3 4 .3z"
          fill="#F0D59A"
          opacity="0.95"
        />
        <ellipse cx="26" cy="27" rx="4.2" ry="5.5" fill="url(#agriFarmSeed)" transform="rotate(-18 26 27)" />
        <circle cx="26" cy="26" r="1.4" fill="#FAF7F2" opacity="0.95" />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className="font-bold tracking-tight text-bh-ink"
            style={{ fontSize: Math.round(height * 0.48) }}
          >
            Agri<span className="text-bh-green">Farm</span>
          </span>
          <span
            className="mt-0.5 font-semibold uppercase tracking-[0.16em] text-bh-orange"
            style={{ fontSize: Math.max(8, Math.round(height * 0.22)) }}
          >
            {BRAND_TAGLINE}
          </span>
        </span>
      )}
    </Link>
  );
}
