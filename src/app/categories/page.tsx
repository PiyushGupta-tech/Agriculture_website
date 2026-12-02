import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/site";

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-bold text-bh-ink">All Categories</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            className="overflow-hidden rounded-2xl border border-bh-border bg-[#fffcf8] transition hover:border-bh-green hover:shadow-md"
          >
            <span className="relative block aspect-square">
              <Image src={c.image} alt={c.name} fill className="object-cover" sizes="200px" />
            </span>
            <span className="block p-3 text-center text-sm font-semibold text-bh-ink">{c.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
