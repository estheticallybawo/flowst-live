import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/marketing/SiteShell";
import { Eyebrow } from "@/components/marketing/Primitives";
import { FAQ_CATEGORIES } from "@/lib/faq";

export const metadata: Metadata = {
  title: "Flowst FAQ | Help and answers",
  description: "Answers about Flowst School, Home, Canvas, agents, adaptation, privacy, and demo access.",
};

const categoryId = (title: string) => title.toLowerCase().replaceAll(" ", "-");
const questionCount = FAQ_CATEGORIES.reduce((total, category) => total + category.items.length, 0);

export default function FaqPage() {
  return <SiteShell>
    <header className="faq-hero marketing-container">
      <div className="faq-hero__copy">

        <h1>Answers for the questions that matter first.</h1>
        <p>Start with how Flowst works in schools, then explore the wider learning experience, privacy boundaries, and what you can try today.</p>
      </div>
      <div className="faq-hero__overview" aria-label="FAQ overview">
        <p>Inside this guide</p>
        <strong>{String(questionCount).padStart(2, "0")}</strong>
        <span>answers across {FAQ_CATEGORIES.length} topics</span>
      </div>
    </header>

    <section className="faq-directory marketing-container" aria-label="Frequently asked questions">
      <aside className="faq-directory__rail">
        <div>
          <Eyebrow>Browse by topic</Eyebrow>
          <nav aria-label="FAQ topics">
            {FAQ_CATEGORIES.map((category, index) => <a key={category.title} href={`#${categoryId(category.title)}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {category.title}
            </a>)}
          </nav>
        </div>
        <div className="faq-directory__help">
          <p>Still need a clear answer?</p>
          <Link href="/support/contact">Talk to the Flowst team <span aria-hidden="true">↗</span></Link>
        </div>
      </aside>

      <div className="faq-directory__content">
        {FAQ_CATEGORIES.map((category, categoryIndex) => <section className="faq-group" id={categoryId(category.title)} key={category.title}>
          <header>
            <span>{String(categoryIndex + 1).padStart(2, "0")}</span>
            <h2>{category.title}</h2>
          </header>
          <div className="faq-group__questions">
            {category.items.map((item) => <details key={item.question}>
              <summary><span>{item.question}</span><i aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>)}
          </div>
        </section>)}
      </div>
    </section>
  </SiteShell>;
}

