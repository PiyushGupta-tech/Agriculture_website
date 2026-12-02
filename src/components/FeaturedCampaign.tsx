import Link from "next/link";
import { ArrowRight, Gift, ShieldCheck, Sparkles, Truck } from "lucide-react";
import HdBanner from "@/components/HdBanner";
import TrustTipsStrip from "@/components/TrustTipsStrip";
import { banners } from "@/data/site";

export default function FeaturedCampaign() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5">
      <div className="mb-3 flex items-end justify-between gap-3 px-1">
        <div>
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.16em] text-bh-green">
            <Sparkles className="h-4 w-4 text-bh-orange" />
            Mega offer zone
          </p>
          <h2 className="mt-1 text-xl font-bold text-bh-ink sm:text-2xl">
            Buy 1 Get 1 · Hot farm deals
          </h2>
        </div>
        <Link
          href="/category/offers"
          className="hidden text-base font-semibold text-bh-green hover:underline sm:inline"
        >
          View all offers
        </Link>
      </div>

      <Link
        href="/category/offers"
        className="group relative block overflow-hidden rounded-3xl border border-bh-border/80 shadow-[0_18px_50px_rgba(44,34,30,0.12)] ring-1 ring-white/60"
      >
        <div className="relative aspect-[16/7] w-full overflow-hidden bg-[#3a2a18] sm:aspect-[21/8]">
          {/* Golden wheat field wallpaper */}
          <HdBanner
            src={banners.bogoWheat}
            alt="Golden wheat field Buy 1 Get 1 campaign"
            fill
            priority
            className="object-cover object-[center_40%] transition duration-700 group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, 1400px"
          />

          {/* Keep wheat visible — darken only the copy side */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a120c]/88 via-[#2C221E]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a120c]/55 via-transparent to-[#E5A93C]/15" />

          {/* Giant watermark text */}
          <p
            aria-hidden
            className="pointer-events-none absolute -right-4 top-1/2 hidden -translate-y-1/2 select-none text-[7rem] font-black leading-none tracking-tighter text-white/[0.07] sm:block lg:text-[9rem]"
          >
            B1G1
          </p>

          {/* Floating BOGO badge wallpaper card */}
          <div className="pointer-events-none absolute right-4 top-4 hidden w-44 rotate-3 overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br from-bh-orange via-[#F0C25A] to-[#C85A32] p-4 shadow-2xl sm:right-8 sm:top-8 sm:block lg:w-52">
            <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-white/20" />
            <div className="absolute -bottom-8 -left-4 h-24 w-24 rounded-full bg-[#2C221E]/15" />
            <p className="relative text-xs font-bold uppercase tracking-[0.2em] text-bh-ink/80">
              Offer
            </p>
            <p className="relative mt-1 text-3xl font-black leading-none text-bh-ink lg:text-4xl">
              BUY 1
            </p>
            <p className="relative mt-1 text-3xl font-black leading-none text-white lg:text-4xl">
              GET 1
            </p>
            <p className="relative mt-2 inline-flex rounded-full bg-bh-ink px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-bh-orange">
              Free · Selected packs
            </p>
          </div>

          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-5 sm:justify-center sm:p-8 lg:p-10">
            <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-bh-orange px-3.5 py-1.5 text-xs font-bold text-bh-ink shadow-md sm:text-sm">
              <Gift className="h-4 w-4" />
              Buy 1 Get 1 wallpaper deal
            </span>

            <h3 className="max-w-xl text-2xl font-bold leading-tight text-white drop-shadow sm:text-3xl lg:text-4xl">
              Buy 1 Get 1 on selected
              <span className="block text-bh-orange"> crop nutrition essentials</span>
            </h3>

            <p className="mt-2 max-w-md text-sm text-white/90 sm:text-base">
              Add eligible products to cart — second pack free. Genuine brands · Limited stock.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-bh-green shadow-lg transition group-hover:gap-3">
                Grab Buy 1 Get 1
                <ArrowRight className="h-4 w-4" />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-2xl border border-white/30 bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white backdrop-blur sm:text-sm">
                <Truck className="h-4 w-4 text-bh-orange" />
                Free delivery eligible
              </span>
            </div>
          </div>
        </div>

        <TrustTipsStrip
          items={[
            { title: "Buy 1 Get 1", desc: "Auto applied on eligible SKUs", Icon: Gift },
            { title: "Verified sellers", desc: "100% genuine agri inputs", Icon: ShieldCheck },
            { title: "Fast dispatch", desc: "Ships across 95%+ pincodes", Icon: Truck },
          ]}
        />
      </Link>
    </section>
  );
}
