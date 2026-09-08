import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
const source=readFileSync("app/page.tsx","utf8");
test("homepage communicates the expanded vision with four product previews", () => {
  assert.match(source,/Learning experiences that adapt\./);
  assert.match(source,/Flowst School/);
  assert.match(source,/Flowst Home/);
  assert.match(source,/Flowst Canvas/);
  assert.match(source,/Flowst Projects/);
  assert.match(source,/Four connected experiences/);
  assert.match(source,/personalized, immersive, and adaptive/i);
  assert.match(source,/Nyles/);
  assert.match(source,/Six connected agents/);
});
test("homepage previews exactly three FAQ questions and avoids school sales copy", () => {
  const block=source.match(/const faqs = \[([\s\S]*?)\n\];/)?.[1] ?? "";
  assert.equal((block.match(/^  \[/gm) ?? []).length,3);
  assert.doesNotMatch(source,/Book a school demonstration/i);
  assert.doesNotMatch(source,/school pilot/i);
});
test("homepage links to the agents, adaptation, FAQ, and current demo", () => {
  for (const href of ["/agents","/how-flowst-adapts","/support/faq","/demo-access"]) assert.match(source,new RegExp(href.replaceAll("/","\\/")));
});
