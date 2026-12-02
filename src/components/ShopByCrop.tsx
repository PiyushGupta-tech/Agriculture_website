import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sprout } from "lucide-react";
import { crops } from "@/data/site";

export default function ShopByCrop() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:py-8">
      <div className="overflow-hidden rounded-[1.75rem] border border-bh-border/70 bg-[#fffcf8] shadow-[0_14px_36px_rgba(44,34,30,0.06)]">
        <div className="relative overflow-hidden border-b border-bh-border/60 bg-gradient-to-r from-[#fff4e8] via-[#fffcf8] to-[#eef7ea] px-4 py-5 sm:px-6">
          <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-bh-orange/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 left-1/3 h-32 w-32 rounded-full bg-bh-green/10 blur-2xl" />
          <div className="relative flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.16em] text-bh-green">
                <Sprout className="h-4 w-4 text-bh-orange" />
                Crop-wise shopping
              </p>
              <h2 className="mt-1 text-2xl font-bold text-bh-ink sm:text-3xl">Shop By Crop</h2>
              <p className="mt-1 max-w-xl text-sm text-bh-muted sm:text-base">
                Seeds and crop care curated for what you grow — from chilli to cotton.
              </p>
            </div>
            <Link
              href="/category/seeds"
              className="inline-flex w-fit items-center gap-2 rounded-2xl bg-bh-green px-4 py-2.5 text-sm font-bold text-white transition hover:bg-bh-green-dark"
            >
              Browse seeds
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="hide-scrollbar flex gap-3 overflow-x-auto px-4 py-5 sm:gap-4 sm:px-6">
          {crops.map((c) => (
            <Link
              key={c.slug}
              href="/category/seeds"
              className="group flex w-[104px] shrink-0 flex-col items-center gap-2.5 sm:w-[112px]"
            >
              <span className="relative h-[88px] w-[88px] overflow-hidden rounded-full bg-[#f3ebe2] shadow-[0_10px_24px_rgba(44,34,30,0.08)] ring-[3px] ring-[#f0e4d6] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_16px_32px_rgba(200,90,50,0.18)] group-hover:ring-bh-orange/45 sm:h-24 sm:w-24">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="96px"
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
                <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-black/25 via-transparent to-white/10" />
              </span>
              <span className="text-center text-sm font-semibold leading-tight text-bh-ink transition group-hover:text-bh-green">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
