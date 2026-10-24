import { SiteShell } from "@/components/marketing/SiteShell";
import { PageHeader } from "@/components/marketing/Primitives";
import { Button } from "@/components/ui/Button";
export default function NotFound() {
  return (
    <SiteShell>
      <PageHeader
        title="This path has not joined the Flowst yet."
        intro="The page may have moved, or it may belong to a part of the vision that is still being built."
      />
      <section
        className="marketing-container"
        style={{ paddingBottom: "7rem" }}
      >
        <Button href="/" variant="accent">
          Return home
        </Button>
      </section>
    </SiteShell>
  );
}
