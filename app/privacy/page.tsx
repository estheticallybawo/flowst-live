import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { PageHeader } from "@/components/marketing/Primitives";
export const metadata: Metadata = { title: "Privacy | Flowst", description: "Draft Flowst privacy notice for review before deployment." };
export default function PrivacyPage() { return <SiteShell>
  <PageHeader title="Privacy at Flowst." intro="How Flowst intends to collect, use, protect, and separate information across its website and learning experiences." />
  <article className="legal-copy marketing-container">
    <p className="legal-review-note"><strong>Review gate:</strong> This is a working product-specific draft. Effective date: [INSERT DATE]. It must be reviewed by qualified legal counsel before deployment.</p>
    <h2>1. Scope</h2><p>This notice covers the Flowst marketing website, waitlist, support requests, current learning demo, and the planned School, Home, Canvas, and Projects experiences.</p>
    <h2>2. Information we collect</h2><p>Depending on the experience, Flowst may collect contact details, organization information, support messages, device and usage data, curriculum material provided by authorized users, learning interactions, responses, feedback, and progress evidence.</p>
    <h2>3. Why we use it</h2><p>We use information to provide requested experiences, respond to support, maintain security, improve accessibility and product quality, deliver notifications users request, and adapt learning within stated objectives.</p>
    <h2>4. School data and authority</h2><p>School experiences are intended to operate under agreements with participating institutions. Teachers and authorized school staff govern curriculum, objectives, review, and instructional decisions. Roles and responsibilities must be documented for each deployment.</p>
    <h2>5. Public and private information</h2><p>Academic records, learning evidence, and Canvas creations are private by default. A learner&apos;s creative work is shared only through an intentional, consent-aware experience, separate from school and home academic records.</p>
    <h2>6. AI and adaptation</h2><p>Flowst may process learning interactions to generate explanations, visuals, hints, or evidence summaries. It is not intended to diagnose learners or assign fixed learning-style labels.</p>
    <h2>7. Sharing and service providers</h2><p>We may use vetted service providers for hosting, email, analytics, security, and AI functions. Contractual and technical safeguards should limit each provider to the information necessary for its role. We do not sell personal information.</p>
    <h2>8. Retention, security, and rights</h2><p>Retention periods will be defined by purpose and applicable agreements. Flowst will use reasonable administrative, technical, and organizational safeguards. Requests to access, correct, delete, or object should be sent to <a href="mailto:info@useflowst.com">info@useflowst.com</a>, subject to applicable law.</p>
    <h2>9. Children and learners</h2><p>Any experience for children must include age-appropriate design, lawful consent and authorization, and school or guardian controls appropriate to the context before launch.</p>
    <h2>10. Contact and changes</h2><p>Questions can be sent to info@useflowst.com. Material changes will be dated and explained here before taking effect.</p>
  </article>
</SiteShell>; }


