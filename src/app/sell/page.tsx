import { BadgeIndianRupee, Package, Store, Truck } from "lucide-react";
import InfoPageShell, { ContentCard } from "@/components/InfoPageShell";
import { BRAND_NAME, BRAND_PHONE } from "@/data/site";

export default function SellPage() {
  return (
    <InfoPageShell
      eyebrow="Partner with us"
      title={`Sell on ${BRAND_NAME}`}
      description={`List your agri brand on ${BRAND_NAME} and reach farmers across India with trusted packaging, verified listings, and reliable dispatch support.`}
      chips={[
        { icon: Store, label: "Seller onboarding" },
        { icon: Package, label: "Catalog listing" },
        { icon: Truck, label: "Pan-India reach" },
      ]}
      cta={{ href: "/contact", label: "Start selling" }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <ContentCard title="Why sell with us" icon={BadgeIndianRupee}>
          <p>
            Get discovered by active farm buyers looking for seeds, crop protection,
            nutrition, and equipment — with clear pricing and honest product pages.
          </p>
          <p>
            Our team helps with listing quality, pack-size clarity, and order
            coordination so your brand stays reliable in every region we serve.
          </p>
        </ContentCard>
        <ContentCard title="How onboarding works" icon={Store}>
          <p>1. Share your brand details and product list with our team.</p>
          <p>2. We verify documents, packaging, and catalog information.</p>
          <p>3. Your products go live with support for orders and returns.</p>
          <p className="font-semibold text-bh-ink">
            Prefer a call? Reach us at {BRAND_PHONE}.
          </p>
        </ContentCard>
      </div>
    </InfoPageShell>
  );
}
