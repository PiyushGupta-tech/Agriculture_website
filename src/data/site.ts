import { asset } from "@/lib/assets";

const MEDIA = "https://media.bighaat.com";

/** HD CDN params — avoid low-width + compress blur on wallpapers */
export function hdMedia(path: string, width = 3840) {
  const clean = path.startsWith("http") ? path.split("?")[0] : `${MEDIA}${path.startsWith("/") ? "" : "/"}${path}`;
  return `${clean}?q=100&w=${width}&format=webp`;
}

/** Original creative URL (no fake upscale) — keeps campaign art crisp when shown near native size */
export function crispMedia(path: string) {
  const clean = path.startsWith("http") ? path.split("?")[0] : `${MEDIA}${path.startsWith("/") ? "" : "/"}${path}`;
  return `${clean}?q=100&w=1440&format=webp`;
}

/** Full-bleed atmospheric farm wallpapers (true HD sources) */
export function wallpaper(id: string, w = 2400) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=90`;
}

/** Temporary brand — update when final logo / name arrives */
export const BRAND_NAME = "AgriFarm";
export const BRAND_TAGLINE = "Farm Store";
export const BRAND_PHONE = "1800-3000-2434";

export const navItems = [
  { label: "Brands", href: "/brands" },
  { label: "Seeds", href: "/category/seeds" },
  { label: "Crop Protection", href: "/category/crop-protection" },
  { label: "Crop Nutrition", href: "/category/crop-nutrition" },
  { label: "Equipments", href: "/category/equipments" },
  { label: "Animal Husbandry", href: "/category/animal-husbandry" },
  { label: "Organic", href: "/category/organic" },
  { label: "TAPAS", href: "/brand/tapas" },
  { label: "Services", href: "/services" },
  { label: "Vedika", href: "/vedika" },
  { label: "Blogs", href: "/blogs" },
];

export const heroBanners = [
  {
    id: "1",
    image: crispMedia(`${MEDIA}/anm/3dc558f9-612b-491d-99cc-53aa81db3360.webp`),
    wallpaper: wallpaper("photo-1625246333195-78d9c38ad449"),
    alt: "Vijaya Agro Brand Campaign",
    eyebrow: "Crop protection",
    title: "Vijaya Agro brand campaign",
    href: "/category/crop-protection",
  },
  {
    id: "2",
    image: crispMedia(`${MEDIA}/anm/7ab6618d-37c8-4b3d-9e74-1c78e99d8819.webp`),
    wallpaper: wallpaper("photo-1574943320219-553eb213f72d"),
    alt: "Kaveri Microteck",
    eyebrow: "Crop nutrition",
    title: "Kaveri Microteck essentials",
    href: "/category/crop-nutrition",
  },
  {
    id: "3",
    image: crispMedia(`${MEDIA}/anm/83d4fd90-69b9-4ebb-9f09-e6138311f6e7.jpg`),
    wallpaper: wallpaper("photo-1464226184884-fa280b87c399"),
    alt: "Arihant Bioscience All in one",
    eyebrow: "Bioscience",
    title: "Arihant All-in-One care",
    href: "/category/crop-nutrition",
  },
  {
    id: "4",
    image: crispMedia(`${MEDIA}/anm/35532d17-bae2-4948-9cc5-6f7974b238b7.webp`),
    wallpaper: wallpaper("photo-1500382017468-9049fed747ef"),
    alt: "Janatha Brand",
    eyebrow: "Trusted brands",
    title: "Janatha on AgriFarm",
    href: "/brands",
  },
  {
    id: "5",
    image: crispMedia(`${MEDIA}/anm/db706462-b352-483e-afa7-11631fe65329.webp`),
    wallpaper: wallpaper("photo-1530836369250-ef72a3f5cda8"),
    alt: "JU AGRISCIENCES",
    eyebrow: "Science-led farming",
    title: "JU Agrisciences picks",
    href: "/brands",
  },
  {
    id: "6",
    image: crispMedia(`${MEDIA}/anm/7f0433f2-4aa3-4ac8-9bf9-ba6c3e8bce6d.webp`),
    wallpaper: wallpaper("photo-1416879595882-3373a0480b5b"),
    alt: "Rabi Seeds",
    eyebrow: "Seed store",
    title: "Rabi season seed wall",
    href: "/category/seeds",
  },
];

export const categories = [
  { name: "Offers", slug: "offers", image: `${MEDIA}/categories/Offers_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Urban Gardening", slug: "urban-gardening", image: `${MEDIA}/categories/Uraban_Gardening_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Sprayers", slug: "sprayers", image: `${MEDIA}/categories/Sprayers_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Insecticides", slug: "insecticides", image: `${MEDIA}/categories/Insecticide_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Herbicides", slug: "herbicides", image: `${MEDIA}/categories/Herbicide_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Nutrients", slug: "nutrients", image: `${MEDIA}/categories/Nutrients_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Fungicides", slug: "fungicides", image: `${MEDIA}/categories/Fungicides_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Vegetable & Fruit Seeds", slug: "seeds", image: `${MEDIA}/categories/Seeds_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Growth Promoters", slug: "growth-promoters", image: `${MEDIA}/categories/Growth_Promoters_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Farm Machinery", slug: "equipments", image: `${MEDIA}/categories/Implements_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Flower Seeds", slug: "flower-seeds", image: `${MEDIA}/categories/Seeds_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Animal Husbandry", slug: "animal-husbandry", image: `${MEDIA}/categories/Animal_Husbandry_V2.webp?w=256&q=80&format=webp&compress=true` },
];

