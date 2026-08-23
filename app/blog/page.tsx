import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { ClosingStatement, PageHeader } from "@/components/marketing/Primitives";
export const metadata: Metadata = { title: "Flowst Blog | Learning, teaching, and thoughtful AI", description: "Ideas from Flowst about adaptive learning, teaching, active practice, and responsible AI." };
export default function BlogPage() { return <SiteShell>
  <PageHeader eyebrow="Flowst Blog" title="Ideas for learning that moves." intro="The Flowst Blog will explore active learning, teacher authority, adaptive systems, cognitive play, accessibility, and responsible uses of AI in education." />
  <section className="marketing-container"><div className="empty-state"><p className="marketing-eyebrow marketing-eyebrow--amber">In preparation</p><h2>The first articles are being prepared.</h2><p>We are taking the time to publish useful, grounded work rather than placeholder posts. Join the notification list to hear when the first piece is ready.</p></div></section>
  <ClosingStatement title="Be there for the first article." copy="Get product and publishing notes from Flowst, occasionally and with purpose." source="useflowst.com/blog" />
</SiteShell>; }

