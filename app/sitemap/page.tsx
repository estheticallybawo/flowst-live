import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/marketing/SiteShell";
import { UpcomingProducts } from "@/components/marketing/UpcomingProducts";
import { LEGAL_LINKS, NAVIGATION_GROUPS, PRIMARY_LINKS } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Sitemap | Flowst",
  description: "Find Flowst experiences, agents, company information, and support in one place.",
  alternates: { canonical: "/sitemap" },
};

const groups = [
  {
    label: "Start here",
    items: [
      { label: "Home", href: "/" },
      { label: "Current learning demo", href: "/demo-access" },
    ],
  },
  ...NAVIGATION_GROUPS.map((group) => ({
    ...group,
    items: group.label === "Intelligence"
      ? [{ label: "Meet all agents", href: "/agents" }, ...group.items]
      : group.items,
  })),
  { label: "Company", items: PRIMARY_LINKS },
  { label: "Legal", items: LEGAL_LINKS },
];

export default function SitemapPage() {
  return (
    <SiteShell>
      <header className="sitemap-header marketing-container">
        <h1>Sitemap.</h1>
        <p>Every part of Flowst, in one place. Find an experience, meet the agents, or get the help you need.</p>
      </header>
      <nav className="sitemap-directory marketing-container" aria-label="Sitemap">
        {groups.map((group) => (
          <section className="sitemap-directory__group" key={group.label} aria-labelledby={`sitemap-${group.label.toLowerCase().replaceAll(" ", "-")}`}>
            <h2 id={`sitemap-${group.label.toLowerCase().replaceAll(" ", "-")}`}>{group.label}</h2>
            <ul>
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}<span aria-hidden="true">↗</span></Link>
                </li>
              ))}
            </ul>
            {group.label === "Use Cases" ? <UpcomingProducts /> : null}
          </section>
        ))}
      </nav>
      <p className="sitemap-xml-link marketing-container"><a href="/sitemap.xml">View XML sitemap<span aria-hidden="true"> ↗</span></a></p>
    </SiteShell>
  );
}
