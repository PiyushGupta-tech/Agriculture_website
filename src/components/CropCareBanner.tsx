import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";
import { banners } from "@/data/site";

export default function CropCareBanner({
  href = "/category/crop-nutrition",
}: {
  href?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4">
      <Link
        href={href}
        className="group relative flex min-h-[148px] items-stretch overflow-hidden rounded-3xl border border-bh-border/80 shadow-[0_14px_36px_rgba(44,34,30,0.1)] ring-1 ring-white/50 sm:min-h-[168px]"
      >
        <Image
          src={banners.cropCareLocal}
          alt="Healthy crop rows ready for weekly care guidance"
          fill
          sizes="(max-width: 768px) 100vw, 1400px"
          className="object-cover object-center transition duration-700 group-hover:scale-[1.03]"
          quality={95}
        />

        {/* Harvest wash — keep rows visible on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a140f]/88 via-[#2C221E]/55 to-[#1a140f]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a140f]/50 via-transparent to-transparent" />

        <div className="relative z-10 flex w-full flex-col justify-center gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8 lg:px-10">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-bh-orange">
              <Leaf className="h-3.5 w-3.5" />
              Field guidance
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Crop Care
            </h2>
            <p className="mt-1.5 text-sm text-white/85 sm:text-base">
              Weekly crop-wise care recommendations from agronomy experts.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-bh-ink shadow-lg transition group-hover:gap-3">
            Explore care
            <ArrowRight className="h-4 w-4 text-bh-green" />
          </span>
        </div>
      </Link>
    </section>
  );
}
