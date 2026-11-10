import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { NAVIGATION_GROUPS } from "../lib/navigation.ts";
import { FEATURES } from "../lib/features.ts";

test("navigation exposes Features, Explore, Intelligence, and Support groups", () => {
  assert.deepEqual(NAVIGATION_GROUPS.map((group)=>group.label),["Features","Explore","Intelligence","Support"]);
  assert.deepEqual(NAVIGATION_GROUPS[0].items.map((item)=>item.label),["Understanding and feedback","Learning community","Agent workspaces","Canvas with Neo","Projects with Nyles","Airs"]);
  assert.deepEqual(NAVIGATION_GROUPS[1].items.map((item)=>item.label),["At school","At home","How Flowst adapts","Articles","Flowst Studios","Product Updates"]);
  assert.deepEqual(NAVIGATION_GROUPS[1].items.slice(0,2).map((item)=>item.href),["/school","/home-learning"]);
  assert.deepEqual(NAVIGATION_GROUPS[2].items.map((item)=>item.label),["Misu · Plans","Kyla · Clarifies","Amina · Teaches","Neo · Visualizes","Nyles · Builds","Kai · Interprets"]);
  assert.deepEqual(NAVIGATION_GROUPS[3].items.map((item)=>item.label),["FAQ","Contact Us","Request a Feature","Partnerships"]);
});

test("Features describes each feature once with its overview destination and no release labels", () => {
  const items = NAVIGATION_GROUPS[0].items;
  assert.equal(new Set(items.map((item) => item.label)).size, 6);
  assert.equal(new Set(items.map((item) => item.href)).size, 6);
  assert.deepEqual(items.map((item) => item.href),["/how-flowst-adapts","/#community","/agents#agent-workspaces","/games","/projects","/airs"]);
  for (const feature of FEATURES) {
    const item = items.find((entry) => entry.label === feature.name);
    assert.ok(item, feature.name);
    assert.ok(item.description.trim().length > 0, feature.name);
    assert.equal("status" in item, false, feature.name);
    assert.equal(item.href, feature.overviewHref ?? feature.href, feature.name);
  }
});

test("every navigation route resolves to a page", () => {
  for (const group of NAVIGATION_GROUPS) for (const item of group.items) {
    const pathname = item.href.split("#")[0];
    const direct = pathname === "/" ? "app/page.tsx" : `app${pathname}/page.tsx`;
    const agentProfile = pathname.startsWith("/agents/") && existsSync("app/agents/[id]/page.tsx");
    assert.ok(existsSync(direct) || agentProfile, item.href);
  }
});

test("header and sitemap show feature names without release labels or duplicate products", () => {
  const header = readFileSync("components/sections/Header.tsx", "utf8");
  const sitemap = readFileSync("app/sitemap/page.tsx", "utf8");
  assert.doesNotMatch(header, /UPCOMING_PRODUCTS/);
  assert.doesNotMatch(sitemap, /UpcomingProducts/);
  assert.doesNotMatch(header, /item\.status|nav-feature-status/);
  assert.doesNotMatch(sitemap, /item\.status/);
});

test("header implements accessible dropdown interactions", () => {
  const source=readFileSync("components/sections/Header.tsx","utf8");
  const styles=readFileSync("app/styles/marketing.css","utf8");
  for (const text of ["onMouseEnter","onMouseLeave","onFocus","Escape","pointerdown","aria-expanded"]) assert.match(source,new RegExp(text));
  for (const icon of ["List", "X", "SquaresFour", "Compass", "Brain", "Lifebuoy", "Info"]) assert.match(source,new RegExp(icon));
  assert.match(source, /Open navigation/);
  assert.match(styles, /@media \(max-width: 1040px\)[\s\S]*justify-content: stretch/);
  assert.match(styles, /\.mobile-menu-toggle \{[\s\S]*place-items: center/);
});
