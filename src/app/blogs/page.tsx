import Link from "next/link";
import { articles } from "@/data/site";

export default function BlogsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="text-2xl font-bold text-bh-ink">Blogs & Articles</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <Link
            key={a.slug}
            href={`/blogs/${a.slug}`}
            className="overflow-hidden rounded-2xl border border-bh-border bg-[#fffcf8] hover:border-bh-green"
          >
            <div className="h-36 bg-gradient-to-br from-bh-green-deep via-bh-green to-bh-orange" />
            <div className="p-4">
              <h2 className="font-semibold text-bh-ink">{a.title}</h2>
              <p className="mt-2 text-xs text-bh-muted">Agri knowledge · Read more</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
