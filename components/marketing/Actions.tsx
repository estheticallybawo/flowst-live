"use client";

import { useNotify } from "@/components/NotifyProvider";
import { Button } from "@/components/ui/Button";
import { FLOWST_APP_URL } from "@/lib/app";

export type MarketingPrimaryAction = "app" | "updates";

export function GetStartedButton({ source, label = "Get started" }: { source: string; label?: string }) {
  return <Button variant="accent" href={FLOWST_APP_URL} data-source={source}>{label}</Button>;
}

export function NotifyButton({ source, label = "Get Notified" }: { source: string; label?: string }) {
  const { notify } = useNotify();
  return <Button variant="accent" data-source={source} onClick={() => notify(source)}>{label}</Button>;
}

export function BetaButton({ source }: { source: string }) {
  const { beta } = useNotify();
  return <Button variant="ghost" onClick={() => beta(source)}>Join our beta team</Button>;
}

export function MarketingActions({
  source,
  primaryLabel,
  primaryAction = "updates",
  secondaryHref,
  secondaryLabel,
  secondaryFirst = false,
}: {
  source: string;
  primaryLabel?: string;
  primaryAction?: MarketingPrimaryAction;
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
      {primaryAction === "updates"
        ? <NotifyButton source={source} label={primaryLabel} />
        : <GetStartedButton source={source} label={primaryLabel} />}
      {!secondaryFirst ? secondaryAction : null}
    </div>
  );
}
