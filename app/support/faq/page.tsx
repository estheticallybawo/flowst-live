import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { PageHeader } from "@/components/marketing/Primitives";
import { FAQ_CATEGORIES } from "@/lib/faq";
export const metadata: Metadata = { title: "Flowst FAQ | Help and answers", description: "Answers about Flowst School, Home, Games, agents, adaptation, privacy, and demo access." };
export default function FaqPage() { return <SiteShell>
  <PageHeader eyebrow="Support · FAQ" title="Questions, answered in context." intro="Browse the essentials about the Flowst vision, the current demo, privacy boundaries, and how each experience is intended to work." />
  <section className="marketing-container" style={{ paddingBottom: "7rem" }}>
    <div className="data-grid">{FAQ_CATEGORIES.map((category) => <section className="data-card" key={category.title}><h2>{category.title}</h2><div className="faq-preview" style={{ marginTop: "1rem" }}>{category.items.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>)}</div>
  </section>
</SiteShell>; }

