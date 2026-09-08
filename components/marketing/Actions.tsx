"use client";

import { useNotify } from "@/components/NotifyProvider";
import { Button } from "@/components/ui/Button";
import { DEMO_GATE_URL } from "@/lib/site";

export function NotifyButton({ source, label = "Get Notified" }: { source: string; label?: string }) {
  const { notify } = useNotify();
  return <Button variant="accent" onClick={() => notify(source)}>{label}</Button>;
}

export function MarketingActions({
  source,
  primaryLabel,
  demo = false,
  secondaryHref,
  secondaryLabel,
  secondaryFirst = false,
}: {
  source: string;
  primaryLabel?: string;
  demo?: boolean;
  secondaryHref?: string;
  secondaryLabel?: string;
  secondaryFirst?: boolean;
}) {
  const secondaryAction = secondaryHref && secondaryLabel
    ? <Button variant="ghost" href={secondaryHref}>{secondaryLabel}</Button>
    : null;

  return (
    <div className="marketing-actions">
      {secondaryFirst ? secondaryAction : null}
      <NotifyButton source={source} label={primaryLabel} />
      {demo ? <Button variant="ghost" href={DEMO_GATE_URL}>Try the current learning demo</Button> : null}
      {!secondaryFirst ? secondaryAction : null}
    </div>
  );
}