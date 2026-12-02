import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";
import ProductBuyPanel from "@/components/ProductBuyPanel";
import ProductRail from "@/components/ProductRail";
import ProductImage from "@/components/ProductImage";
import { BRAND_NAME } from "@/data/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-4 text-xs text-bh-muted">
        <Link href="/" className="hover:text-bh-green">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <Link href={`/category/${product.category}`} className="hover:text-bh-green">
          {product.category.replace(/-/g, " ")}
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-bh-ink">{product.name.slice(0, 48)}…</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-bh-border bg-[#fffcf8] p-4 shadow-sm sm:p-6">
          <div className="relative mx-auto aspect-square max-w-lg overflow-hidden rounded-2xl bg-white ring-1 ring-bh-border/50">
            <ProductImage
              src={product.image}
              alt={product.name}
              sizes="(max-width:768px) 100vw, 560px"
              priority
              paddingClass="p-3 sm:p-4"
            />
          </div>
          {product.discount > 0 && (
            <span className="mt-3 inline-block rounded bg-bh-red px-2 py-1 text-xs font-bold text-white">
              {product.discount}% OFF
            </span>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold text-bh-green">{product.brand}</p>
          <h1 className="mt-1 text-2xl font-bold leading-snug text-bh-ink sm:text-3xl">
            {product.name}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-bh-muted">{product.description}</p>
          <div className="mt-6">
            <ProductBuyPanel product={product} />
          </div>
        </div>
      </div>

      {/* Specs */}
      <section className="mt-10 rounded-2xl border border-bh-border bg-[#fffcf8] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-bh-ink">Overview</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] text-left text-sm">
            <tbody>
              {[
                ["Product Name", product.name.split("–")[0].trim()],
                ["Brand", product.brand],
                ["Category", product.subcategory || product.category],
                ["Technical Content", product.technicalContent || product.composition],
                ["Composition", product.composition],
                ["Classification", product.classification],
                ["Toxicity", product.toxicity],
              ].map(([k, v]) => (
                <tr key={k} className="border-b border-bh-border/80">
                  <th className="w-40 py-2.5 pr-4 font-semibold text-bh-ink">{k}</th>
                  <td className="py-2.5 text-bh-muted">{v || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-bh-border bg-[#fffcf8] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-bh-ink">About this product</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-bh-muted">
          {(product.about || []).map((line) => (
            <li key={line}>• {line}</li>
          ))}
        </ul>

        {product.modeOfAction && (
          <>
            <h3 className="mt-5 font-bold text-bh-ink">Mode of Action</h3>
            <p className="mt-2 text-sm text-bh-muted">{product.modeOfAction}</p>
          </>
        )}

        {product.features && product.features.length > 0 && (
          <>
            <h3 className="mt-5 font-bold text-bh-ink">Key Features & Benefits</h3>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {product.features.map((f) => (
                <li
                  key={f}
                  className="rounded-lg border border-bh-border bg-bh-soft/50 px-3 py-2 text-sm text-bh-ink"
                >
                  {f}
                </li>
              ))}
            </ul>
          </>
        )}

        {product.dosageNote && (
          <>
            <h3 className="mt-5 font-bold text-bh-ink">Dosage</h3>
            <p className="mt-2 text-sm text-bh-muted">{product.dosageNote}</p>
          </>
        )}

        {product.crops && product.crops.length > 0 && (
          <>
            <h3 className="mt-5 font-bold text-bh-ink">Recommended Crops</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.crops.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-bh-border bg-white px-3 py-1 text-xs font-medium text-bh-ink"
                >
                  {c}
                </span>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-bh-border bg-[#fffcf8] p-5">
          <h2 className="font-bold text-bh-ink">Safety Precautions</h2>
          <ul className="mt-3 space-y-2 text-sm text-bh-muted">
            {(product.safety || []).map((s) => (
              <li key={s}>• {s}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-bh-border bg-[#fffcf8] p-5">
          <h2 className="font-bold text-bh-ink">Storage</h2>
          <p className="mt-3 text-sm text-bh-muted">{product.storage}</p>
          <p className="mt-4 text-xs text-bh-muted">
            Sold on {BRAND_NAME}. Always follow the manufacturer label.
          </p>
        </div>
      </section>

      {product.faqs && product.faqs.length > 0 && (
        <section className="mt-6 rounded-2xl border border-bh-border bg-[#fffcf8] p-5 sm:p-6">
          <h2 className="text-lg font-bold text-bh-ink">Frequently Asked Questions</h2>
          <div className="mt-4 space-y-3">
            {product.faqs.map((f) => (
              <details
                key={f.q}
                className="rounded-xl border border-bh-border bg-white px-4 py-3"
              >
                <summary className="cursor-pointer text-sm font-semibold text-bh-ink">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm text-bh-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      <div className="mt-4">
        <ProductRail title="Related Products" products={related} href={`/category/${product.category}`} />
      </div>
    </div>
  );
}
