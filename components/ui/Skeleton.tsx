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
    <article className="article-card article-card--skeleton" aria-hidden="true">
      <div className="article-card__meta" style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <Skeleton width="90px" height="14px" radius="4px" variant="text" />
        <span className="article-card__separator">·</span>
        <Skeleton width="60px" height="14px" radius="4px" variant="text" />
      </div>
      <div style={{ margin: "1rem 0 0.85rem" }}>
        <Skeleton width="92%" height="28px" radius="6px" style={{ marginBottom: "0.5rem" }} />
        <Skeleton width="70%" height="28px" radius="6px" />
      </div>
      <div style={{ margin: "0.85rem 0 1.5rem" }}>
        <Skeleton width="100%" height="16px" radius="4px" style={{ marginBottom: "0.45rem" }} />
        <Skeleton width="96%" height="16px" radius="4px" style={{ marginBottom: "0.45rem" }} />
        <Skeleton width="82%" height="16px" radius="4px" />
      </div>
      <div className="article-card__footer" style={{ borderTop: "1px solid rgba(13, 15, 20, 0.07)", paddingTop: "1rem" }}>
        <div className="article-card__author" style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <Skeleton width="38px" height="38px" variant="circular" />
          <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
            <Skeleton width="110px" height="14px" radius="4px" />
            <Skeleton width="140px" height="11px" radius="4px" />
          </div>
        </div>
      </div>
    </article>
  );
}

export function ArticlesIndexSkeleton() {
  return (
    <div className="articles-skeleton-container" aria-label="Loading articles">
      <header className="articles-header marketing-container" style={{ pointerEvents: "none" }}>
        <Skeleton width="180px" height="22px" radius="999px" style={{ marginBottom: "1rem" }} />
        <Skeleton width="380px" height="48px" radius="8px" style={{ marginBottom: "1rem" }} />
        <Skeleton width="600px" height="20px" radius="4px" style={{ marginBottom: "0.5rem" }} />
        <Skeleton width="480px" height="20px" radius="4px" />
      </header>

      <section className="articles-list marketing-container" aria-hidden="true">
        <ArticleCardSkeleton />
        <ArticleCardSkeleton />
      </section>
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
