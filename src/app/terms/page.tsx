import { FileText, Scale, ShoppingBag, TriangleAlert } from "lucide-react";
import InfoPageShell, { ContentCard } from "@/components/InfoPageShell";
import { BRAND_NAME } from "@/data/site";

export default function TermsPage() {
  return (
    <InfoPageShell
      eyebrow="Store rules"
      title="Terms of Service"
      description={`By using ${BRAND_NAME}, you agree to these terms for browsing, ordering and receiving agri products. This demo summary keeps expectations clear for farmers and buyers.`}
      chips={[
        { icon: Scale, label: "Fair use" },
        { icon: ShoppingBag, label: "Order terms" },
        { icon: FileText, label: "Clear policies" },
      ]}
      cta={{ href: "/privacy", label: "Read Privacy Policy" }}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <ContentCard title="Using the website" icon={FileText}>
          <p>
            You agree to provide accurate delivery and contact details, use the platform for lawful
            farming and personal/business purchase needs, and not misuse listings, pricing or
            support channels.
          </p>
          <p>
            Product images and descriptions are for guidance. Always follow the manufacturer label
            for dosage, crops, PHI and safety.
          </p>
        </ContentCard>
        <ContentCard title="Orders & pricing" icon={ShoppingBag}>
          <p>
            Prices shown include taxes where indicated and may change by pack size. An order is
            confirmed after successful checkout. We may cancel orders in case of stock issues,
            pricing errors or suspected fraud, with a refund where payment was collected.
          </p>
          <p>
            Offers, coupons and free-delivery promotions apply only as displayed and may have
            limits.
          </p>
        </ContentCard>
        <ContentCard title="Products & responsibility" icon={TriangleAlert}>
          <p>
            Agri inputs must be stored and used as per label instructions. {BRAND_NAME} is a retail
            platform; crop results depend on field conditions, weather and application practices
            outside our control.
          </p>
          <p>
            Restricted or prescription-style products (if any) may require additional confirmation
            before dispatch.
          </p>
        </ContentCard>
        <ContentCard title="Policy links" icon={Scale}>
          <p>
            Shipping timelines follow our Shipping/Delivery Policy. Damaged or incorrect deliveries
            follow the Return & Refund Policy. Personal data handling is covered in the Privacy
            Policy.
          </p>
          <p>
            We may update these terms for the demo storefront; continued use after updates means you
            accept the revised terms.
          </p>
        </ContentCard>
      </div>
    </InfoPageShell>
  );
}
