import { BRAND_NAME } from "@/data/site";

export default function ServicesPage() {
  const items = [
    "Crop advisory",
    "Bulk order support",
    "Soil & spray guidance",
    "Seller onboarding",
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold text-bh-ink">{BRAND_NAME} Services</h1>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((i) => (
          <li
            key={i}
            className="rounded-xl border border-bh-border bg-[#fffcf8] px-4 py-5 text-sm font-semibold text-bh-ink"
          >
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
