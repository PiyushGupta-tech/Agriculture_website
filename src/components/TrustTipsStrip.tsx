import type { ComponentType } from "react";
import { ShieldCheck } from "lucide-react";

export type TrustTip = {
  title: string;
  desc: string;
  Icon?: ComponentType<{ className?: string }>;
};

/**
 * Professional 3-up trust / proof strip used under category rails & campaigns.
 */
export default function TrustTipsStrip({
  items,
  tone = "cream",
}: {
  items: TrustTip[];
  tone?: "cream" | "ink";
}) {
  const isInk = tone === "ink";

  return (
    <div
      className={
        isInk
          ? "grid gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3"
          : "grid gap-px border-t border-bh-border bg-bh-border/80 sm:grid-cols-3"
      }
    >
      {items.map((item, index) => {
        const Icon = item.Icon || ShieldCheck;
        return (
          <div
            key={item.title}
            className={
              isInk
                ? "flex items-start gap-3.5 bg-[#2C221E]/55 px-4 py-4 backdrop-blur-sm sm:px-5"
                : "relative flex items-start gap-3.5 bg-gradient-to-br from-[#fffcf8] via-[#fffcf8] to-[#f7f0e6] px-4 py-4 sm:px-5"
            }
          >
            {!isInk && (
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bh-orange/35 to-transparent"
              />
            )}

            <span
              className={
                isInk
                  ? "flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-bh-orange to-bh-green text-bh-ink shadow-md"
                  : "relative flex h-11 w-11 shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl bg-bh-green-deep text-bh-orange shadow-[0_8px_18px_rgba(44,34,30,0.18)] ring-1 ring-bh-orange/30"
              }
            >
              <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(229,169,60,0.35),transparent_60%)]" />
              <Icon className="relative h-4.5 w-4.5 h-[18px] w-[18px]" />
            </span>

            <div className="min-w-0 pt-0.5">
              <p
                className={
                  isInk
                    ? "text-[11px] font-semibold uppercase tracking-[0.14em] text-bh-orange/90"
                    : "text-[11px] font-semibold uppercase tracking-[0.14em] text-bh-muted"
                }
              >
                {String(index + 1).padStart(2, "0")}
              </p>
              <p
                className={
                  isInk
                    ? "mt-0.5 text-sm font-bold text-white sm:text-[15px]"
                    : "mt-0.5 text-sm font-bold text-bh-ink sm:text-[15px]"
                }
              >
                {item.title}
              </p>
              <p
                className={
                  isInk
                    ? "mt-0.5 text-xs leading-snug text-white/75 sm:text-sm"
                    : "mt-0.5 text-xs leading-snug text-bh-muted sm:text-sm"
                }
              >
                {item.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
