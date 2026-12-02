"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { searchProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";

function SearchResults() {
  const q = useSearchParams().get("q") ?? "";
  const results = searchProducts(q);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-bold text-bh-ink">Search results</h1>
      <p className="mt-1 text-sm text-bh-muted">
        {q ? (
          <>
            Showing results for <span className="font-semibold text-bh-ink">&quot;{q}&quot;</span> —{" "}
            {results.length} found
          </>
        ) : (
          "Type a product or brand in the search bar"
        )}
      </p>

      {results.length === 0 ? (
        <div className="mt-10 text-center">
          <p className="text-bh-muted">No products found.</p>
          <Link href="/" className="mt-4 inline-block text-bh-green hover:underline">
            Back to home
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {results.map((p) => (
            <div key={p.id} className="flex justify-center">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={null}>
      <SearchResults />
    </Suspense>
  );
}
