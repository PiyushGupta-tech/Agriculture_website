"use client";

import { MessageCircle } from "lucide-react";
import { BRAND_PHONE } from "@/data/site";

export default function FloatingHelp() {
  return (
    <a
      href={`tel:${BRAND_PHONE.replace(/-/g, "")}`}
      aria-label="Call support"
      className="fixed bottom-24 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-bh-green text-white shadow-lg shadow-[rgba(200,90,50,0.35)] transition hover:scale-105 lg:bottom-6"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
