import Image from "next/image";
import Link from "next/link";
import { chilliKits, promoAds } from "@/data/site";
import SectionHeader from "@/components/SectionHeader";
import HdBanner from "@/components/HdBanner";

export default function ChilliKitsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <div className="overflow-hidden rounded-[1.75rem] border border-bh-border/70 bg-[#fffcf8] shadow-[0_14px_36px_rgba(44,34,30,0.06)]">
        <div className="border-b border-bh-border/60 bg-gradient-to-r from-[#fff7ef] via-[#fffcf8] to-[#f3f8ef] px-4 py-4 sm:px-6">
          <SectionHeader
            title="Chilli Pest & Disease Control Kits"
            href="/category/crop-protection"
          />
          <p className="-mt-2 mb-1 max-w-2xl text-sm text-bh-muted sm:text-base">
            Ready-to-use crop kits for flower drop, heat stress, thrips, mites, and leaf curl —
            priced for the season.
          </p>
        </div>

        <div className="hide-scrollbar flex gap-4 overflow-x-auto px-4 py-5 sm:px-6">
          {chilliKits.map((kit) => (
            <article
              key={kit.name}
              className="group flex w-[260px] shrink-0 flex-col overflow-hidden rounded-2xl border border-bh-border/80 bg-white shadow-[0_8px_24px_rgba(44,34,30,0.06)] transition duration-300 hover:-translate-y-1 hover:border-bh-green/40 hover:shadow-[0_16px_36px_rgba(200,90,50,0.14)] sm:w-[280px]"
            >
              <Link
                href={kit.href}
                className="relative block aspect-[4/3] overflow-hidden bg-gradient-to-b from-[#f7f3ec] to-white"
              >
                <Image
                  src={kit.image}
                  alt={kit.name}
                  fill
                  quality={100}
                  sizes="280px"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-md bg-bh-red px-2 py-1 text-[11px] font-bold text-white shadow-sm">
                  {kit.discount}% OFF
                </span>
              </Link>

              <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-3">
                <Link href={kit.href}>
                  <h3 className="line-clamp-2 min-h-[2.75rem] text-[15px] font-bold leading-snug text-bh-ink hover:text-bh-green">
                    {kit.name}
                  </h3>
                </Link>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {kit.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#2f6b3a] px-2.5 py-1 text-[11px] font-semibold text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold text-bh-ink">₹{kit.price}</span>
                      <span className="text-sm text-bh-muted line-through">₹{kit.mrp}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-[#2f6b3a]">
                      {kit.discount}% off
                    </p>
                  </div>
                  <Link
                    href={kit.href}
                    className="rounded-lg bg-[#1f5c2e] px-3.5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#174823]"
                  >
                    Buy Kit
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Promo strip under kits */}
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {promoAds.map((ad, i) => (
          <Link
            key={ad.name}
            href={ad.href}
            className={`group relative aspect-[16/10] overflow-hidden rounded-2xl border border-bh-border/70 shadow-[0_10px_28px_rgba(44,34,30,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(200,90,50,0.14)] ${
              i === 0
                ? "bg-[#F6E27A]"
                : i === 1
                  ? "bg-[#D8ECFA]"
                  : "bg-[#C8E86A]"
            }`}
          >
            <HdBanner
              src={ad.image}
              alt={ad.name}
              fill
              quality={100}
              className={
                i === 0 || i === 2
                  ? "object-contain object-center p-2 transition duration-300 group-hover:scale-[1.03]"
                  : "object-cover object-center transition duration-300 group-hover:scale-[1.03]"
              }
              sizes="(max-width: 640px) 100vw, 33vw"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent px-3 py-3 text-sm font-bold text-white">
              {ad.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
