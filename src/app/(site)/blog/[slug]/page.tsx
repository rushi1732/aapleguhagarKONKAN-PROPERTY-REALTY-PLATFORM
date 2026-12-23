import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { getArticleBySlug, getPublishedArticles } from "@/lib/repository";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SITE_URL } from "@/lib/env";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Guide Not Found" };

  const rawTitle = article.seo_title || article.title;
  const description = article.seo_description || article.excerpt;
  return {
    title: /aaple guhagar/i.test(rawTitle) ? { absolute: rawTitle } : rawTitle,
    description,
    keywords: article.focus_keyword ? [article.focus_keyword] : undefined,
    alternates: { canonical: `${SITE_URL}/blog/${article.slug}` },
    openGraph: {
      type: "article",
      title: rawTitle,
      description,
      url: `${SITE_URL}/blog/${article.slug}`,
      publishedTime: article.published_at,
      modifiedTime: article.updated_at,
      images: article.cover_image_url
        ? [{ url: article.cover_image_url, alt: article.cover_image_alt || article.title }]
        : undefined,
    },
  };
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  // Safe React JSX inline parser for **bold** tokens (no dangerouslySetInnerHTML)
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-forest">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function SafeMarkdownBody({ markdown }: { markdown: string }) {
  const blocks = markdown.trim().split(/\n\n+/);
  return (
    <div className="space-y-5 text-[15px] leading-7 text-charcoal/90">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="pt-4 font-display text-2xl font-semibold text-forest"
            >
              {trimmed.slice(3)}
            </h2>
          );
        }
        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="pt-2 font-display text-xl font-semibold text-forest"
            >
              {trimmed.slice(4)}
            </h3>
          );
        }
        const lines = trimmed.split("\n");
        if (lines.every((l) => l.trim().startsWith("- ") || l.trim().startsWith("* "))) {
          return (
            <ul key={idx} className="list-disc space-y-2 pl-6">
              {lines.map((l, i) => (
                <li key={i}>{renderInlineFormatting(l.trim().slice(2))}</li>
              ))}
            </ul>
          );
        }
        return <p key={idx}>{renderInlineFormatting(trimmed)}</p>;
      })}
    </div>
  );
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allArticles] = await Promise.all([
    getArticleBySlug(slug),
    getPublishedArticles(),
  ]);

  if (!article) notFound();

  const related = allArticles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const formattedDate = new Date(article.published_at).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seo_description || article.excerpt,
    image: article.cover_image_url
      ? article.cover_image_url.startsWith("http")
        ? article.cover_image_url
        : `${SITE_URL}${article.cover_image_url}`
      : undefined,
    datePublished: article.published_at,
    dateModified: article.updated_at,
    author: {
      "@type": "Organization",
      name: "Aaple Guhagar",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Aaple Guhagar",
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
  };

  return (
    <div className="pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article>
        <section className="border-b border-rule bg-parchment/60">
          <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Guides & Blog", href: "/blog" },
                { label: article.title, href: `/blog/${article.slug}` },
              ]}
            />
            <div className="mt-5 flex flex-wrap items-center gap-4 text-[11px] tracking-[0.14em] text-gold-dark uppercase">
              <span>{article.category}</span>
              <span className="inline-flex items-center gap-1 text-muted">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.reading_time}
              </span>
              <span className="text-muted">Published {formattedDate}</span>
            </div>
            <h1 className="mt-4 font-display text-3xl leading-tight font-semibold text-forest sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal/85">
              {article.excerpt}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-5 pt-8 sm:px-8">
          <div className="relative aspect-[16/9] overflow-hidden border border-rule bg-forest-deep">
            <Image
              src={article.cover_image_url || "/images/hero-guhagar-coast.jpg"}
              alt={article.cover_image_alt || article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
          <SafeMarkdownBody markdown={article.body_markdown} />

          <div className="mt-12 border border-rule bg-parchment/60 p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-gold-dark uppercase">
              Note
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              This guide is published for general buyer awareness. Before executing
              any property transaction in Maharashtra, verify title deeds, zoning,
              CRZ status, and measurements through an independent licensed advocate
              and revenue records.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 bg-forest px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-ivory uppercase hover:bg-forest-soft"
              >
                <span>Browse Properties</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center border border-forest px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-forest uppercase hover:bg-forest hover:text-ivory transition-colors"
              >
                Speak With Our Desk
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-forest uppercase hover:text-gold-dark"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Konkan Guides</span>
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-rule bg-parchment/45">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12">
            <h2 className="font-display text-2xl font-semibold text-forest">
              More Konkan Property Guides
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="border border-rule bg-ivory p-5 transition-colors hover:border-forest"
                >
                  <p className="text-[10px] tracking-[0.16em] text-gold-dark uppercase">
                    {r.category}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-forest">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {r.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
