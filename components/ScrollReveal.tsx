"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const TARGET_SELECTOR = [
  "main > section",
  ".narrative-block",
  ".article-card",
  ".agent-card",
  ".studios-showcase",
  ".about-statement",
  ".about-founder",
  ".about-ambition",
  ".partnership-foundation",
  ".partnership-opportunity",
  ".partnership-process",
  ".closing-statement",
  "[data-reveal]",
].join(", ");

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    // Check for user's motion preference
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const main = document.querySelector("main");
    if (!main) return;

    const elements = Array.from(main.querySelectorAll<HTMLElement>(TARGET_SELECTOR));
    if (!elements.length) return;

    // Viewport height for above-the-fold determination
    const viewportHeight = window.innerHeight || 800;

    // Elements above or near the fold should be immediately visible
    elements.forEach((el, index) => {
      const rect = el.getBoundingClientRect();
      const isAboveTheFold = rect.top < viewportHeight * 0.75;

      el.classList.add("reveal-on-scroll");

      // Check for parent grid to apply subtle stagger index
      const parent = el.parentElement;
      if (parent && (parent.classList.contains("articles-list") || parent.classList.contains("agent-sequence") || parent.classList.contains("partnership-opportunities__grid"))) {
        const siblingIndex = Array.from(parent.children).indexOf(el);
        el.style.setProperty("--reveal-index", String(siblingIndex));
      }

      if (isAboveTheFold || prefersReducedMotion) {
        el.classList.add("is-revealed");
      }
    });

    if (prefersReducedMotion) return;

    // Set up IntersectionObserver for remaining elements
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.08,
      }
    );

    elements.forEach((el) => {
      if (!el.classList.contains("is-revealed")) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
