import { SiteShell } from "@/components/marketing/SiteShell";
import { ArticlesIndexSkeleton } from "@/components/ui/Skeleton";

export default function ArticlesLoading() {
  return (
    <SiteShell>
      <ArticlesIndexSkeleton />
    </SiteShell>
  );
}
