import { Eye, Lock, Shield, UserRound } from "lucide-react";
import InfoPageShell, { ContentCard } from "@/components/InfoPageShell";
import { BRAND_NAME } from "@/data/site";

export default function PrivacyPage() {
  return (
    <InfoPageShell
      eyebrow="Your data, respected"
      title="Privacy Policy"
      description={`How ${BRAND_NAME} collects, uses and protects information when you browse, order or contact us. This is a clear demo policy for the storefront.`}
      chips={[
        { icon: Shield, label: "Secure handling" },
        { icon: Lock, label: "Limited sharing" },
        { icon: Eye, label: "Transparent use" },
      ]}
      cta={{ href: "/contact", label: "Privacy questions?" }}
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <ContentCard title="Information we collect" icon={UserRound}>
          <ul className="list-disc space-y-2 pl-5">
            <li>Account and contact details such as name, mobile number and address</li>
            <li>Order history, cart, wishlist and delivery preferences</li>
            <li>Device and usage data needed to keep the site fast and secure</li>
            <li>Messages you send via Reach Us, Track Order or support channels</li>
          </ul>
        </ContentCard>
        <ContentCard title="How we use it" icon={Eye}>
          <ul className="list-disc space-y-2 pl-5">
            <li>Process orders, payments, shipping and returns</li>
            <li>Share order updates and respond to support requests</li>
            <li>Improve product discovery, kits and seasonal recommendations</li>
            <li>Prevent fraud and keep the platform reliable for farmers</li>
          </ul>
        </ContentCard>
        <ContentCard title="Sharing & partners" icon={Shield}>
          <p>
            We share only what is needed with delivery partners, payment processors and support
            tools to complete your order. We do not sell personal information.
          </p>
          <p>
            Brand and product pages may show agri brand names for shopping clarity; your personal
            data is not passed to brands unless required for fulfilment or service.
          </p>
        </ContentCard>
        <ContentCard title="Your choices" icon={Lock}>
          <p>
            You can update addresses, review cart/wishlist data in your browser, and contact us to
            correct support records. For account deletion or privacy requests, write via Reach Us.
          </p>
          <p>
            This demo storefront may store cart and wishlist locally on your device for convenience.
          </p>
        </ContentCard>
      </div>

      <p className="mt-6 text-sm text-bh-muted">
        Last updated for demo purposes. Replace with your legal counsel–approved policy before
        production launch.
      </p>
    </InfoPageShell>
  );
}
