import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { NAVIGATION_GROUPS } from "../lib/navigation.ts";
test("navigation exposes Product, Explore, and Support groups", () => {
  assert.deepEqual(NAVIGATION_GROUPS.map((group)=>group.label),["Product","Explore","Support"]);
  assert.deepEqual(NAVIGATION_GROUPS[0].items.map((item)=>item.label),["Flowst School","Flowst Home","Flowst Games"]);
  assert.deepEqual(NAVIGATION_GROUPS[1].items.map((item)=>item.label),["Agents","How Flowst adapts","Blog","Product Updates"]);
  assert.deepEqual(NAVIGATION_GROUPS[2].items.map((item)=>item.label),["FAQ","Contact Us","Request a Feature","Partnerships"]);
});
test("every navigation route resolves to a page", () => {
  for (const group of NAVIGATION_GROUPS) for (const item of group.items) assert.ok(existsSync(`app${item.href}/page.tsx`),item.href);
});
test("header implements accessible dropdown interactions", () => {
  const source=readFileSync("components/sections/Header.tsx","utf8");
  for (const text of ["onMouseEnter","onMouseLeave","onFocus","Escape","pointerdown","aria-expanded"]) assert.match(source,new RegExp(text));
});
