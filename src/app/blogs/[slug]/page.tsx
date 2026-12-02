import Link from "next/link";
import { articles, BRAND_NAME } from "@/data/site";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug) || articles[0];

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <Link href="/blogs" className="text-sm text-bh-green hover:underline">
        ← All articles
      </Link>
      <div className="mt-4 h-48 rounded-2xl bg-gradient-to-br from-bh-green-deep via-bh-green to-bh-orange" />
      <h1 className="mt-6 text-2xl font-bold text-bh-ink sm:text-3xl">{article.title}</h1>
      <p className="mt-4 text-sm leading-relaxed text-bh-muted">
        This is a demo article on {BRAND_NAME}. In production, full agronomy content would load
        here — crop practices, pest management tips, scheme updates and farmer success stories —
        matching the knowledge hub experience farmers expect from a marketplace like this.
      </p>
    </article>
  );
}
