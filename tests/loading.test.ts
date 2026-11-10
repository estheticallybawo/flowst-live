import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

test("Custom loading screen components and files exist", () => {
  assert.ok(existsSync("app/loading.tsx"), "app/loading.tsx must exist");
  assert.ok(existsSync("components/ui/LoadingScreen.tsx"), "components/ui/LoadingScreen.tsx must exist");
});

test("Root layout integrates the LoadingScreen component", () => {
  const layout = readFileSync("app/layout.tsx", "utf8");
  assert.match(layout, /import\s+\{\s*LoadingScreen\s*\}\s+from\s+["']@\/components\/ui\/LoadingScreen["']/);
  assert.match(layout, /<LoadingScreen\s*\/>/);
  assert.doesNotMatch(layout, /\bSILT\b/);
  assert.doesNotMatch(layout, /\bPebbles\b/);
});

test("App loading.tsx presents the branded Flowst loading screen", () => {
  const loading = readFileSync("app/loading.tsx", "utf8");
  assert.match(loading, /flowst-loading-screen/);
  assert.match(loading, /flowst-mark-blue\.png/);
  assert.match(loading, /The Flowst Experience/);
  assert.match(loading, /role="status"/);
  assert.match(loading, /aria-live="polite"/);
  assert.doesNotMatch(loading, /\bSILT\b/);
  assert.doesNotMatch(loading, /\bPebbles\b/);
});

test("LoadingScreen client component includes top loader and dismiss transitions", () => {
  const component = readFileSync("components/ui/LoadingScreen.tsx", "utf8");
  assert.match(component, /"use client"/);
  assert.match(component, /flowst-top-loader/);
  assert.match(component, /flowst-loading-screen/);
  assert.match(component, /The Flowst Experience/);
  assert.match(component, /Raising the ceiling on what’s possible/);
  assert.match(component, /usePathname/);
  assert.match(component, /10000/);
  assert.doesNotMatch(component, /\bSILT\b/);
  assert.doesNotMatch(component, /\bPebbles\b/);
});

test("Marketing stylesheet defines responsive loading screen and motion safety", () => {
  const css = readFileSync("app/styles/marketing.css", "utf8");
  assert.match(css, /\.flowst-loading-screen/);
  assert.match(css, /\.flowst-loading-screen\.is-hidden/);
  assert.match(css, /\.flowst-top-loader/);
  assert.match(css, /flowst-halo-pulse/);
  assert.match(css, /flowst-loading-slide/);
  assert.match(css, /flowst-loading-fill-10s/);
  assert.match(css, /prefers-reduced-motion/);
});

test("LoadingScreen provides intentional page transition delay and Minimal Brand Overlay", () => {
  const component = readFileSync("components/ui/LoadingScreen.tsx", "utf8");
  assert.match(component, /INTENTIONAL_TRANSITION_DELAY_MS\s*=\s*\d+/);
  assert.match(component, /flowst-route-transition/);
  assert.match(component, /flowst-route-transition__halo/);
  assert.match(component, /flowst-route-transition__mark/);
  assert.match(component, /flowst-route-transition__bar-fill/);
  assert.match(component, /router\.push/);

  const css = readFileSync("app/styles/marketing.css", "utf8");
  assert.match(css, /\.flowst-route-transition/);
  assert.match(css, /\.flowst-route-transition\.is-fading-out/);
  assert.match(css, /\.flowst-route-transition__card/);
  assert.match(css, /\.flowst-route-transition__halo/);
  assert.match(css, /\.flowst-route-transition__bar-track/);
});