export const crops = [
  {
    name: "Red Chilli",
    slug: "red-chilli",
    image: asset("/crops/red-chilli.jpg"),
  },
  {
    name: "Green Chilli",
    slug: "green-chilli",
    image: asset("/crops/green-chilli.jpg"),
  },
  {
    name: "Tomato",
    slug: "tomato",
    image: asset("/crops/tomato.jpg"),
  },
  {
    name: "Brinjal",
    slug: "brinjal",
    image: asset("/crops/brinjal.jpg"),
  },
  {
    name: "Paddy",
    slug: "paddy",
    image: asset("/crops/paddy.jpg"),
  },
  {
    name: "Beans",
    slug: "beans",
    image: asset("/crops/beans.jpg"),
  },
  {
    name: "Cotton",
    slug: "cotton",
    image: asset("/crops/cotton.jpg"),
  },
  {
    name: "Bitter gourd",
    slug: "bitter-gourd",
    image: asset("/crops/bitter-gourd.jpg"),
  },
  {
    name: "Cauliflower",
    slug: "cauliflower",
    image: asset("/crops/cauliflower.jpg"),
  },
  {
    name: "Rose",
    slug: "rose",
    image: asset("/crops/rose.jpg"),
  },
  {
    name: "Onion",
    slug: "onion",
    image: asset("/crops/onion.jpg"),
  },
  {
    name: "Okra",
    slug: "okra",
    image: asset("/crops/okra.jpg"),
  },
];

