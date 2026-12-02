export type ProductDetails = {
  composition?: string;
  technicalContent?: string;
  classification?: string;
  toxicity?: string;
  about?: string[];
  features?: string[];
  modeOfAction?: string;
  dosageNote?: string;
  crops?: string[];
  safety?: string[];
  storage?: string;
  faqs?: { q: string; a: string }[];
  gallery?: string[];
  orderedRecently?: number;
};

/** Extra catalog details keyed by product id */
export const productDetails: Record<string, ProductDetails> = {
  "2": {
    composition: "Chlorantraniliprole 18.5% SC",
    technicalContent: "Chlorantraniliprole 18.5% w/w SC",
    classification: "Chemical",
    toxicity: "Blue",
    orderedRecently: 200,
    about: [
      "Coragen Insecticide is an FMC product containing Chlorantraniliprole 18.5% w/w SC.",
      "It is a broad-spectrum contact and ingestion insecticide from the anthranilic diamide group.",
      "Used against stem borer, leaf folder, diamond back moth, bollworms, fruit borer, tobacco caterpillar, pod borer and more.",
      "Recommended on rice, cabbage, cotton, sugarcane, tomato, chilli, soybean, brinjal, pigeon pea and other crops.",
    ],
    features: [
      "Broad spectrum control of labelled borers and caterpillars",
      "Acts via contact and ingestion",
      "Favourable profile for many beneficial insects when used as directed",
      "Not phytotoxic at recommended dosages",
    ],
    modeOfAction:
      "Chlorantraniliprole (Group 28) is a ryanodine receptor modulator. It affects insect muscle function, causing feeding stoppage, paralysis and death.",
    dosageNote:
      "Typical foliar dose: 0.2–0.6 ml/L water (40–120 ml in 200 L/acre). Always follow crop-specific label rates.",
    crops: [
      "Rice",
      "Cabbage",
      "Cotton",
      "Sugarcane",
      "Tomato",
      "Chilli",
      "Soybean",
      "Brinjal",
      "Pigeon pea",
      "Okra",
      "Maize",
    ],
    safety: [
      "Wear gloves, mask, full-sleeve clothing and goggles while spraying",
      "Do not spray on windy days",
      "Do not eat, drink or smoke while handling",
      "Wash thoroughly after spraying",
      "Keep out of reach of children and pets",
    ],
    storage:
      "Store in a cool, dry, well-ventilated place away from sunlight, food, feed and water sources in original sealed container.",
    faqs: [
      {
        q: "What is Coragen insecticide used for?",
        a: "Broad-spectrum control of stem borer, leaf folder, bollworms, fruit borer, tobacco caterpillar, pod borer and related pests.",
      },
      {
        q: "What is the technical name?",
        a: "Chlorantraniliprole 18.5% W/W SC.",
      },
      {
        q: "Recommended dosage per litre?",
        a: "About 0.2–0.6 ml per litre of water. Refer to the product label for crop-specific dosage.",
      },
      {
        q: "Delivery time?",
        a: "Usually 4–7 working days depending on location and stock.",
      },
    ],
  },
  "1": {
    composition: "Mycorrhizal fungi (VAM) concentrated formulation",
    technicalContent: "Vesicular Arbuscular Mycorrhiza (VAM)",
    classification: "Bio",
    toxicity: "Green",
    orderedRecently: 85,
    about: [
      "Tapas VAM SP is a highly concentrated mycorrhizal biofertilizer.",
      "Improves root volume, nutrient absorption and soil–root symbiosis.",
      "Suitable for IPM programs across vegetables, field crops and horticulture.",
    ],
    features: [
      "Boosts root growth and nutrient uptake",
      "Improves soil health",
      "IPM suitable",
      "Works across multiple crops",
    ],
    modeOfAction:
      "Mycorrhizal fungi colonize roots and extend the effective root zone, improving phosphorus and micronutrient uptake.",
    dosageNote: "Use 100 gm per acre as soil application / nursery treatment as per label.",
    crops: ["Tomato", "Chilli", "Paddy", "Cotton", "Vegetables", "Orchards"],
    safety: ["Wear gloves while handling", "Keep away from children", "Do not mix with strong fungicides unless advised"],
    storage: "Store in cool dry place away from direct sunlight.",
    faqs: [
      { q: "Is VAM organic / bio?", a: "Yes, it is a biofertilizer based on mycorrhizal fungi." },
      { q: "When to apply?", a: "At sowing, transplanting or early crop stage for best colonization." },
    ],
  },
  "7": {
    composition: "Plant growth regulator (fruit & flowering booster)",
    technicalContent: "Specialty PGR formulation",
    classification: "Growth Regulator",
    toxicity: "Green",
    orderedRecently: 310,
    about: [
      "TAPAS VitaInject is a fruit and flowering booster suitable for all crops.",
      "Helps improve flowering, fruit set and overall yield quality.",
      "IPM suitable when used as directed.",
    ],
    features: [
      "Fruit & flowering booster",
      "Works on multiple crops",
      "High farmer demand",
      "Easy foliar application",
    ],
    modeOfAction: "Stimulates flowering and fruit development pathways for better set and quality.",
    dosageNote: "Typically 1–2 ml per litre as foliar spray. Follow pack instructions.",
    crops: ["Chilli", "Tomato", "Cotton", "Vegetables", "Fruits"],
    safety: ["Use protective gear", "Avoid spray drift", "Wash after use"],
    storage: "Keep sealed in cool dry place.",
    faqs: [
      { q: "Is stock limited?", a: "Yes — High Demand Limited Stock badge indicates fast-moving inventory." },
    ],
  },
  "12": {
    composition: "Seaweed extract – Ascophyllum nodosum",
    technicalContent: "Ascophyllum nodosum extract",
    classification: "Bio",
    toxicity: "Green",
    orderedRecently: 140,
    about: [
      "Biovita is a premium seaweed extract liquid biofertilizer from PI Industries.",
      "Supports stress tolerance, rooting and overall crop vigour.",
    ],
    features: ["Seaweed biostimulant", "Improves stress tolerance", "Better root & shoot growth"],
    modeOfAction: "Natural seaweed bioactives stimulate plant metabolism and stress response.",
    dosageNote: "1–2 ml/L foliar or as per label for drip.",
    crops: ["All crops"],
    safety: ["Use gloves", "Store away from food"],
    storage: "Cool dry place, original container.",
    faqs: [{ q: "Can it be tank-mixed?", a: "Often compatible; consult an agronomist before mixing." }],
  },
};

