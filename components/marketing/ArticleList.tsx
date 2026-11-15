import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import type { Article } from "@/lib/articles";

export function ArticleTitleText({ article }: { article: Article }) {
  const { title, titleAccent } = article;
  if (!titleAccent || !title.endsWith(titleAccent)) return title;

  return (
    <>
      {title.slice(0, -titleAccent.length)}
      <span className="journal-title-accent">{titleAccent}</span>
    </>
  );
}

export function ArticleMeta({ article }: { article: Article }) {
  return (
    <div className="journal-meta">
      <time dateTime={article.publishedTime}>{article.publishedAt}</time>
      <span>{article.readingTime}</span>
    </div>
  );
}

export function ArticleList({ articles, showExcerpts = false }: {
  articles: readonly Article[];
  showExcerpts?: boolean;
}) {
  return (
    <ul className="journal-list">
      {articles.map((article) => (
        <li key={article.slug}>
          <Link className="journal-row" href={`/articles/${article.slug}`} aria-labelledby={`article-link-${article.slug}`}>
            <div className="journal-row__text">
              <h3 id={`article-link-${article.slug}`}>{article.title}</h3>
              {showExcerpts && <p>{article.excerpt}</p>}
            </div>
            <ArticleMeta article={article} />
            <span className="journal-arrow" aria-hidden="true"><ArrowUpRightIcon size={19} /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
