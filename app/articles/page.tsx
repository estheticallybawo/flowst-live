import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement, Eyebrow, LinkArrow } from "@/components/marketing/Primitives";
import { ARTICLES } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Articles | The Flowst Experience",
  description:
    "Perspectives, founder essays, and inside thoughts on human potential, AI, learning science, and the next generation of builders.",
};

export default function ArticlesIndexPage() {
  return (
    <SiteShell>
      <header className="articles-header marketing-container">
        <Eyebrow>The Flowst Experience · Writing</Eyebrow>
        <h1>Articles &amp; <strong>Perspectives</strong></h1>
        <p>
          Inside thoughts from building Flowst: questioning assumptions about artificial intelligence,
          learning, human agency, and how we prepare the next generation to build what comes next.
        </p>
      </header>

      <section className="articles-list marketing-container" aria-label="Articles list">
        {ARTICLES.map((article) => (
          <article className="article-card" key={article.slug}>
            <div className="article-card__meta">
              <span className="article-card__date">{article.publishedAt}</span>
              <span className="article-card__separator">·</span>
              <span className="article-card__read">{article.readingTime}</span>
            </div>
            <h2 className="article-card__title">
              <Link href={`/articles/${article.slug}`}>{article.title}</Link>
            </h2>
            <p className="article-card__excerpt">{article.excerpt}</p>
            <div className="article-card__footer">
              <div className="article-card__author">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={article.author.image} alt={article.author.name} />
                <div>
                  <strong>{article.author.name}</strong>
                  <span>{article.author.role}</span>
                </div>
              </div>
              <LinkArrow href={`/articles/${article.slug}`}>Read article</LinkArrow>
            </div>
          </article>
        ))}
      </section>

      <ClosingStatement
        title="Stay in the loop as we publish."
        copy="Get new articles, field notes, and perspectives from The Flowst Experience directly in your inbox."
        source="useflowst.com/articles"
      />
    </SiteShell>
  );
}
