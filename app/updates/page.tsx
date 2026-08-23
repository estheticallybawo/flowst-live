import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement, PageHeader } from "@/components/marketing/Primitives";
export const metadata: Metadata = { title: "Flowst Product Updates", description: "Follow releases and progress across Flowst School, Home, Games, and the agent system." };
export default function UpdatesPage() { return <SiteShell>
  <PageHeader eyebrow="Product Updates" title="Follow what Flowst is becoming." intro="This will be the home for clear release notes across School pilots, Home learning, Games experiences, and improvements to Miro, Sofia, Amira, Neo, and Kai." />
  <section className="marketing-container"><div className="empty-state"><p className="marketing-eyebrow marketing-eyebrow--mint">Release notes are coming</p><h2>No fabricated changelog. Just real updates when they ship.</h2><p>The expanded product system is in development. We will publish dated, specific notes here as meaningful changes become available.</p></div></section>
  <ClosingStatement title="Get the next real product update." copy="Join the Flowst notification list for new experiences, pilots, and releases." source="useflowst.com/updates" />
</SiteShell>; }

