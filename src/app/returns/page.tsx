import { BadgeCheck, PackageX, RefreshCw, ShieldAlert } from "lucide-react";
import InfoPageShell, { ContentCard } from "@/components/InfoPageShell";
import { BRAND_NAME, BRAND_PHONE } from "@/data/site";

const steps = [
  {
    step: "01",
    title: "Report quickly",
    desc: "Tell us within 48 hours of delivery for damaged, wrong or incomplete orders.",
  },
  {
    step: "02",
    title: "Share proof",
    desc: "Order ID, pack photos and a short description help us resolve faster.",
  },
  {
    step: "03",
    title: "Resolution",
    desc: "Approved cases get replacement, store credit or refund as applicable.",
  },
];

export default function ReturnsPage() {
  return (
    <InfoPageShell
      eyebrow="Fair & clear"
      title="Return & Refund Policy"
      description={`${BRAND_NAME} stands behind genuine products. Here's how returns and refunds work for farm inputs — including important safety limits on opened agrochemicals.`}
      chips={[
        { icon: RefreshCw, label: "Easy reporting" },
        { icon: BadgeCheck, label: "Quality backed" },
        { icon: ShieldAlert, label: "Safety rules apply" },
      ]}
      cta={{ href: "/contact", label: "Start a return request" }}
    >
      <div className="grid gap-3 md:grid-cols-3">
        {steps.map((s) => (
          <div
            key={s.step}
            className="rounded-3xl border border-bh-border bg-[#fffcf8] p-5 shadow-sm"
          >
            <p className="text-sm font-bold text-bh-orange">{s.step}</p>
            <h2 className="mt-2 text-lg font-bold text-bh-ink">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-bh-muted">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ContentCard title="Eligible returns" icon={RefreshCw}>
          <ul className="list-disc space-y-2 pl-5">
            <li>Damaged packaging on arrival or transit leakage (report with photos)</li>
            <li>Wrong product or wrong pack size versus what you ordered</li>
            <li>Missing items from a multi-product / kit shipment</li>
            <li>Sealed products with manufacturing defects, subject to verification</li>
          </ul>
        </ContentCard>
        <ContentCard title="Not usually returnable" icon={PackageX}>
          <ul className="list-disc space-y-2 pl-5">
            <li>Opened or partially used agrochemicals and growth regulators</li>
            <li>Products returned after the reporting window without valid reason</li>
            <li>Change-of-mind returns after seals are broken</li>
            <li>Items damaged due to improper storage after delivery</li>
          </ul>
        </ContentCard>
        <ContentCard title="Refund timeline" icon={BadgeCheck}>
          <p>
            After approval (and pickup/receipt where required), refunds are initiated to the
            original payment method. Most refunds reflect within <strong>5–7 business days</strong>,
            depending on your bank or UPI provider.
          </p>
          <p>Cash-on-delivery refunds may be issued via UPI/bank transfer after verification.</p>
        </ContentCard>
        <ContentCard title="Need help now?" icon={ShieldAlert}>
          <p>
            Call{" "}
            <a
              href={`tel:${BRAND_PHONE.replace(/-/g, "")}`}
              className="font-semibold text-bh-green hover:underline"
            >
              {BRAND_PHONE}
            </a>{" "}
            or use Reach Us with your order ID. Keep invoices and unboxing photos ready for faster
            action.
          </p>
        </ContentCard>
      </div>
    </InfoPageShell>
  );
}
