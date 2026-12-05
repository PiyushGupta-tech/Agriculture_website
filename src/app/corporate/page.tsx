import { Building2, Handshake, Leaf, Target } from "lucide-react";
import InfoPageShell, { ContentCard } from "@/components/InfoPageShell";
import { BRAND_NAME } from "@/data/site";

export default function CorporatePage() {
  return (
    <InfoPageShell
      eyebrow="About the company"
      title="Corporate Site"
      description={`${BRAND_NAME} is building a trusted farm storefront — genuine agri inputs, clear guidance, and reliable delivery for growers across India.`}
      chips={[
        { icon: Leaf, label: "Farmer-first commerce" },
        { icon: Handshake, label: "Brand partnerships" },
        { icon: Target, label: "Reliable fulfillment" },
      ]}
      cta={{ href: "/about", label: "Learn about us" }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <ContentCard title="What we stand for" icon={Building2}>
          <p>
            Honest product information, practical field guidance, and a store
            experience that feels professional — not noisy or confusing.
          </p>
          <p>
            From seeds to protection and equipment, we focus on quality listings
            and dependable service for every order.
          </p>
        </ContentCard>
        <ContentCard title="Work with AgriFarm" icon={Handshake}>
          <p>
            Brand partnerships, bulk procurement, and seller onboarding are
            handled through our contact desk.
          </p>
          <p>
            Visit About, Services, Careers, or Reach Us to continue — the
            Harvest Gold storefront you already use is the live face of the brand.
          </p>
        </ContentCard>
      </div>
    </InfoPageShell>
  );
}
