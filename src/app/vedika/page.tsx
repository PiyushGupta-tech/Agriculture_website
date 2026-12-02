import { BRAND_NAME, BRAND_PHONE } from "@/data/site";

export default function VedikaPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 text-center">
      <h1 className="text-2xl font-bold text-bh-ink">Vedika · Crop Advisory</h1>
      <p className="mt-3 text-sm leading-relaxed text-bh-muted">
        Get expert crop advice from {BRAND_NAME}. Ask about pests, diseases, nutrition and spray
        schedules — demo advisory hub.
      </p>
      <a
        href={`tel:${BRAND_PHONE.replace(/-/g, "")}`}
        className="mt-6 inline-block rounded-xl bg-bh-green px-5 py-3 text-sm font-bold text-white"
      >
        Call Agronomist · {BRAND_PHONE}
      </a>
    </div>
  );
}
