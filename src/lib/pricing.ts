/** Normalize pack-size labels into a comparable amount (grams / ml / seeds / units). */

type ParsedSize = {
  amount: number;
  kind: "mass" | "volume" | "count" | "seeds" | "unknown";
};

function parseSize(raw: string): ParsedSize {
  const s = raw.trim().toLowerCase().replace(/,/g, "");

  // e.g. "16 mm, 4 ltr/hr, 30 cm" — not a simple pack; treat as unknown
  if ((s.match(/\d/g) || []).length > 4) {
    return { amount: 1, kind: "unknown" };
  }

  const seeds = s.match(/^([\d.]+)\s*seeds?$/);
  if (seeds) return { amount: parseFloat(seeds[1]), kind: "seeds" };

  const ltr = s.match(/^([\d.]+)\s*(ltr|l|litre|liter)s?$/);
  if (ltr) return { amount: parseFloat(ltr[1]) * 1000, kind: "volume" };

  const ml = s.match(/^([\d.]+)\s*ml$/);
  if (ml) return { amount: parseFloat(ml[1]), kind: "volume" };

  const kg = s.match(/^([\d.]+)\s*kg$/);
  if (kg) return { amount: parseFloat(kg[1]) * 1000, kind: "mass" };

  const gm = s.match(/^([\d.]+)\s*(gm|gms|g)s?$/);
  if (gm) return { amount: parseFloat(gm[1]), kind: "mass" };

  const unit = s.match(/^([\d.]+)\s*units?$/);
  if (unit) return { amount: parseFloat(unit[1]), kind: "count" };

  const bare = s.match(/^([\d.]+)$/);
  if (bare) return { amount: parseFloat(bare[1]), kind: "count" };

  // Dimension packs like "1 mtr × 100 mtr"
  const area = s.match(/^([\d.]+)\s*mtr?\s*[x×]\s*([\d.]+)\s*mtr?/);
  if (area) return { amount: parseFloat(area[1]) * parseFloat(area[2]), kind: "count" };

  // Shoe / UK sizes — use numeric part as relative tier
  const uk = s.match(/(\d+)/);
  if (uk && /uk|fg/i.test(s)) return { amount: parseFloat(uk[1]), kind: "count" };

  if (/one\s*unit|1\s*unit/.test(s)) return { amount: 1, kind: "count" };

  return { amount: 1, kind: "unknown" };
}

function roundRupee(n: number): number {
  return Math.max(1, Math.round(n));
}

/**
 * Scale a base list price from the product's default size to another pack size.
 * Uses volume/mass/seed ratios when units match; otherwise falls back to size-index tiers.
 */
export function priceForSize(
  basePrice: number,
  baseSize: string,
  selectedSize: string,
  allSizes?: string[]
): number {
  if (!selectedSize || selectedSize === baseSize) return basePrice;

  const base = parseSize(baseSize);
  const selected = parseSize(selectedSize);

  if (
    base.kind !== "unknown" &&
    selected.kind !== "unknown" &&
    base.kind === selected.kind &&
    base.amount > 0
  ) {
    const ratio = selected.amount / base.amount;
    // Mild bulk discount for larger packs (keeps bigger sizes from feeling linear-harsh)
    const bulk =
      ratio >= 4 ? 0.88 : ratio >= 2 ? 0.92 : ratio >= 1.5 ? 0.95 : ratio <= 0.5 ? 1.05 : 1;
    return roundRupee(basePrice * ratio * bulk);
  }

  // Fallback: position in size list (later options cost more)
  const sizes = allSizes && allSizes.length ? allSizes : [baseSize, selectedSize];
  const baseIdx = Math.max(0, sizes.indexOf(baseSize));
  const selIdx = Math.max(0, sizes.indexOf(selectedSize));
  if (selIdx === baseIdx) return basePrice;
  const step = 1 + (selIdx - baseIdx) * 0.18;
  return roundRupee(basePrice * Math.max(0.55, step));
}

export function pricingForSize(
  product: { price: number; mrp: number; size: string; sizes?: string[]; discount?: number },
  selectedSize: string
) {
  const sizes = product.sizes || [product.size];
  const price = priceForSize(product.price, product.size, selectedSize, sizes);
  const mrp = priceForSize(product.mrp, product.size, selectedSize, sizes);
  const discount =
    mrp > price ? Math.round(((mrp - price) / mrp) * 100) : product.discount || 0;
  return { price, mrp, discount };
}
