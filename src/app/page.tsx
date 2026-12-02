import Image from "next/image";
import Link from "next/link";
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
        <div className="hide-scrollbar -mx-1 flex gap-4 overflow-x-auto px-1 pb-2">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="flex w-[104px] shrink-0 flex-col items-center gap-2.5"
            >
              <span className="relative h-[88px] w-[88px] overflow-hidden rounded-2xl border border-bh-border bg-[#fffcf8] shadow-sm">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  quality={90}
                  className="object-cover"
                  sizes="176px"
                />
              </span>
              <span className="text-center text-sm font-medium leading-tight text-bh-ink">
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

      <section className="mx-auto grid max-w-7xl gap-3 px-4 sm:grid-cols-2">
        <Link
          href="/category/offers"
          className="relative aspect-[16/7] overflow-hidden rounded-xl border border-bh-border shadow-sm"
        >
          <HdBanner
            src={banners.app100}
            alt="App offer"
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        </Link>
        <Link
          href="/category/offers"
          className="relative aspect-[16/7] overflow-hidden rounded-xl border border-bh-border shadow-sm"
        >
          <HdBanner
            src={banners.freeDelivery}
            alt="Free delivery"
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 50vw"
          />
        </Link>
      </section>

      <FeaturedCampaign />

      <section className="mx-auto max-w-7xl px-4 py-6">
        <SectionHeader title="Shop by Pest & Disease" href="/category/crop-protection" />
        <div className="hide-scrollbar -mx-1 flex gap-4 overflow-x-auto px-1 pb-2">
          {pests.map((p) => (
            <Link
              key={p.name}
              href="/category/crop-protection"
              className="flex w-[100px] shrink-0 flex-col items-center gap-2.5"
            >
              <span className="relative h-20 w-20 overflow-hidden rounded-full border border-bh-border bg-[#fffcf8]">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  quality={90}
                  className="object-cover"
                  sizes="160px"
                />
              </span>
              <span className="text-center text-sm font-medium leading-tight text-bh-ink">
                {p.name}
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
        <SectionHeader title="Brands" href="/brands" />
        <div className="hide-scrollbar -mx-1 flex gap-4 overflow-x-auto px-1 pb-2">
          {brands.map((b) => (
            <Link
              key={b.slug}
              href={`/brand/${b.slug}`}
              className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-bh-border bg-[#fffcf8] p-2"
            >
              <Image
                src={b.image}
                alt={b.name}
                fill
                quality={90}
                className="object-contain p-2"
                sizes="224px"
              />
            </Link>
          ))}
        </div>
      </section>

      <ProductRail title="Growth Regulators" products={growth} href="/category/growth-regulators" />
      <ProductRail title="Smart Farming" products={smart} href="/category/equipments" />
      <ProductRail title="Sprayers" products={sprayers} href="/category/sprayers" />

      <section className="mx-auto max-w-7xl px-4 py-5">
        <SectionHeader title="Shop by Nutrient" href="/category/crop-nutrition" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {nutrients.map((n) => (
            <Link
              key={n.slug}
              href="/category/crop-nutrition"
              className="rounded-xl border border-bh-border bg-[#fffcf8] px-3 py-5 text-center text-base font-semibold text-bh-ink shadow-sm hover:border-bh-green"
            >
              {n.name}
            </Link>
          ))}
        </div>
      </section>

      <div className="pb-2">
        <CropCareBanner href="/category/crop-protection" />
      </div>

      <section className="mx-auto max-w-7xl px-4 py-5">
        <SectionHeader title="Articles" href="/blogs" />
        <div className="hide-scrollbar -mx-1 flex gap-3 overflow-x-auto px-1 pb-2">
          {articles.map((a) => (
            <Link
              key={a.slug}
              href={`/blogs/${a.slug}`}
              className="w-64 shrink-0 rounded-xl border border-bh-border bg-[#fffcf8] p-4 hover:border-bh-green"
            >
              <div className="mb-3 h-28 rounded-lg bg-gradient-to-br from-bh-green-deep via-bh-green to-bh-orange" />
              <p className="line-clamp-2 text-base font-medium text-bh-ink">{a.title}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
