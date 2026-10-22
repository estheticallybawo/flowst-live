import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { NAVIGATION_GROUPS } from "../lib/navigation.ts";
test("navigation exposes Use Cases, Explore, Intelligence, and Support groups", () => {
  assert.deepEqual(NAVIGATION_GROUPS.map((group)=>group.label),["Use Cases","Explore","Intelligence","Support"]);
  assert.deepEqual(NAVIGATION_GROUPS[0].items.map((item)=>item.label),["Flowst School","Flowst Home","Flowst Canvas","Flowst Projects"]);
  assert.deepEqual(NAVIGATION_GROUPS[1].items.map((item)=>item.label),["How Flowst adapts","Blog","Flowst Studios","Product Updates"]);
  assert.deepEqual(NAVIGATION_GROUPS[2].items.map((item)=>item.label),["Misu · Plans","Kyla · Clarifies","Amina · Teaches","Neo · Visualizes","Nyles · Builds","Kai · Interprets"]);
  assert.deepEqual(NAVIGATION_GROUPS[3].items.map((item)=>item.label),["FAQ","Contact Us","Request a Feature","Partnerships"]);
});
test("every navigation route resolves to a page", () => {
  for (const group of NAVIGATION_GROUPS) for (const item of group.items) {
    const pathname = item.href.split("#")[0];
    const direct = pathname === "/" ? "app/page.tsx" : `app${pathname}/page.tsx`;
    const agentProfile = pathname.startsWith("/agents/") && existsSync("app/agents/[id]/page.tsx");
    assert.ok(existsSync(direct) || agentProfile, item.href);
  }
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
