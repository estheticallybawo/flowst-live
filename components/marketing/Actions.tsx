"use client";

import { useNotify } from "@/components/NotifyProvider";
import { Button } from "@/components/ui/Button";

export function NotifyButton({ source, label = "Join the launch list" }: { source: string; label?: string }) {
  const { notify } = useNotify();
  return <Button variant="accent" onClick={() => notify(source)}>{label}</Button>;
}

export function BetaButton({ source }: { source: string }) {
  const { beta } = useNotify();
  return <Button variant="ghost" onClick={() => beta(source)}>Join our beta team</Button>;
}

export function MarketingActions({
  source,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  secondaryFirst = false,
}: {
  source: string;
  primaryLabel?: string;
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
      {!secondaryFirst ? secondaryAction : null}
    </div>
  );
}