export const pests = [
  { name: "Leaf Miner", image: `${MEDIA}/diseases/A_Leaf%20miner.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Aphids", image: `${MEDIA}/diseases/A_Aphids.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Whiteflies", image: `${MEDIA}/diseases/A_White%20flie.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Two spotted mites", image: `${MEDIA}/diseases/Twospottedmites1.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Thrips", image: `${MEDIA}/diseases/A_Thrips.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Bangamia mites", image: `${MEDIA}/diseases/A_Mites.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Leaf hoppers", image: `${MEDIA}/diseases/Leafhoppers1.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Mites", image: `${MEDIA}/diseases/Redspidermite1.webp?w=256&q=80&format=webp&compress=true` },
  { name: "American Pin worm", image: `${MEDIA}/diseases/Americanpinworm1.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Leaf spot", image: `${MEDIA}/diseases/A_Leaf%20spot.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Damping off", image: `${MEDIA}/diseases/A_Damping%20off.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Cut worms", image: `${MEDIA}/diseases/Cut_Worms.webp?w=256&q=80&format=webp&compress=true` },
];

export const nutrients = [
  { name: "Plant Growth", slug: "plant-growth" },
  { name: "Root Growth", slug: "root-growth" },
  { name: "Color and Size", slug: "color-and-size" },
  { name: "Flowers and Fruits", slug: "flowers-and-fruits" },
  { name: "Greener Leaves", slug: "greener-leaves" },
  { name: "Nutrient Deficiencies", slug: "nutrient-deficiencies" },
];

export const brands = [
  { name: "Tapas", slug: "tapas", image: `${MEDIA}/brands/tapas_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Exylon", slug: "exylon", image: `${MEDIA}/brands/exylon_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Bayer", slug: "bayer", image: `${MEDIA}/brands/bayer_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Syngenta", slug: "syngenta", image: `${MEDIA}/brands/syngenta_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "UPL", slug: "upl", image: `${MEDIA}/brands/upl_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Tata Rallis", slug: "tata-rallis", image: `${MEDIA}/brands/ralis_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "JU", slug: "ju", image: `${MEDIA}/brands/ju_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Geolife", slug: "geolife", image: `${MEDIA}/brands/geolife_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Seminis", slug: "seminis", image: `${MEDIA}/brands/seminis_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Namdhari", slug: "namdhari", image: `${MEDIA}/brands/namdhari_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Dhanuka", slug: "dhanuka", image: `${MEDIA}/brands/dhanuka_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "FMC", slug: "fmc", image: `${MEDIA}/brands/fmc_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "East West", slug: "east-west", image: `${MEDIA}/brands/eastWest_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Indofil", slug: "indofil", image: `${MEDIA}/brands/indofil_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Modish", slug: "modish", image: `${MEDIA}/brands/modish_V2.webp?w=256&q=80&format=webp&compress=true` },
  { name: "Dow", slug: "dow", image: `${MEDIA}/brands/dow_V2.webp?w=256&q=80&format=webp&compress=true` },
];

export const chilliKits = [
  {
    name: "Chilli Flower Drop Control Kit",
    image: `${MEDIA}/wsfbanners/Chilli_Flower_Drop_Control_Kit.webp?q=100&w=1120&format=webp`,
    price: 949,
    mrp: 1799,
    discount: 47,
    tags: ["Borer control", "Reduced flower drop"],
    href: "/category/crop-protection",
  },
  {
    name: "Chilli Heat Stress Managing Kit",
    image: `${MEDIA}/wsfbanners/Chilli_Heat_Stress_Managing_Kit.webp?q=100&w=1120&format=webp`,
    price: 1749,
    mrp: 3299,
    discount: 47,
    tags: ["Stress tolerance", "Better Flower retention"],
    href: "/category/crop-protection",
  },
  {
    name: "Chilli Thrips & Mites control Kit",
    image: `${MEDIA}/wsfbanners/Chilli_Thrips_and_Mites_control_Kit.webp?q=100&w=1120&format=webp`,
    price: 1599,
    mrp: 2429,
    discount: 34,
    tags: ["Thrips & Mite Control", "Better Branching"],
    href: "/category/crop-protection",
  },
  {
    name: "Chilli Leaf Curl Manage & Flowering kit",
    image: `${MEDIA}/wsfbanners/Chilli_Leaf_Curl_Manage_and_Flowering_kit.webp?q=100&w=1120&format=webp`,
    price: 2599,
    mrp: 4999,
    discount: 48,
    tags: ["Sucking pest control", "Better Flowering"],
    href: "/category/crop-protection",
  },
];

export const exclusiveOffers = [
  { name: "Sticky Traps", image: hdMedia(`${MEDIA}/anm/bf78b3f6-0ba8-41a0-a913-045342757bc7.jpg`, 1600) },
  { name: "Seeds", image: hdMedia(`${MEDIA}/anm/64047189-3b7d-4c6f-88ba-22f06752b593.webp`, 1600) },
  { name: "Milking Machines", image: hdMedia(`${MEDIA}/anm/62c64fb6-c260-4f13-ae37-423b5b7bc99f.webp`, 1600) },
];

export const articles = [
  {
    title: "New 5 Percent Gst Rates 2025 Benefits For Farmers In India",
    slug: "gst-rates-2025-farmers",
  },
  {
    title: "Indam 6024 Chilli A Promising Hybrid For Long Harvesting And High Yields",
    slug: "indam-6024-chilli",
  },
  {
    title: "Indam 54 Chilli A High Pungency Hybrid For Versatile Commercial Cultivation",
    slug: "indam-54-chilli",
  },
  {
    title: "Indam Marshal Onion A High Performing Hybrid For Early Maturity",
    slug: "indam-marshal-onion",
  },
  {
    title: "Indam 5 Chilli A High Yielding Hybrid For Dual Purpose Cultivation",
    slug: "indam-5-chilli",
  },
];

