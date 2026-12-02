import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { brands } from "@/data/site";

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = brands.find((b) => b.slug === slug);
  const name = brand?.name || slug;
  const list = products.filter(
    (p) =>
      p.brand.toLowerCase().includes(name.toLowerCase()) ||
      p.brand.toLowerCase().replace(/\s+/g, "-") === slug
  );
  const shown = list.length ? list : products.slice(0, 12);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-3 text-xs text-bh-muted">
        <Link href="/brands" className="hover:text-bh-green">
          Brands
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-bh-ink">{name}</span>
      </nav>
      <h1 className="text-2xl font-bold text-bh-ink">{name}</h1>
      <p className="mt-1 text-sm text-bh-muted">{shown.length} products</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {shown.map((p) => (
          <div key={p.id} className="flex justify-center">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
