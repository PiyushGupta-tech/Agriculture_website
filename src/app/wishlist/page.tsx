"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-bold text-bh-ink">Wishlist</h1>
      <p className="mt-1 text-sm text-bh-muted">{wishlist.length} saved items</p>

      {wishlist.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-bh-muted">No items in wishlist yet.</p>
          <Link href="/" className="mt-4 inline-block text-bh-green hover:underline">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {wishlist.map((p) => (
            <div key={p.id} className="flex justify-center">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
