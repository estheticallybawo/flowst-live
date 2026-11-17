import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import { PageHeader } from "@/components/marketing/Primitives";
export const metadata: Metadata = {
  title: "Terms | Flowst",
  description: "Rules for using the Flowst website, demo, and learning experiences.",
};
export default function TermsPage() {
  return (
    <SiteShell>
      <PageHeader
        title="Terms for using Flowst."
        intro="The rules for using the website, current demo, and future Flowst learning experiences."
      />
      <article className="legal-copy marketing-container">
        <h2>1. Agreement and eligibility</h2>
        <p>
          By using Flowst, you agree to these Terms and the Privacy notice. Age,
          school, guardian, and organizational authorization requirements will
          apply to relevant experiences.
        </p>
        <h2>2. The service</h2>
        <p>
          Flowst provides evolving learning experiences across School, Home,
          Canvas, and a current guided-learning demo. Features may change, and
          preview experiences may be incomplete or temporarily unavailable.
        </p>
        <h2>3. Accounts and access</h2>
        <p>
          You are responsible for accurate information, authorized access, and
          reasonable protection of credentials or demo codes. Do not share
          access in a way that bypasses stated limits.
        </p>
        <h2>4. Acceptable use</h2>
        <p>
          Do not misuse Flowst, attempt unauthorized access, disrupt the
          service, submit unlawful or harmful material, infringe rights, or use
          generated output to deceive, harass, or make high-stakes decisions
          without appropriate human review.
        </p>
        <h2>5. School responsibilities</h2>
        <p>
          Schools and authorized educators are responsible for lawful curriculum
          use, appropriate learner access, required permissions, teacher review,
          and instructional decisions. Flowst does not replace professional
          educational judgment.
        </p>
        <h2>6. Content and intellectual property</h2>
        <p>
          You retain rights in material you lawfully submit. You grant Flowst
          the limited permission needed to process it for the requested
          experience. Flowst branding, software, and original materials remain
          protected.
        </p>
        <h2>7. AI-generated material</h2>
        <p>
          AI output can be incomplete or wrong. Users should review important
          content, and teachers should review classroom material. Flowst does not
          guarantee a particular academic, professional, or certification
          outcome.
        </p>
        <h2>8. Canvas creations and conduct</h2>
        <p>
          Canvas should not be used to create, share, or request abusive,
          infringing, exploitative, or unsafe material. Flowst may remove
          harmful content or restrict access to protect learners and
          participants.
        </p>
        <h2>9. Suspension</h2>
        <p>
          Flowst may restrict access for misuse, security risk, or legal
          necessity.
        </p>
        <h2>10. Contact and changes</h2>
        <p>
          Questions can be sent to{" "}
          <a href="mailto:info@useflowst.com">info@useflowst.com</a>. Material
          changes will be dated and communicated appropriately.
        </p>
      </article>
    </SiteShell>
  );
}
