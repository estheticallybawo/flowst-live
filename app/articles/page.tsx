import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement } from "@/components/marketing/Primitives";
import { ArticleList, ArticleMeta, ArticleTitleText } from "@/components/marketing/ArticleList";
import { ARTICLES } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Articles | The Flowst Experience",
  description:
    "Perspectives and inside thoughts on human potential, AI, learning science, and the next generation of builders.",
};

export default function ArticlesIndexPage() {
  const [featured, ...archive] = ARTICLES;

  return (
    <SiteShell>
      <header className="journal-heading marketing-container">
        <h1>Articles &amp;<br /> <span className="journal-title-accent">perspectives</span></h1>
        <p>
          Articles from The Flowst Experience on how we learn, what we build with AI,
          and what young people need to find their own direction.
        </p>
      </header>

      {featured ? (
        <article className="journal-feature marketing-container">
          <Link
            className="journal-feature__link"
            href={`/articles/${featured.slug}`}
            aria-labelledby="journal-feature-title"
          >
            <div className="journal-feature__copy">
              <p className="journal-feature__label">Latest essay</p>
              <h2 id="journal-feature-title"><ArticleTitleText article={featured} /></h2>
              <p className="journal-feature__summary">{featured.subtitle}</p>
              <ArticleMeta article={featured} />
              <span className="journal-feature__action" aria-hidden="true">
                Read the essay <span className="journal-arrow"><ArrowUpRightIcon size={19} /></span>
              </span>
            </div>
            {featured.cover && (
              <div className="journal-feature__image">
                <Image src={featured.cover.src} alt="" fill sizes="(max-width: 760px) 92vw, 54vw" preload />
              </div>
            )}
          </Link>
        </article>
      ) : (
        <p className="journal-archive marketing-container">New articles will appear here as they’re published.</p>
      )}

      {archive.length > 0 && (
        <section className="journal-archive marketing-container" aria-labelledby="journal-archive-title">
          <h2 id="journal-archive-title">Earlier articles</h2>
          <ArticleList articles={archive} showExcerpts />
        </section>
      )}

      <ClosingStatement
        title="Stay in the loop as we publish."
        copy="Get new articles, field notes, and perspectives from The Flowst Experience directly in your inbox."
        source="useflowst.com/articles"
      />
    </SiteShell>
  );
}
