import type { CSSProperties, ReactNode } from "react";
import type { PillColor } from "@/lib/agents";

/**
 * Flowst emphasis Pill ,  solid pastel chip labels like the hero reference.
 * Text stays dark; color lives in the pill fill.
 */
const FILLS: Record<PillColor, string> = {
  amber: "#f5e5c8d0",
  mint: "#e6c2fcb6",
  sage: "#dde6a9be",
  blue: "#c9dbffd0",
  orange: "#f3dec3c4",
  lavender: "#e0ddfac9",
  plum: "#f0a5df",
  gray: "#e5e5e5",
};

interface PillProps {
  children: ReactNode;
  color?: PillColor;
  glass?: boolean;
  style?: CSSProperties;
}

export function Pill({ children, color = "amber", glass = false, style }: PillProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        fontFamily: "var(--font-body)",
        fontSize: ".64rem",
        fontWeight: 650,
        textTransform: "uppercase",
        letterSpacing: ".075em",
        minHeight: "22px",
        boxSizing: "border-box",
        color: "var(--color-foreground)",
        backgroundColor: FILLS[color],
        border: "1px solid rgba(13, 15, 20, 0.08)",
        borderRadius: "999px",
        padding: ".2rem .5rem",
        lineHeight: 1,
        whiteSpace: "nowrap",
        boxShadow: "0 8px 18px rgba(70, 81, 104, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.65)",
        ...(glass
          ? {
              boxShadow: "0 12px 28px rgba(70, 81, 104, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.72)",
            }
          : {}),
        ...style,
      }}
    >
      {children}
    </span>
  );
}
