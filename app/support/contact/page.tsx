import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { PageHeader } from "@/components/marketing/Primitives";
import { SupportForm } from "@/components/marketing/SupportForm";

export const metadata: Metadata = { title: "Contact Flowst", description: "Contact Flowst about School demonstrations, partnerships, product questions, privacy, and collaboration." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ reason?: string }> }) {
  const { reason } = await searchParams;
  const partnership = reason === "partnership";

  return <SiteShell>
    <PageHeader eyebrow="Support · Contact" title={partnership ? "Start a partnership conversation." : "Start the right conversation."} intro={partnership ? "Tell us what you are working on, who you serve, and what a useful partnership could look like. We will respond with an honest view of fit, timing, and possible next steps." : "Ask a question, discuss a school demonstration or Games partnership, or tell us what you need from Flowst."} />
    <section className="support-layout marketing-container"><div className="support-copy"><h2>We will route your message by reason.</h2><p>Include the context that will help us respond usefully. If the form cannot deliver, email info@useflowst.com directly.</p></div><SupportForm kind="contact" defaultReason={partnership ? "Partnership inquiry" : ""} /></section>
  </SiteShell>;
}