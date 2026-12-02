"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { heroBanners } from "@/data/site";

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % heroBanners.length);
    }, 5200);
    return () => clearInterval(t);
  }, []);

  const prev = () => setIndex((i) => (i - 1 + heroBanners.length) % heroBanners.length);
  const next = () => setIndex((i) => (i + 1) % heroBanners.length);

  return (
    <section className="relative mx-auto max-w-7xl px-4 pt-3">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-[#2C221E] shadow-[0_20px_50px_rgba(44,34,30,0.18)] ring-1 ring-white/60">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {heroBanners.map((b, i) => (
            <Link
              key={b.id}
              href={b.href}
              className="relative grid min-w-full grid-cols-1 items-center gap-0 sm:grid-cols-[1fr_minmax(280px,46%)]"
            >
              {/* Wallpaper + copy */}
              <div className="relative min-h-[220px] overflow-hidden sm:min-h-[300px] lg:min-h-[340px]">
                <Image
                  src={b.wallpaper}
                  alt=""
                  fill
                  priority={i === 0}
                  quality={90}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#2C221E]/90 via-[#2C221E]/55 to-[#2C221E]/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C221E]/50 to-transparent" />

                <div className="relative z-10 flex h-full flex-col justify-center px-5 py-8 text-white sm:px-10 sm:py-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F0C25A] sm:text-sm">
                    {b.eyebrow}
                  </p>
                  <h2 className="mt-2 max-w-md text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                    {b.title}
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-white/80 sm:text-base">
                    Campaign offers from trusted agri brands — available now on AgriFarm.
                  </p>
                  <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-[#C85A32] shadow-md">
                    Shop now
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>

              {/* Creative panel — frame is exact 3:2 like source art, image fills flush */}
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#1a1512] sm:rounded-none">
                <Image
                  src={b.image}
                  alt={b.alt}
                  fill
                  priority={i === 0}
                  quality={100}
                  sizes="(max-width: 768px) 100vw, 46vw"
                  className="object-cover object-center"
                />
                <span className="absolute bottom-3 left-3 z-10 rounded bg-black/50 px-2 py-0.5 text-[11px] font-medium text-white/90">
                  Ad
                </span>
              </div>
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-label="Previous slide"
          onClick={prev}
          className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/95 p-2.5 shadow-lg transition hover:bg-white"
        >
          <ChevronLeft className="h-5 w-5 text-[#2C221E]" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={next}
          className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/95 p-2.5 shadow-lg transition hover:bg-white"
        >
          <ChevronRight className="h-5 w-5 text-[#2C221E]" />
        </button>
      </div>

      <div className="mt-3 flex justify-center gap-1.5">
        {heroBanners.map((b, i) => (
          <button
            key={b.id}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === index ? "w-7 bg-bh-green" : "w-2.5 bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
