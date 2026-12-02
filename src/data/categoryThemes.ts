import type { ComponentType } from "react";
import {
  BadgePercent,
  Bug,
  Droplets,
  FlaskConical,
  Flower2,
  Leaf,
  Shield,
  Sparkles,
  Sprout,
  Tractor,
  Truck,
  Wheat,
  Zap,
} from "lucide-react";
import { hdMedia } from "@/data/site";

export type ThemeChip = { label: string; href?: string };

export type CategoryTheme = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  image?: string;
  chips?: ThemeChip[];
  tips: { title: string; desc: string; Icon: ComponentType<{ className?: string }> }[];
  packFrom: string;
  packTo: string;
  packChip: string;
  packLabel: string;
  PackIcon: ComponentType<{ className?: string }>;
};

const MEDIA = "https://media.bighaat.com";

export const categoryThemes: Record<string, CategoryTheme> = {
  seeds: {
    eyebrow: "High-yielding genetics",
    title: "Seeds",
    description:
      "Vegetable, flower & forage seeds from trusted hybrid brands — pack sizes for every farm.",
    cta: "View all seeds",
    href: "/category/seeds",
    image: hdMedia(`${MEDIA}/categories/Seeds_V2.webp`, 1200),
    chips: [
      { label: "Chilli" },
      { label: "Tomato" },
      { label: "Onion" },
      { label: "Watermelon" },
      { label: "Marigold" },
      { label: "Coriander" },
      { label: "Forage" },
      { label: "Cotton" },
    ],
    tips: [
      { title: "Hybrid & OP varieties", desc: "Market-preferred genetics", Icon: Sprout },
      { title: "Fresh seed lots", desc: "Better germination focus", Icon: Leaf },
      { title: "Crop-wise shopping", desc: "Chilli, tomato, onion & more", Icon: Wheat },
    ],
    packFrom: "#FFF0E8",
    packTo: "#E8A07A",
    packChip: "bg-orange-100 text-orange-900",
    packLabel: "Seed",
    PackIcon: Sprout,
  },
  "flower-seeds": {
    eyebrow: "Bloom & bouquet crops",
    title: "Flower Seeds",
    description: "Commercial marigold and flower hybrids for garland and decoration markets.",
    cta: "View flower seeds",
    href: "/category/flower-seeds",
    image: hdMedia(`${MEDIA}/categories/Seeds_V2.webp`, 1200),
    chips: [
      { label: "Marigold" },
      { label: "Rose" },
      { label: "Chrysanthemum" },
      { label: "Jasmine" },
    ],
    tips: [
      { title: "Bright bloom genetics", desc: "Uniform colour & size", Icon: Flower2 },
      { title: "Garland-ready", desc: "Compact, high-yield plants", Icon: Sparkles },
      { title: "Season packs", desc: "Sized for commercial plots", Icon: Leaf },
    ],
    packFrom: "#FFF4D6",
    packTo: "#F0C25A",
    packChip: "bg-amber-100 text-amber-900",
    packLabel: "Flower",
    PackIcon: Flower2,
  },
  featured: {
    eyebrow: "Curated picks",
    title: "Featured for you",
    description: "Top-rated agri inputs handpicked for yield, quality, and value this season.",
    cta: "View featured",
    href: "/category/offers",
    image: hdMedia(`${MEDIA}/categories/Offers_V2.webp`, 1200),
    chips: [
      { label: "Best rated" },
      { label: "High demand" },
      { label: "Value packs" },
      { label: "New arrivals" },
    ],
    tips: [
      { title: "Farmer favourites", desc: "Proven field performance", Icon: Sparkles },
      { title: "Trusted brands", desc: "Quality-checked listings", Icon: Shield },
      { title: "Ready to ship", desc: "Fast delivery focus", Icon: Truck },
    ],
    packFrom: "#FFF3E8",
    packTo: "#E5A93C",
    packChip: "bg-amber-100 text-amber-900",
    packLabel: "Featured",
    PackIcon: Sparkles,
  },
  "todays-offer": {
    eyebrow: "Limited-time deals",
    title: "Today’s Offer",
    description: "Daily discounts on crop protection, nutrition, and seed essentials.",
    cta: "Shop all offers",
    href: "/category/offers",
    image: hdMedia(`${MEDIA}/categories/Offers_V2.webp`, 1200),
    chips: [
      { label: "Flash deal" },
      { label: "Bundle save" },
      { label: "App exclusive" },
      { label: "Free delivery" },
    ],
    tips: [
      { title: "Extra savings", desc: "Seasonal price drops", Icon: BadgePercent },
      { title: "Stock while it lasts", desc: "Popular SKUs move fast", Icon: Zap },
      { title: "Quality assured", desc: "Same trusted products", Icon: Shield },
    ],
    packFrom: "#FFE8E0",
    packTo: "#C85A32",
    packChip: "bg-orange-100 text-orange-900",
    packLabel: "Offer",
    PackIcon: BadgePercent,
  },
  offers: {
    eyebrow: "Deals & value packs",
    title: "Offers",
    description: "Save more on bestsellers across seeds, nutrition, and crop protection.",
    cta: "Browse offers",
    href: "/category/offers",
    image: hdMedia(`${MEDIA}/categories/Offers_V2.webp`, 1200),
    chips: [
      { label: "Best selling" },
      { label: "Combo kits" },
      { label: "Clearance" },
      { label: "Seasonal" },
    ],
    tips: [
      { title: "Bigger packs, better value", desc: "Sized for commercial use", Icon: BadgePercent },
      { title: "Verified products", desc: "Trusted agri brands", Icon: Shield },
      { title: "Quick checkout", desc: "Cart-ready deals", Icon: Truck },
    ],
    packFrom: "#FFE8E0",
    packTo: "#C85A32",
    packChip: "bg-orange-100 text-orange-900",
    packLabel: "Offer",
    PackIcon: BadgePercent,
  },
  "best-selling": {
    eyebrow: "Most ordered",
    title: "Best Selling",
    description: "What farmers buy again — reliable inputs with strong ratings and reviews.",
    cta: "See bestsellers",
    href: "/category/offers",
    image: hdMedia(`${MEDIA}/categories/Nutrients_V2.webp`, 1200),
    chips: [
      { label: "Insecticides" },
      { label: "Nutrients" },
      { label: "Fungicides" },
      { label: "Seeds" },
    ],
    tips: [
      { title: "Proven demand", desc: "Repeated farm orders", Icon: Sparkles },
      { title: "High ratings", desc: "Community-trusted picks", Icon: Shield },
      { title: "Wide crop fit", desc: "Multi-crop solutions", Icon: Leaf },
    ],
    packFrom: "#F7F0E8",
    packTo: "#C4A484",
    packChip: "bg-bh-soft text-bh-green",
    packLabel: "Popular",
    PackIcon: Sparkles,
  },
  "growth-regulators": {
    eyebrow: "Plant performance",
    title: "Growth Regulators",
    description: "PGRs and biostimulants for flowering, fruit set, vigour, and stress care.",
    cta: "View regulators",
    href: "/category/growth-regulators",
    image: hdMedia(`${MEDIA}/categories/Growth_Promoters_V2.webp`, 1200),
    chips: [
      { label: "Flowering" },
      { label: "Fruit set" },
      { label: "Root growth" },
      { label: "Stress relief" },
    ],
    tips: [
      { title: "Better flowering", desc: "Support bloom & set", Icon: Flower2 },
      { title: "Crop vigour", desc: "Stronger plant response", Icon: Zap },
      { title: "Quality harvest", desc: "Size, colour & finish", Icon: Leaf },
    ],
    packFrom: "#EAF7F0",
    packTo: "#6BAF8A",
    packChip: "bg-emerald-100 text-emerald-900",
    packLabel: "PGR",
    PackIcon: FlaskConical,
  },
  "growth-promoters": {
    eyebrow: "Boost & build",
    title: "Growth Promoters",
    description: "Biostimulants and promoters that improve nutrient use and crop quality.",
    cta: "Shop promoters",
    href: "/category/growth-promoters",
    image: hdMedia(`${MEDIA}/categories/Growth_Promoters_V2.webp`, 1200),
    chips: [
      { label: "Biostimulant" },
      { label: "Seaweed" },
      { label: "Humic" },
      { label: "Amino" },
    ],
    tips: [
      { title: "Nutrient uptake", desc: "Better absorption support", Icon: Leaf },
      { title: "Stress tolerance", desc: "Heat & moisture care", Icon: Shield },
      { title: "Yield focus", desc: "Quality-driven growth", Icon: Zap },
    ],
    packFrom: "#EAF7F0",
    packTo: "#6BAF8A",
    packChip: "bg-emerald-100 text-emerald-900",
    packLabel: "Promoter",
    PackIcon: FlaskConical,
  },
  "smart-farming": {
    eyebrow: "Tools for precision",
    title: "Smart Farming",
    description: "Equipment and implements that make spraying, measuring, and fieldwork easier.",
    cta: "Explore equipment",
    href: "/category/equipments",
    image: hdMedia(`${MEDIA}/categories/Implements_V2.webp`, 1200),
    chips: [
      { label: "Sprayers" },
      { label: "Implements" },
      { label: "Measuring" },
      { label: "Irrigation" },
    ],
    tips: [
      { title: "Field-ready gear", desc: "Built for daily farm use", Icon: Tractor },
      { title: "Save labour", desc: "Faster operations", Icon: Zap },
      { title: "Precise application", desc: "Less waste, better cover", Icon: Droplets },
    ],
    packFrom: "#E8EEF5",
    packTo: "#7A8FA8",
    packChip: "bg-slate-100 text-slate-800",
    packLabel: "Equipment",
    PackIcon: Tractor,
  },
  equipments: {
    eyebrow: "Farm machinery",
    title: "Farm Machinery",
    description: "Implements and tools that support efficient spraying, tillage, and fieldwork.",
    cta: "View machinery",
    href: "/category/equipments",
    image: hdMedia(`${MEDIA}/categories/Implements_V2.webp`, 1200),
    chips: [
      { label: "Sprayers" },
      { label: "Implements" },
      { label: "Tools" },
      { label: "Accessories" },
    ],
    tips: [
      { title: "Durable builds", desc: "Made for tough seasons", Icon: Tractor },
      { title: "Efficiency first", desc: "Cover more acres faster", Icon: Zap },
      { title: "Easy handling", desc: "Practical farm design", Icon: Shield },
    ],
    packFrom: "#E8EEF5",
    packTo: "#7A8FA8",
    packChip: "bg-slate-100 text-slate-800",
    packLabel: "Machinery",
    PackIcon: Tractor,
  },
  sprayers: {
    eyebrow: "Spray with control",
    title: "Sprayers",
    description: "Knapsack and power sprayers for even coverage across orchard and field crops.",
    cta: "Shop sprayers",
    href: "/category/sprayers",
    image: hdMedia(`${MEDIA}/categories/Sprayers_V2.webp`, 1200),
    chips: [
      { label: "Knapsack" },
      { label: "Battery" },
      { label: "Power" },
      { label: "Accessories" },
    ],
    tips: [
      { title: "Uniform coverage", desc: "Better pest & disease control", Icon: Droplets },
      { title: "Less wastage", desc: "Targeted spray patterns", Icon: Zap },
      { title: "Comfort fit", desc: "Designed for long days", Icon: Shield },
    ],
    packFrom: "#E6F2FB",
    packTo: "#5B8FB8",
    packChip: "bg-sky-100 text-sky-900",
    packLabel: "Sprayer",
    PackIcon: Droplets,
  },
  "crop-protection": {
    eyebrow: "Defend the canopy",
    title: "Crop Protection",
    description: "Insecticides, fungicides, and disease kits trusted across major commercial crops.",
    cta: "Shop protection",
    href: "/category/crop-protection",
    image: hdMedia(`${MEDIA}/categories/Insecticide_V2.webp`, 1200),
    chips: [
      { label: "Insecticides" },
      { label: "Fungicides" },
      { label: "Herbicides" },
      { label: "Viricides" },
    ],
    tips: [
      { title: "Targeted control", desc: "Crop-specific solutions", Icon: Bug },
      { title: "Trusted actives", desc: "Proven chemistry brands", Icon: Shield },
      { title: "Kit options", desc: "Ready pest & disease packs", Icon: FlaskConical },
    ],
    packFrom: "#FDECEC",
    packTo: "#D9776C",
    packChip: "bg-rose-100 text-rose-900",
    packLabel: "Protect",
    PackIcon: Shield,
  },
  insecticides: {
    eyebrow: "Pest control",
    title: "Insecticides",
    description: "Effective insect control for chilli, cotton, vegetables, and field crops.",
    cta: "View insecticides",
    href: "/category/insecticides",
    image: hdMedia(`${MEDIA}/categories/Insecticide_V2.webp`, 1200),
    chips: [
      { label: "Caterpillars" },
      { label: "Thrips" },
      { label: "Aphids" },
      { label: "Whiteflies" },
    ],
    tips: [
      { title: "Fast knockdown", desc: "Stop damage early", Icon: Bug },
      { title: "Crop-safe options", desc: "Follow label guidance", Icon: Shield },
      { title: "IPM friendly picks", desc: "Smarter pest programs", Icon: Leaf },
    ],
    packFrom: "#FDECEC",
    packTo: "#D9776C",
    packChip: "bg-rose-100 text-rose-900",
    packLabel: "Insecticide",
    PackIcon: Bug,
  },
  herbicides: {
    eyebrow: "Clean fields",
    title: "Herbicides",
    description: "Weed management solutions that protect yield and reduce labour.",
    cta: "View herbicides",
    href: "/category/herbicides",
    image: hdMedia(`${MEDIA}/categories/Herbicide_V2.webp`, 1200),
    chips: [
      { label: "Pre-emergent" },
      { label: "Post-emergent" },
      { label: "Broadleaf" },
      { label: "Grassy weeds" },
    ],
    tips: [
      { title: "Weed pressure down", desc: "Protect crop canopy", Icon: Leaf },
      { title: "Labour saving", desc: "Fewer manual rounds", Icon: Zap },
      { title: "Season timing", desc: "Apply at right stage", Icon: Shield },
    ],
    packFrom: "#F3F7E8",
    packTo: "#9AAA4E",
    packChip: "bg-lime-100 text-lime-900",
    packLabel: "Herbicide",
    PackIcon: Leaf,
  },
  fungicides: {
    eyebrow: "Disease defence",
    title: "Fungicides",
    description: "Protect leaves, stems, and fruits from fungal stress through the season.",
    cta: "View fungicides",
    href: "/category/fungicides",
    image: hdMedia(`${MEDIA}/categories/Fungicides_V2.webp`, 1200),
    chips: [
      { label: "Blight" },
      { label: "Mildew" },
      { label: "Leaf spot" },
      { label: "Rust" },
    ],
    tips: [
      { title: "Preventive care", desc: "Stop outbreaks early", Icon: Shield },
      { title: "Curative options", desc: "Act when symptoms show", Icon: FlaskConical },
      { title: "Fruit quality", desc: "Protect marketable yield", Icon: Leaf },
    ],
    packFrom: "#EAF2FF",
    packTo: "#6B8FCF",
    packChip: "bg-blue-100 text-blue-900",
    packLabel: "Fungicide",
    PackIcon: Shield,
  },
  "crop-nutrition": {
    eyebrow: "Feed the crop",
    title: "Crop Nutrition",
    description: "Fertilisers, biostimulants, and micronutrients for stronger growth and yield.",
    cta: "Shop nutrition",
    href: "/category/crop-nutrition",
    image: hdMedia(`${MEDIA}/categories/Nutrients_V2.webp`, 1200),
    chips: [
      { label: "NPK" },
      { label: "Micronutrients" },
      { label: "Humic" },
      { label: "Biofertilizer" },
    ],
    tips: [
      { title: "Balanced feeding", desc: "Match crop demand", Icon: Leaf },
      { title: "Root & shoot push", desc: "Stronger establishment", Icon: Sprout },
      { title: "Quality output", desc: "Colour, size & finish", Icon: Sparkles },
    ],
    packFrom: "#EEF8E8",
    packTo: "#8FBF6B",
    packChip: "bg-green-100 text-green-900",
    packLabel: "Nutrition",
    PackIcon: Leaf,
  },
  nutrients: {
    eyebrow: "Nutrient care",
    title: "Nutrients",
    description: "Targeted nutrient products for greener leaves, better fruiting, and stronger roots.",
    cta: "View nutrients",
    href: "/category/nutrients",
    image: hdMedia(`${MEDIA}/categories/Nutrients_V2.webp`, 1200),
    chips: [
      { label: "Plant growth" },
      { label: "Root growth" },
      { label: "Colour & size" },
      { label: "Deficiencies" },
    ],
    tips: [
      { title: "Correct deficiencies", desc: "Visible crop response", Icon: Leaf },
      { title: "Stage-wise feeding", desc: "Right nutrient, right time", Icon: FlaskConical },
      { title: "Better finish", desc: "Market-ready produce", Icon: Sparkles },
    ],
    packFrom: "#EEF8E8",
    packTo: "#8FBF6B",
    packChip: "bg-green-100 text-green-900",
    packLabel: "Nutrient",
    PackIcon: Leaf,
  },
  "urban-gardening": {
    eyebrow: "Grow at home",
    title: "Urban Gardening",
    description: "Compact kits and inputs for terrace, balcony, and kitchen gardens.",
    cta: "Shop gardening",
    href: "/category/urban-gardening",
    image: hdMedia(`${MEDIA}/categories/Uraban_Gardening_V2.webp`, 1200),
    chips: [
      { label: "Terrace" },
      { label: "Balcony" },
      { label: "Herbs" },
      { label: "Veggies" },
    ],
    tips: [
      { title: "Small-space friendly", desc: "Sized for home plots", Icon: Sprout },
      { title: "Easy starters", desc: "Beginner-ready kits", Icon: Leaf },
      { title: "Fresh harvests", desc: "From pot to plate", Icon: Flower2 },
    ],
    packFrom: "#EAF7F0",
    packTo: "#7BC89A",
    packChip: "bg-emerald-100 text-emerald-900",
    packLabel: "Garden",
    PackIcon: Sprout,
  },
  "animal-husbandry": {
    eyebrow: "Livestock care",
    title: "Animal Husbandry",
    description: "Support products for dairy, forage, and livestock farm essentials.",
    cta: "View products",
    href: "/category/animal-husbandry",
    image: hdMedia(`${MEDIA}/categories/Animal_Husbandry_V2.webp`, 1200),
    chips: [
      { label: "Forage" },
      { label: "Dairy" },
      { label: "Feed support" },
      { label: "Farm care" },
    ],
    tips: [
      { title: "Forage focus", desc: "Better green fodder", Icon: Wheat },
      { title: "Farm essentials", desc: "Practical livestock care", Icon: Shield },
      { title: "Daily utility", desc: "Built for farm routines", Icon: Truck },
    ],
    packFrom: "#F7F0E8",
    packTo: "#C4A484",
    packChip: "bg-bh-soft text-bh-green",
    packLabel: "Livestock",
    PackIcon: Wheat,
  },
  organic: {
    eyebrow: "Natural inputs",
    title: "Organic",
    description: "Eco-friendly crop care options for residue-conscious farming programs.",
    cta: "Shop organic",
    href: "/category/organic",
    image: hdMedia(`${MEDIA}/categories/Nutrients_V2.webp`, 1200),
    chips: [
      { label: "Biofertilizer" },
      { label: "Biostimulant" },
      { label: "Organic care" },
      { label: "IPM" },
    ],
    tips: [
      { title: "Residue-aware", desc: "Gentler crop programs", Icon: Leaf },
      { title: "Soil health", desc: "Support living biology", Icon: Sprout },
      { title: "IPM ready", desc: "Fits integrated plans", Icon: Shield },
    ],
    packFrom: "#EEF8E8",
    packTo: "#8FBF6B",
    packChip: "bg-green-100 text-green-900",
    packLabel: "Organic",
    PackIcon: Leaf,
  },
};

