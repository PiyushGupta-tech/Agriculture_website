import {
  Clock3,
  MapPinned,
  PackageCheck,
  Truck,
} from "lucide-react";
import InfoPageShell, { ContentCard } from "@/components/InfoPageShell";
import { BRAND_NAME, BRAND_PHONE } from "@/data/site";

const lanes = [
  {
    title: "Metro & tier-1",
    time: "2–4 days",
    note: "Most seed, nutrition and protection SKUs after dispatch",
  },
  {
    title: "Tier-2 / town",
    time: "3–6 days",
    note: "Depends on courier coverage and serviceable pin codes",
  },
  {
    title: "Remote / village last-mile",
    time: "5–9 days",
    note: "May include partner handoff; tracking updates when available",
  },
];

export default function ShippingPage() {
  return (
    <InfoPageShell
      eyebrow="From warehouse to farm"
      title="Shipping / Delivery Policy"
      description={`How ${BRAND_NAME} packs, ships and delivers agri inputs across India — timelines, charges, tracking and what to do if something goes wrong in transit.`}
      chips={[
        { icon: Truck, label: "Pan-India intent" },
        { icon: PackageCheck, label: "Secure packing" },
        { icon: MapPinned, label: "Pin-code based" },
      ]}
      cta={{ href: "/track-order", label: "Track an order" }}
    >
      <div className="grid gap-3 md:grid-cols-3">
        {lanes.map((lane) => (
          <div
            key={lane.title}
            className="rounded-3xl border border-bh-border bg-gradient-to-b from-white to-bh-soft/40 p-5 shadow-sm"
          >
            <p className="text-sm font-semibold text-bh-muted">{lane.title}</p>
            <p className="mt-2 text-3xl font-bold text-bh-green">{lane.time}</p>
            <p className="mt-2 text-sm leading-relaxed text-bh-muted">{lane.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <ContentCard title="Dispatch & packing" icon={PackageCheck}>
          <ul className="list-disc space-y-2 pl-5">
            <li>Orders usually move to packing after payment / COD confirmation</li>
            <li>Liquids and powders are packed to reduce transit leakage risk</li>
            <li>Multi-item carts may ship in more than one package</li>
            <li>Invoice and packing details are included where applicable</li>
          </ul>
        </ContentCard>
        <ContentCard title="Shipping charges" icon={Truck}>
          <p>
            Shipping may be free on eligible offers or cart values highlighted on the site. When
            charges apply, they are shown at checkout before you place the order.
          </p>
          <p>
            Remote locations, bulky equipment or special courier requirements can affect fees and
            timelines.
          </p>
        </ContentCard>
        <ContentCard title="Tracking updates" icon={Clock3}>
          <p>
            Use <strong>Track Order</strong> with your registered mobile number, or check order
            status after login/demo checkout. Courier tracking IDs are shared when the partner
            assigns them.
          </p>
          <p>
            Peak sowing seasons can add short delays — we prioritise clear communication when that
            happens.
          </p>
        </ContentCard>
        <ContentCard title="Delivery issues" icon={MapPinned}>
          <p>
            If a package arrives damaged or incomplete, refuse severely damaged shipments when
            possible and contact us within 48 hours with photos. Call{" "}
            <a
              href={`tel:${BRAND_PHONE.replace(/-/g, "")}`}
              className="font-semibold text-bh-green hover:underline"
            >
              {BRAND_PHONE}
            </a>{" "}
            or use Reach Us.
          </p>
          <p>
            Failed deliveries due to incorrect address or unreachable phone may incur re-attempt
            delays.
          </p>
        </ContentCard>
      </div>
    </InfoPageShell>
  );
}
