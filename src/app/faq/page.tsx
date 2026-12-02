import {
  BadgePercent,
  HelpCircle,
  Package,
  RefreshCw,
  Truck,
} from "lucide-react";
import InfoPageShell from "@/components/InfoPageShell";
import { BRAND_NAME, BRAND_PHONE } from "@/data/site";

const groups = [
  {
    title: "Ordering & products",
    icon: Package,
    items: [
      {
        q: `How do I place an order on ${BRAND_NAME}?`,
        a: "Browse categories or search for a product, choose pack size, add to cart, then checkout with your delivery details and preferred payment method.",
      },
      {
        q: "Why does the price change when I select a different pack size?",
        a: "Each pack size has its own unit price. Larger packs are scaled from the base size (with a small bulk advantage where applicable), so the total updates instantly when you switch sizes.",
      },
      {
        q: "Are the products genuine?",
        a: `Yes. ${BRAND_NAME} lists agri inputs from trusted brands. Always follow the manufacturer label for dosage, safety and crop recommendations.`,
      },
    ],
  },
  {
    title: "Delivery & tracking",
    icon: Truck,
    items: [
      {
        q: "Where do you deliver?",
        a: "We aim to cover pin codes across India. Delivery timelines depend on your location, product type and courier partner capacity during peak farm seasons.",
      },
      {
        q: "How can I track my order?",
        a: "Use Track Order from the header with your mobile number, or check the Orders page after placing a purchase. You will also get updates on eligible shipments.",
      },
      {
        q: "Do you offer free delivery?",
        a: "Free delivery may apply on eligible offers and cart thresholds shown on the homepage and product pages. Final shipping charges (if any) appear at checkout.",
      },
    ],
  },
  {
    title: "Returns, refunds & offers",
    icon: RefreshCw,
    items: [
      {
        q: "Can I return a product?",
        a: "Damaged, incorrect or defective items can be reported quickly under our Return & Refund Policy. Opened agrochemicals may have restricted return eligibility for safety reasons.",
      },
      {
        q: "When will I get my refund?",
        a: "Once a return is approved and received (where pickup applies), refunds are typically processed to the original payment method within 5–7 business days.",
      },
      {
        q: "How do coupon and app offers work?",
        a: "Offer banners and app deals show eligible discounts. Apply the code at checkout when prompted. Some offers are first-order or app-only and cannot be combined.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <InfoPageShell
      eyebrow="Quick answers"
      title="FAQ"
      description={`Common questions about shopping, delivery, returns and offers on ${BRAND_NAME} — so you can get back to the farm faster.`}
      chips={[
        { icon: HelpCircle, label: "Orders" },
        { icon: Truck, label: "Delivery" },
        { icon: BadgePercent, label: "Offers" },
      ]}
      cta={{ href: "/contact", label: "Still need help?" }}
    >
      <div className="space-y-6">
        {groups.map((group) => (
          <section
            key={group.title}
            className="rounded-3xl border border-bh-border/80 bg-[#fffcf8] p-5 shadow-[0_10px_28px_rgba(44,34,30,0.05)] sm:p-6"
          >
            <h2 className="flex items-center gap-2 text-xl font-bold text-bh-ink">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-bh-soft text-bh-green">
                <group.icon className="h-4 w-4" />
              </span>
              {group.title}
            </h2>
            <div className="mt-4 space-y-3">
              {group.items.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-bh-border bg-white px-4 py-3 open:shadow-sm"
                >
                  <summary className="cursor-pointer list-none text-sm font-semibold text-bh-ink marker:content-none sm:text-base">
                    <span className="flex items-start justify-between gap-3">
                      {item.q}
                      <span className="mt-0.5 text-bh-muted transition group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-bh-muted sm:text-base">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-bh-muted">
        Prefer talking to someone? Call{" "}
        <a
          href={`tel:${BRAND_PHONE.replace(/-/g, "")}`}
          className="font-semibold text-bh-green hover:underline"
        >
          {BRAND_PHONE}
        </a>{" "}
        or visit Reach Us.
      </p>
    </InfoPageShell>
  );
}
