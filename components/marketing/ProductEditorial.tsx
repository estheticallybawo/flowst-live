import type { ReactNode } from "react";
import { Eyebrow } from "@/components/marketing/Primitives";
import { ProductHeroImage } from "@/components/marketing/ProductHeroImage";

export interface ProductEditorialStep {
  title: string;
  copy: string;
}

export interface ProductEditorialChapter {
  id: string;
  eyebrow: string;
  title: string;
  copy: string;
  points?: readonly string[];
  steps?: readonly ProductEditorialStep[];
}

interface ProductEditorialLayoutProps {
  product: "school" | "home" | "games" | "projects" | "adaptation" | "airs";
  productName: string;
  title: string;
  accent: string;
  intro: string;
  eyebrow?: string;
  cover?: ReactNode;
  image?: string;
  imageAlt?: string;
  imageLabel?: string;
  railEyebrow: string;
  railTitle: string;
  chapters: readonly ProductEditorialChapter[];
}

export function ProductEditorialLayout({ product, productName, title, accent, intro, eyebrow, cover, image, imageAlt, imageLabel, railEyebrow, railTitle, chapters }: ProductEditorialLayoutProps) {
  const railTitleId = `${product}-editorial-title`;

  return (
    <>
      <section className="product-editorial-hero marketing-container" data-product={product}>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1>{title}<br /><strong>{accent}</strong></h1>
        <p>{intro}</p>
        <nav className="product-editorial-hero__pagination" aria-label={`Jump through ${productName}`}>
          {chapters.map((chapter, index) => (
            <a href={`#${chapter.id}`} key={chapter.id} aria-label={`${String(index + 1).padStart(2, "0")}: ${chapter.title}`}>
              {String(index + 1).padStart(2, "0")}
            </a>
          ))}
        </nav>
      </section>

      {cover || image ? (
        <section className="product-editorial-cover marketing-container" aria-label={`${productName} in practice`}>
          {cover ?? (image ? <ProductHeroImage src={image} alt={imageAlt ?? ""} label={imageLabel ?? productName} product={product} /> : null)}
        </section>
      ) : null}

      <section className="product-editorial marketing-container" data-product={product} aria-labelledby={railTitleId}>
        <aside className="product-editorial__rail">
          <Eyebrow>{railEyebrow}</Eyebrow>
          <h2 id={railTitleId}>{railTitle}</h2>
          <ol>
            {chapters.map((chapter, index) => (
              <li key={chapter.id}>
                <a href={`#${chapter.id}`} aria-label={`Jump to ${chapter.title}`}>
                  {String(index + 1).padStart(2, "0")}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="product-editorial__chapters">
          {chapters.map((chapter, index) => (
            <article className={`product-editorial__chapter${chapter.steps ? " product-editorial__chapter--steps" : ""}`} id={chapter.id} key={chapter.id}>
              <div className="product-editorial__chapter-meta">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{chapter.eyebrow}</p>
              </div>
              <h3>{chapter.title}</h3>
              <p className="product-editorial__chapter-copy">{chapter.copy}</p>

              {chapter.points ? (
                <ol className="product-editorial__points">
                  {chapter.points.map((point) => <li key={point}>{point}</li>)}
                </ol>
              ) : null}

              {chapter.steps ? (
                <ol className="product-editorial__steps">
                  {chapter.steps.map((step, stepIndex) => (
                    <li key={step.title}>
                      <span>{String(stepIndex + 1).padStart(2, "0")}</span>
                      <div><h4>{step.title}</h4><p>{step.copy}</p></div>
                    </li>
                  ))}
                </ol>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
