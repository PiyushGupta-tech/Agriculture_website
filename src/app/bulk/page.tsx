import { Boxes, ClipboardList, PhoneCall, ShieldCheck } from "lucide-react";
import InfoPageShell, { ContentCard } from "@/components/InfoPageShell";
import { BRAND_NAME, BRAND_PHONE } from "@/data/site";

export default function BulkPage() {
  return (
    <InfoPageShell
      eyebrow="Volume buying"
      title="Bulk Order Inquiries"
      description={`Need larger pack sizes or multi-product farm orders? ${BRAND_NAME} supports dealers, FPOs, and growers with dedicated bulk pricing and dispatch planning.`}
      chips={[
        { icon: Boxes, label: "Dealer & FPO orders" },
        { icon: ClipboardList, label: "Custom quotes" },
        { icon: ShieldCheck, label: "Genuine supply" },
      ]}
      cta={{
        href: `tel:${BRAND_PHONE.replace(/-/g, "")}`,
        label: `Call ${BRAND_PHONE}`,
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <ContentCard title="What we can quote" icon={Boxes}>
          <p>
            Seeds, crop nutrition, crop protection, growth regulators, sprayers,
            and farm implements — quoted by pack size and delivery pin code.
          </p>
          <p>
            Share crop type, quantity, preferred brands, and delivery window for a
            faster response.
          </p>
        </ContentCard>
        <ContentCard title="Request a bulk quote" icon={PhoneCall}>
          <p>1. Call or message us with your product list and quantities.</p>
          <p>2. Our team confirms availability and landed pricing.</p>
          <p>3. We schedule sealed dispatch with tracking support.</p>
          <p className="font-semibold text-bh-ink">
            Missed call to order: {BRAND_PHONE}
          </p>
        </ContentCard>
      </div>
    </InfoPageShell>
  );
}
