import type { ReactNode } from "react";
import Link from "next/link";
import { MarketingActions, type MarketingPrimaryAction } from "./Actions";
import { eyebrowToneClass } from "@/lib/eyebrows";

export function Eyebrow({ children }: { children: ReactNode }) {
  const label = typeof children === "string" ? children : "Flowst";
  return <p className={`marketing-eyebrow ${eyebrowToneClass(label)}`}>{children}</p>;
}

export function PageHero({ eyebrow, title, intro, children, source, className }: { eyebrow: string; title: ReactNode; intro: string; children?: ReactNode; source?: string; className?: string; }) {
  return <section className={`page-hero marketing-container${className ? ` ${className}` : ""}`}>
    <div className="page-hero__copy">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1>{title}</h1>
      <p>{intro}</p>
      {source ? <MarketingActions source={source} /> : null}
    </div>
    {children ? <div className="page-hero__visual">{children}</div> : null}
  </section>;
}

export function Chapter({ eyebrow, title, copy, children, reverse = false, id }: { eyebrow?: string; title: string; copy: string; children?: ReactNode; reverse?: boolean; id?: string; }) {
  return <section id={id} className={`chapter marketing-container${reverse ? " chapter--reverse" : ""}`}>
    <div className="chapter__copy">
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2>{title}</h2>
      <p>{copy}</p>
    </div>
    {children ? <div className="chapter__visual">{children}</div> : null}
  </section>;
}

export function LinkArrow({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="link-arrow" href={href}>{children}<span aria-hidden="true">↗</span></Link>;
}

export function PointList({ items }: { items: readonly string[] }) {
  return <ul className="point-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function VisualPanel({ label, title, items, tone = "blue" }: { label: string; title: string; items: readonly string[]; tone?: "blue" | "amber" | "mint" | "lavender" | "mint"; }) {
  return <div className={`visual-panel visual-panel--${tone}`}>
    <span>{label}</span>
    <strong>{title}</strong>
    <div className="visual-panel__stack">{items.map((item, index) => <div key={item}><i>{String(index + 1).padStart(2, "0")}</i>{item}</div>)}</div>
  </div>;
}

export function ClosingStatement({ title, copy, source, primaryLabel, primaryAction, secondaryHref, secondaryLabel, secondaryFirst = false }: { title: string; copy: string; source: string; primaryLabel?: string; primaryAction?: MarketingPrimaryAction; secondaryHref?: string; secondaryLabel?: string; secondaryFirst?: boolean; }) {
  return <section className="closing-statement marketing-container">
    <div className="closing-statement__copy">
      <p className="closing-statement__intro">{copy}</p>
      <h2>{title}</h2>
      <MarketingActions source={source} primaryLabel={primaryLabel} primaryAction={primaryAction} secondaryHref={secondaryHref} secondaryLabel={secondaryLabel} secondaryFirst={secondaryFirst} />
    </div>
    <div className="closing-statement__image">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/brand/flowsthero.png" alt="The Flowst learning experience" />
    </div>
  </section>;
}

export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return <section className="simple-hero marketing-container"><h1>{title}</h1><p>{intro}</p></section>;
}


