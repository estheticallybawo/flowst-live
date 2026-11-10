import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

test("Skeleton UI components exist and export reusable primitives", () => {
  assert.ok(existsSync("components/ui/Skeleton.tsx"), "components/ui/Skeleton.tsx must exist");
  assert.ok(existsSync("app/articles/loading.tsx"), "app/articles/loading.tsx must exist");

  const skeletonCode = readFileSync("components/ui/Skeleton.tsx", "utf8");
  assert.match(skeletonCode, /export function Skeleton/);
  assert.match(skeletonCode, /export function ArticleCardSkeleton/);
  assert.match(skeletonCode, /export function ArticlesIndexSkeleton/);
  assert.match(skeletonCode, /export function VideoCardSkeleton/);
  assert.match(skeletonCode, /export function SectionSkeleton/);
  assert.match(skeletonCode, /flowst-skeleton/);
  assert.doesNotMatch(skeletonCode, /\bSILT\b/);
  assert.doesNotMatch(skeletonCode, /\bPebbles\b/);
});

test("Articles route loading.tsx uses SiteShell and ArticlesIndexSkeleton", () => {
  const loadingCode = readFileSync("app/articles/loading.tsx", "utf8");
  assert.match(loadingCode, /import\s+\{\s*SiteShell\s*\}\s+from\s+["']@\/components\/marketing\/SiteShell["']/);
  assert.match(loadingCode, /import\s+\{\s*ArticlesIndexSkeleton\s*\}\s+from\s+["']@\/components\/ui\/Skeleton["']/);
  assert.match(loadingCode, /<SiteShell>/);
  assert.match(loadingCode, /<ArticlesIndexSkeleton\s*\/>/);
  assert.doesNotMatch(loadingCode, /\bSILT\b/);
  assert.doesNotMatch(loadingCode, /\bPebbles\b/);
});

test("ScrollReveal component uses IntersectionObserver and handles reduced motion", () => {
  assert.ok(existsSync("components/ScrollReveal.tsx"), "components/ScrollReveal.tsx must exist");
  const scrollRevealCode = readFileSync("components/ScrollReveal.tsx", "utf8");

  assert.match(scrollRevealCode, /"use client"/);
  assert.match(scrollRevealCode, /IntersectionObserver/);
  assert.match(scrollRevealCode, /reveal-on-scroll/);
  assert.match(scrollRevealCode, /is-revealed/);
  assert.match(scrollRevealCode, /prefers-reduced-motion/);
  assert.match(scrollRevealCode, /usePathname/);
});

test("SiteShell mounts ScrollReveal to power animations across all marketing pages", () => {
  const shellCode = readFileSync("components/marketing/SiteShell.tsx", "utf8");
  assert.match(shellCode, /import\s+\{\s*ScrollReveal\s*\}\s+from\s+["']@\/components\/ScrollReveal["']/);
  assert.match(shellCode, /<ScrollReveal\s*\/>/);
});

test("Marketing stylesheet defines skeleton shimmer and scroll reveal animations", () => {
  const css = readFileSync("app/styles/marketing.css", "utf8");

  // Skeleton
  assert.match(css, /\.flowst-skeleton\s*\{/);
  assert.match(css, /\.flowst-skeleton::after/);
  assert.match(css, /@keyframes flowst-skeleton-shimmer/);
  assert.match(css, /\.flowst-skeleton--circular/);
  assert.match(css, /\.flowst-skeleton--text/);
  assert.match(css, /\.article-card--skeleton/);

  // Scroll Reveal
  assert.match(css, /\.reveal-on-scroll\s*\{/);
  assert.match(css, /\.reveal-on-scroll\.is-revealed/);
  assert.match(css, /cubic-bezier\(0\.16,\s*1,\s*0\.3,\s*1\)/);
  assert.match(css, /--reveal-index/);
});