export function getCategoryTheme(slug: string, fallbackTitle?: string): CategoryTheme {
  if (categoryThemes[slug]) return categoryThemes[slug];

  const title =
    fallbackTitle || slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    eyebrow: "AgriFarm store",
    title,
    description: `Browse ${title.toLowerCase()} products trusted by farmers across crops.`,
    cta: `View ${title.toLowerCase()}`,
    href: `/category/${slug}`,
    chips: [
      { label: "Bestsellers" },
      { label: "Value packs" },
      { label: "Trusted brands" },
      { label: "Fast delivery" },
    ],
    tips: [
      { title: "Quality checked", desc: "Trusted agri listings", Icon: Shield },
      { title: "Crop ready", desc: "Practical farm solutions", Icon: Leaf },
      { title: "Easy ordering", desc: "Cart & checkout ready", Icon: Truck },
    ],
    packFrom: "#F7F0E8",
    packTo: "#D4B48C",
    packChip: "bg-bh-soft text-bh-green",
    packLabel: "Product",
    PackIcon: Leaf,
  };
}

/** Pack styling for an individual product card */
export function getProductPackTheme(product: {
  category: string;
  subcategory?: string;
  name: string;
  section?: string[];
}): Pick<CategoryTheme, "packFrom" | "packTo" | "packChip" | "packLabel" | "PackIcon"> {
  const sub = product.subcategory || "";
  const cat = product.category;
  const name = product.name.toLowerCase();

  if (sub === "flower-seeds" || name.includes("marigold")) {
    return categoryThemes["flower-seeds"];
  }
  if (sub === "fruit-seeds" || name.includes("watermelon")) {
    return {
      packFrom: "#E8F8EE",
      packTo: "#7BC89A",
      packChip: "bg-emerald-100 text-emerald-900",
      packLabel: "Fruit",
      PackIcon: Leaf,
    };
  }
  if (sub === "forages" || name.includes("napier")) {
    return {
      packFrom: "#F3F7E8",
      packTo: "#B7C96B",
      packChip: "bg-lime-100 text-lime-900",
      packLabel: "Forage",
      PackIcon: Wheat,
    };
  }
  if (sub === "vegetable-seeds" || cat === "seeds") {
    return categoryThemes.seeds;
  }
  if (sub === "insecticides" || cat === "insecticides") return categoryThemes.insecticides;
  if (sub === "fungicides" || cat === "fungicides") return categoryThemes.fungicides;
  if (sub === "herbicides" || cat === "herbicides") return categoryThemes.herbicides;
  if (sub === "viricides" || cat === "crop-protection") return categoryThemes["crop-protection"];
  if (sub === "growth-regulators") return categoryThemes["growth-regulators"];
  if (sub === "growth-promoters") return categoryThemes["growth-promoters"];
  if (cat === "crop-nutrition" || cat === "nutrients") return categoryThemes["crop-nutrition"];
  if (cat === "sprayers") return categoryThemes.sprayers;
  if (cat === "equipments") return categoryThemes.equipments;
  if (product.section?.includes("todays-offer")) return categoryThemes["todays-offer"];
  if (product.section?.includes("featured")) return categoryThemes.featured;

  return getCategoryTheme(cat);
}
