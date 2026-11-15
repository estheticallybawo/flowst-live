import type { CSSProperties, ReactNode } from "react";

export interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  radius?: string | number;
  variant?: "text" | "rect" | "circular";
  style?: CSSProperties;
  children?: ReactNode;
}

export function Skeleton({
  className = "",
  width,
  height,
  radius,
  variant = "rect",
  style = {},
  children,
}: SkeletonProps) {
  const inlineStyles: CSSProperties = {
    ...style,
    ...(width !== undefined ? { width } : {}),
    ...(height !== undefined ? { height } : {}),
    ...(radius !== undefined ? { borderRadius: radius } : {}),
  };

  const variantClass =
    variant === "circular"
      ? "flowst-skeleton--circular"
      : variant === "text"
        ? "flowst-skeleton--text"
        : "flowst-skeleton--rect";

  return (
    <div
      className={`flowst-skeleton ${variantClass} ${className}`.trim()}
      style={inlineStyles}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}

export function ArticleCardSkeleton() {
  return (
    <div className="journal-feature__link article-card--skeleton" aria-hidden="true">
      <div className="journal-feature__copy">
        <Skeleton width="5rem" height="1rem" />
        <Skeleton width="100%" height="clamp(5rem, 9vw, 9rem)" />
        <Skeleton width="90%" height="3rem" />
        <Skeleton width="9rem" height="1rem" />
        <Skeleton width="8rem" height="2.75rem" />
      </div>
      <div className="journal-feature__image" />
    </div>
  );
}

export function ArticlesIndexSkeleton() {
  return (
    <div className="articles-skeleton-container" role="status" aria-label="Loading articles">
      <header className="journal-heading marketing-container" aria-hidden="true">
        <Skeleton width="90%" height="clamp(4rem, 13vw, 11rem)" />
        <Skeleton width="90%" height="4rem" />
      </header>
      <div className="journal-feature marketing-container" aria-hidden="true">
        <ArticleCardSkeleton />
      </div>
    </div>
  );
}

export function VideoCardSkeleton() {
  return (
    <div className="video-card-skeleton" aria-hidden="true" style={{ width: "100%", maxWidth: "560px" }}>
      <Skeleton width="100%" height="315px" radius="16px" style={{ marginBottom: "1rem" }} />
      <Skeleton width="85%" height="22px" radius="6px" style={{ marginBottom: "0.5rem" }} />
      <Skeleton width="50%" height="16px" radius="4px" />
    </div>
  );
}

export function SectionSkeleton() {
  return (
    <div className="section-skeleton marketing-container" aria-hidden="true" style={{ padding: "4rem 0" }}>
      <Skeleton width="140px" height="22px" radius="999px" style={{ marginBottom: "1.2rem" }} />
      <Skeleton width="65%" height="42px" radius="8px" style={{ marginBottom: "1.2rem" }} />
      <Skeleton width="90%" height="18px" radius="4px" style={{ marginBottom: "0.5rem" }} />
      <Skeleton width="85%" height="18px" radius="4px" style={{ marginBottom: "0.5rem" }} />
      <Skeleton width="70%" height="18px" radius="4px" style={{ marginBottom: "1.8rem" }} />
      <Skeleton width="160px" height="42px" radius="999px" />
    </div>
  );
}
