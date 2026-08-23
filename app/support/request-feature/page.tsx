import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { PageHeader } from "@/components/marketing/Primitives";
import { SupportForm } from "@/components/marketing/SupportForm";
export const metadata: Metadata = { title: "Request a Feature | Flowst Support", description: "Describe a Flowst problem, proposed improvement, who it helps, and why it matters." };
export default function FeaturePage() { return <SiteShell>
  <PageHeader eyebrow="Support · Request a Feature" title="Help shape what Flowst becomes." intro="Start with the problem. Tell us who it affects, what would improve the experience, and why it matters." />
  <section className="support-layout marketing-container"><div className="support-copy"><h2>Specific context makes ideas more useful.</h2><p>Requests are reviewed as product input, not treated as promised roadmap items. We may follow up when we need to understand the need better.</p></div><SupportForm kind="feature_request" /></section>
</SiteShell>; }

