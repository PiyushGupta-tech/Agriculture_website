import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Smartphone, Truck } from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";
import TrackOrderBox from "@/components/TrackOrderBox";
import ProductRail from "@/components/ProductRail";
import SectionHeader from "@/components/SectionHeader";
import HdBanner from "@/components/HdBanner";
import FeaturedCampaign from "@/components/FeaturedCampaign";
import SeedsSection from "@/components/SeedsSection";
import ChilliKitsSection from "@/components/ChilliKitsSection";
import CropCareBanner from "@/components/CropCareBanner";
import CropDoctorBanner from "@/components/CropDoctorBanner";
import MidCampaigns from "@/components/MidCampaigns";
import TrustMarkersBanner from "@/components/TrustMarkersBanner";
import ShopByCrop from "@/components/ShopByCrop";
import { getProductsBySection } from "@/data/products";
import {
  banners,
  brands,
  categories,
  exclusiveOffers,
  nutrients,
  pests,
  articles,
} from "@/data/site";

export default function HomePage() {
  const todaysOffer = getProductsBySection("todays-offer");
  const bestSelling = getProductsBySection("best-selling");
  const seeds = getProductsBySection("seeds");
  const growth = getProductsBySection("growth-regulators");
  const smart = getProductsBySection("smart-farming");
  const sprayers = getProductsBySection("sprayers");
  const featured = getProductsBySection("featured");

  return (
    <>
      <HeroCarousel />
      <TrackOrderBox />

      <section className="mx-auto max-w-7xl px-4 py-6">
        <SectionHeader title="Categories" href="/categories" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="group flex items-center gap-3 rounded-2xl border border-bh-border/80 bg-[#fffcf8] p-2.5 shadow-[0_6px_18px_rgba(44,34,30,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-bh-green/50 hover:shadow-[0_12px_24px_rgba(200,90,50,0.12)]"
            >
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-bh-soft ring-1 ring-bh-border/60">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  quality={90}
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="112px"
                />
              </span>
              <span className="line-clamp-2 text-sm font-semibold leading-snug text-bh-ink group-hover:text-bh-green">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <TrustMarkersBanner />

      <section className="mx-auto max-w-7xl px-4 py-5">
        <Link
          href="/category/offers"
          className="relative block aspect-[21/6] overflow-hidden rounded-2xl shadow-[0_12px_32px_rgba(44,34,30,0.1)] ring-1 ring-bh-border/60 sm:aspect-[21/5]"
        >
          <HdBanner
            src={banners.topProducts}
            alt="Trending products — ripening farm fields"
            fill
            quality={100}
            sizes="(max-width: 768px) 100vw, (max-width: 1400px) 100vw, 1600px"
            className="object-cover object-[center_42%]"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2C221E]/35 via-transparent to-[#2C221E]/15" />
          <span className="absolute bottom-3 left-4 rounded-full bg-black/45 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm sm:bottom-4 sm:left-5 sm:text-sm">
            Trending on the farm
          </span>
        </Link>
      </section>

      <ProductRail title="Featured for you" products={featured} href="/category/offers" />

      <ShopByCrop />

      <CropCareBanner />

      <ChilliKitsSection />

      <ProductRail title="Today’s Offer" products={todaysOffer} href="/category/offers" />

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-2 sm:grid-cols-2">
        <Link
          href="/category/offers"
          className="group relative flex min-h-[205px] flex-col justify-between overflow-hidden rounded-3xl border border-[#F0C25A]/35 bg-gradient-to-br from-[#1F1612] via-[#4A2518] to-[#C85A32] p-6 text-white shadow-[0_16px_38px_rgba(44,34,30,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(200,90,50,0.3)] sm:p-7"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#F0C25A]/30 blur-2xl transition duration-500 group-hover:scale-125"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-bh-orange/20 blur-2xl"
          />

          <div className="relative flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F0C25A] px-3 py-1 text-xs font-black italic uppercase tracking-[0.14em] text-[#2C221E] shadow-sm">
              <Smartphone className="h-3.5 w-3.5" />
              Flash App Deal
            </span>
            <span className="rounded-lg border-2 border-dashed border-[#F0C25A] bg-black/35 px-3 py-1 font-mono text-xs font-extrabold italic tracking-widest text-[#F0C25A]">
              CODE: APP100
            </span>
          </div>

          <div className="relative mt-5">
            <h3 className="text-3xl font-black italic uppercase leading-none tracking-tight text-white drop-shadow-sm sm:text-4xl">
              Flat <span className="text-[#F0C25A]">₹100 OFF</span>
            </h3>
            <p className="mt-2 max-w-md text-sm font-semibold italic leading-relaxed text-white/90">
              Instant savings on seeds, crop nutrition &amp; protection on orders above ₹999.
            </p>
          </div>

          <div className="relative mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-black italic uppercase tracking-wider text-[#2C221E] shadow-sm transition group-hover:bg-[#F0C25A]">
            <span>Claim Offer Now</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </Link>

        <Link
          href="/category/offers"
          className="group relative flex min-h-[205px] flex-col justify-between overflow-hidden rounded-3xl border-2 border-bh-orange/60 bg-gradient-to-br from-[#FFF9EC] via-[#F9E3B4] to-[#E5A93C] p-6 text-bh-ink shadow-[0_16px_38px_rgba(229,169,60,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(200,90,50,0.24)] sm:p-7"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute -bottom-12 -right-10 h-48 w-48 rounded-full bg-bh-green/20 blur-2xl transition duration-500 group-hover:scale-125"
          />

          <div className="relative flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#2C221E] px-3 py-1 text-xs font-black italic uppercase tracking-[0.14em] text-[#F0C25A] shadow-sm">
              <Truck className="h-3.5 w-3.5" />
              Zero Shipping Fee
            </span>
            <span className="rounded-full bg-[#2C221E]/10 px-3 py-1 text-xs font-extrabold italic uppercase tracking-wider text-[#2C221E]">
              18,000+ Pin Codes
            </span>
          </div>

          <div className="relative mt-5">
            <h3 className="text-3xl font-black italic uppercase leading-none tracking-tight text-[#2C221E] sm:text-4xl">
              Free <span className="text-bh-green">Delivery</span>
            </h3>
            <p className="mt-2 max-w-md text-sm font-semibold italic leading-relaxed text-[#2C221E]/85">
              Fast doorstep dispatch on prepaid farm orders with sealed, genuine packaging.
            </p>
          </div>

          <div className="relative mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#2C221E] px-4 py-1.5 text-xs font-black italic uppercase tracking-wider text-white shadow-sm transition group-hover:bg-bh-green">
            <span>Shop Eligible Deals</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </Link>
      </section>

      <FeaturedCampaign />

      <section className="mx-auto max-w-7xl px-4 py-6">
        <SectionHeader title="Shop by Pest & Disease" href="/category/crop-protection" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {pests.map((p) => (
            <Link
              key={p.name}
              href="/category/crop-protection"
              className="group flex items-center gap-3 rounded-2xl border border-bh-border/80 bg-[#fffcf8] p-2.5 shadow-[0_6px_18px_rgba(44,34,30,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-bh-orange/70 hover:shadow-[0_12px_24px_rgba(229,169,60,0.16)]"
            >
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-bh-soft transition group-hover:ring-bh-orange/60">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  quality={90}
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="96px"
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-bh-ink group-hover:text-bh-green">
                  {p.name}
                </span>
                <span className="block text-[11px] font-medium text-bh-muted">
                  View treatment
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CropDoctorBanner />

      <ProductRail title="Best Selling" products={bestSelling} href="/category/offers" />

      <section className="mx-auto max-w-7xl px-4 py-5">
        <SectionHeader title="Exclusive Offers" href="/category/offers" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {exclusiveOffers.map((o) => (
            <Link
              key={o.name}
              href="/category/offers"
              className="relative aspect-[16/9] overflow-hidden rounded-xl border border-bh-border"
            >
              <HdBanner
                src={o.image}
                alt={o.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </Link>
          ))}
        </div>
      </section>

      <SeedsSection products={seeds} />

      <MidCampaigns />

      <section className="mx-auto max-w-7xl px-4 py-6">
        <SectionHeader title="Trusted Brands" href="/brands" />
        <div className="rounded-3xl border border-bh-border/80 bg-[#fffcf8]/90 p-4 shadow-[0_10px_28px_rgba(44,34,30,0.05)] sm:p-5">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {brands.map((b) => (
              <Link
                key={b.slug}
                href={`/brand/${b.slug}`}
                className="group relative h-20 overflow-hidden rounded-2xl border border-bh-border/70 bg-white p-3 transition duration-200 hover:-translate-y-0.5 hover:border-bh-green/50 hover:shadow-md"
              >
                <Image
                  src={b.image}
                  alt={b.name}
                  fill
                  quality={90}
                  className="object-contain p-2.5 transition duration-300 group-hover:scale-105"
                  sizes="224px"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProductRail title="Growth Regulators" products={growth} href="/category/growth-regulators" />
      <ProductRail title="Smart Farming" products={smart} href="/category/equipments" />
      <ProductRail title="Sprayers" products={sprayers} href="/category/sprayers" />

      <section className="mx-auto max-w-7xl px-4 py-6">
        <SectionHeader title="Shop by Nutrient" href="/category/crop-nutrition" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {nutrients.map((n, idx) => (
            <Link
              key={n.slug}
              href="/category/crop-nutrition"
              className="group relative overflow-hidden rounded-2xl border border-bh-border/80 bg-[#fffcf8] px-4 py-5 shadow-[0_6px_18px_rgba(44,34,30,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-bh-green hover:bg-bh-green-deep"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-bh-orange via-bh-green to-bh-green-deep opacity-80" />
              <span className="block text-[11px] font-bold tracking-[0.14em] text-bh-orange">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="mt-1.5 block text-base font-bold text-bh-ink transition group-hover:text-white">
                {n.name}
              </span>
              <span className="mt-1 block text-xs font-medium text-bh-muted transition group-hover:text-white/75">
                Explore nutrition →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="pb-2">
        <CropCareBanner href="/category/crop-protection" />
      </div>

      <section className="mx-auto max-w-7xl px-4 py-6">
        <SectionHeader title="Field Guides & Articles" href="/blogs" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((a, idx) => (
            <Link
              key={a.slug}
              href={`/blogs/${a.slug}`}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-bh-border/80 bg-[#fffcf8] shadow-[0_8px_22px_rgba(44,34,30,0.06)] transition duration-200 hover:-translate-y-0.5 hover:border-bh-green/50 hover:shadow-[0_14px_30px_rgba(200,90,50,0.14)]"
            >
              <div className="relative flex h-28 flex-col justify-between bg-gradient-to-br from-bh-green-deep via-[#4a3226] to-bh-green p-4">
                <span className="inline-flex w-fit items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-bh-orange backdrop-blur-sm">
                  Agri Guide {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-xs font-medium text-white/75">
                  3 min read
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <p className="line-clamp-2 text-base font-semibold leading-snug text-bh-ink group-hover:text-bh-green">
                  {a.title}
                </p>
                <span className="mt-3 inline-flex items-center text-xs font-bold uppercase tracking-[0.1em] text-bh-green">
                  Read guide →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
