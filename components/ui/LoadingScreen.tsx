"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const SPLASH_DURATION_MS = 10000; // 10 seconds splash screen duration
const INTENTIONAL_TRANSITION_DELAY_MS = 900; // Deliberate breath between rooms in a gallery (800ms - 1.2s)

export function LoadingScreen() {
  const pathname = usePathname();
  const router = useRouter();

  // Full-screen initial splash state (10s on initial load)
  const [initialLoading, setInitialLoading] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  // Minimal Brand Transition state for internal page navigation
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isTransitionFading, setIsTransitionFading] = useState(false);

  // Shared progress bar state
  const [navigating, setNavigating] = useState(false);
  const [progress, setProgress] = useState(0);

  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isNavigatingRef = useRef(false);

  // Dismiss initial splash loader after 10 seconds
  useEffect(() => {
    let dismissTimer: ReturnType<typeof setTimeout>;

    const dismissSplash = () => {
      setIsFadingOut(true);
      dismissTimer = setTimeout(() => {
        setInitialLoading(false);
      }, 500); // allow CSS fade transition to finish
    };

    const fadeTimer = setTimeout(dismissSplash, SPLASH_DURATION_MS);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(dismissTimer);
    };
  }, []);

  // Complete and dissolve transition when route (pathname) changes
  useEffect(() => {
    if (isNavigatingRef.current || isTransitioning || navigating) {
      if (progressTimerRef.current) {
        clearInterval(progressTimerRef.current);
        progressTimerRef.current = null;
      }
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
      if (safetyTimeoutRef.current) {
        clearTimeout(safetyTimeoutRef.current);
        safetyTimeoutRef.current = null;
      }

      setProgress(100);

      // Brief pause to show completion, then dissolve into new page
      const fadeTimer = setTimeout(() => {
        setIsTransitionFading(true);
        const cleanupTimer = setTimeout(() => {
          setIsTransitioning(false);
          setIsTransitionFading(false);
          setNavigating(false);
          setProgress(0);
          isNavigatingRef.current = false;
        }, 320); // match transition duration
        return () => clearTimeout(cleanupTimer);
      }, 160);

      return () => clearTimeout(fadeTimer);
    }
  }, [pathname]);

  // Intercept client-side link clicks to provide the intentional brand transition delay
  useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      // If already transitioning, ignore further clicks
      if (isNavigatingRef.current) {
        event.preventDefault();
        return;
      }

      // Find closest anchor tag
      const anchor = (event.target as HTMLElement).closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      // Ignore anchor hash jumps on the same page, external links, modifiers, downloads
      if (
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      ) {
        return;
      }

      // Check if URL is internal to the application
      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        if (nextUrl.origin !== window.location.origin) return;

        // Same page (only hash difference or duplicate click) -> allow instant browser scroll
        if (
          nextUrl.pathname === window.location.pathname &&
          nextUrl.search === window.location.search
        ) {
          return;
        }

        // Intercept navigation to provide intentional brand transition
        event.preventDefault();
        event.stopPropagation();

        isNavigatingRef.current = true;
        setIsTransitioning(true);
        setIsTransitionFading(false);
        setNavigating(true);
        setProgress(18);

        const targetHref = `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`;

        // Animate fine progress line smoothly across the deliberate delay
        if (progressTimerRef.current) clearInterval(progressTimerRef.current);
        progressTimerRef.current = setInterval(() => {
          setProgress((current) => {
            if (current >= 92) {
              if (progressTimerRef.current) {
                clearInterval(progressTimerRef.current);
                progressTimerRef.current = null;
              }
              return 92;
            }
            return current + Math.random() * 12 + 8;
          });
        }, 120);

        // Schedule Next.js page push after the intentional delay
        if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = setTimeout(() => {
          setProgress(100);
          router.push(targetHref);
        }, INTENTIONAL_TRANSITION_DELAY_MS);

        // Safety fallback: if navigation takes too long or cancels, smoothly dissolve
        if (safetyTimeoutRef.current) clearTimeout(safetyTimeoutRef.current);
        safetyTimeoutRef.current = setTimeout(() => {
          if (progressTimerRef.current) {
            clearInterval(progressTimerRef.current);
            progressTimerRef.current = null;
          }
          setIsTransitionFading(true);
          setTimeout(() => {
            setIsTransitioning(false);
            setIsTransitionFading(false);
            setNavigating(false);
            setProgress(0);
            isNavigatingRef.current = false;
          }, 320);
        }, 3600);
      } catch {
        // Fallback for non-standard URLs
      }
    };

    document.addEventListener("click", handleAnchorClick, { capture: true });

    return () => {
      document.removeEventListener("click", handleAnchorClick, { capture: true });
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
      if (safetyTimeoutRef.current) clearTimeout(safetyTimeoutRef.current);
    };
  }, [router]);

  return (
    <>
      {/* Sleek top navigation progress bar */}
      {navigating && (
        <div
          className="flowst-top-loader"
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Page navigation progress"
        >
          <div
            className="flowst-top-loader__bar"
            style={{
              width: `${progress}%`,
              opacity: progress === 100 ? 0 : 1,
            }}
          />
        </div>
      )}

      {/* Minimal Brand Transition Overlay (Intentional breath between rooms) */}
      {isTransitioning && (
        <aside
          className={`flowst-route-transition${isTransitionFading ? " is-fading-out" : ""}`}
          role="status"
          aria-live="polite"
          aria-label="Navigating to new page"
        >
          <div className="flowst-route-transition__card">
            <div className="flowst-route-transition__mark-wrap">
              <div className="flowst-route-transition__halo" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/brand/flowst-mark-blue.png"
                alt="Flowst Emblem"
                width={52}
                height={52}
                className="flowst-route-transition__mark"
              />
            </div>
            <div className="flowst-route-transition__bar-track" aria-hidden="true">
              <div
                className="flowst-route-transition__bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="flowst-route-transition__badge">The Flowst Experience</span>
            <span className="sr-only">Navigating…</span>
          </div>
        </aside>
      )}

      {/* Full-screen initial branded loading screen (10 seconds on first load) */}
      {initialLoading && (
        <aside
          className={`flowst-loading-screen${isFadingOut ? " is-hidden" : ""}`}
          role="status"
          aria-live="polite"
          aria-hidden={isFadingOut ? "true" : "false"}
        >
          <div className="flowst-loading-card">
            <div className="flowst-loading-mark-wrap">
              <div className="flowst-loading-halo" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/brand/flowst-mark-blue.png"
                alt="Flowst Emblem"
                width={58}
                height={58}
                className="flowst-loading-mark"
              />
            </div>
            <h2 className="flowst-loading-brand">Flowst</h2>
            <span className="flowst-loading-badge">The Flowst Experience</span>
            <div className="flowst-loading-bar-track" aria-hidden="true">
              <div className="flowst-loading-bar-fill" />
            </div>
            <p className="flowst-loading-tagline">
              Raising the ceiling on what’s possible for the next generation
            </p>
            <span className="sr-only">Loading Flowst experience…</span>
          </div>
        </aside>
      )}
    </>
  );
}