export const banners = {
  trustMarker: hdMedia(`${MEDIA}/wsfbanners/home_trustmarker_web_v2_en.webp`),
  topProducts:
    "https://img.magnific.com/premium-photo/green-ripening-agricultural-field-with-growing-crop-culture-florida-usa-farmland-landscape-summer-season-farming-agriculture-industry_127089-39153.jpg?semt=ais_hybrid&w=2400&q=90",
  cropCare: hdMedia(`${MEDIA}/wsfbanners/cropCareBanner_web_v2.webp`),
  cropDoctor: hdMedia(`${MEDIA}/wsfbanners/cropDoctorBanner_web_v2.webp`),
  cropCare2: hdMedia(`${MEDIA}/wsfbanners/cropCareBanner_web_v2.webp`),
  dailyDeals: hdMedia(`${MEDIA}/wsfbanners/daily_deals_hp.webp`, 1600),
  todaysOffer: hdMedia(`${MEDIA}/wsfbanners/todays_offfer_hp.webp`, 1600),
  bumperDeals: hdMedia(`${MEDIA}/wsfbanners/bumper_deals_hp.webp`, 1600),
  app100: hdMedia(`${MEDIA}/wsfbanners/APP100_en_v2.webp`, 1600),
  freeDelivery: hdMedia(`${MEDIA}/wsfbanners/Free%20Delivery_en_v2.webp`, 1600),
  featuredKatyayani: hdMedia(`${MEDIA}/wsfbanners/featured_katyayani_en.webp`),
  /** Golden-hour wheat field for Buy 1 Get 1 campaign */
  bogoWheat: asset("/banners/buy1get1-wheat.jpg"),
  cropCareLocal: asset("/banners/crop-care.jpg"),
  cropDoctorLocal: asset("/banners/crop-doctor.jpg"),
  trackOrderLocal: asset("/banners/track-order.jpg"),
};

/** Mid-page promotional ad tiles (wallpapers) */
export const promoAds = [
  {
    name: "Daily Deals",
    image: asset("/banners/daily-deals.png"),
    href: "/category/offers",
  },
  {
    name: "Today's Offer",
    image: hdMedia(`${MEDIA}/wsfbanners/todays_offfer_hp.webp`, 1600),
    href: "/category/offers",
  },
  {
    name: "Bumper Deals",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEoK7hsxOTrFjX9-LjQZMzh-qj1ns1PgixPK65kVqliw&s=10",
    href: "/category/offers",
  },
];

export const midWallpapers = [
  {
    name: "New Arrivals",
    image: asset("/banners/mid-new-arrivals-cdn.webp"),
    href: "/category/offers",
  },
  {
    name: "Seeds Online",
    image: asset("/banners/mid-seeds-cdn.webp"),
    href: "/category/seeds",
  },
  {
    name: "Tarpaulin",
    image: asset("/banners/mid-tarpaulin-cdn.webp"),
    href: "/category/equipments",
  },
];

export const stats = [
  { value: "400+", label: "Brands" },
  { value: "30M+", label: "Farmers Served" },
  { value: "9K+", label: "Products" },
  { value: "95%+", label: "Pincodes Served" },
];

export const categoryLabels: Record<string, string> = {
  seeds: "Seeds",
  "crop-protection": "Crop Protection",
  "crop-nutrition": "Crop Nutrition",
  equipments: "Equipments",
  "animal-husbandry": "Animal Husbandry",
  organic: "Organic",
  insecticides: "Insecticides",
  fungicides: "Fungicides",
  herbicides: "Herbicides",
  sprayers: "Sprayers",
  "growth-promoters": "Growth Promoters",
  "growth-regulators": "Growth Regulators",
  offers: "Offers",
  "urban-gardening": "Urban Gardening",
  nutrients: "Nutrients",
  "flower-seeds": "Flower Seeds",
  "todays-offer": "Today's Offer",
  "best-selling": "Best Selling",
  "smart-farming": "Smart Farming",
};
