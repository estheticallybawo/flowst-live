import type { Metadata } from "next";
import { SiteShell } from "@/components/marketing/SiteShell";
import {
  ClosingStatement,
  PageHeader,
} from "@/components/marketing/Primitives";
export const metadata: Metadata = {
  title: "Flowst Product Updates",
  description:
    "Follow releases and progress across Flowst School, Home, Canvas, and the agent system.",
};
export default function UpdatesPage() {
  return (
    <SiteShell>
      <PageHeader
        title="Follow what Flowst is becoming."
        intro="This will be the home for clear release notes across School pilots, Home learning, Canvas creativity, and improvements to Misu, Kyla, Amina, Neo, Nyles, and Kai."
      />
      <section className="marketing-container">
        <div className="empty-state">
          <p className="marketing-eyebrow marketing-eyebrow--mint">
            Release notes are coming
          </p>
          <h2>We will publish updates when the work ships.</h2>
          <p>
            The product system is still in development. We will publish dated
            notes here when changes are available.
          </p>
        </div>
      </section>
      <ClosingStatement
        title="Get the next real product update."
        copy="Join the Flowst notification list for new experiences, pilots, and releases."
        source="useflowst.com/updates"
      />
    </SiteShell>
  );
}