export function getDetailsFor(id: string): ProductDetails {
  return (
    productDetails[id] || {
      composition: "As per product label",
      classification: "Agri Input",
      toxicity: "Refer label",
      about: [
        "Genuine agri-input sourced for AgriFarm marketplace listing.",
        "Use only as directed on the manufacturer label for best results and crop safety.",
      ],
      features: [
        "Trusted brand listing",
        "Multiple pack sizes where available",
        "Pan-India delivery support",
        "Cash on Delivery & online payment",
      ],
      modeOfAction: "Refer product label for mode of action and technical information.",
      dosageNote: "Follow crop-specific dosage printed on the product pack / label.",
      crops: ["As recommended on label"],
      safety: [
        "Wear protective clothing while spraying or handling",
        "Keep away from children and livestock",
        "Do not eat or drink during application",
        "Wash hands after use",
      ],
      storage: "Store in a cool, dry place away from direct sunlight and food materials.",
      faqs: [
        {
          q: "How long for delivery?",
          a: "Usually 4–7 working days depending on your pincode and stock.",
        },
        {
          q: "Is COD available?",
          a: "Yes — Cash on Delivery and online payments (UPI/cards/netbanking) are supported.",
        },
        {
          q: "Are products genuine?",
          a: "Yes — AgriFarm lists genuine products from reputed brands and sellers.",
        },
      ],
      orderedRecently: 25,
    }
  );
}
