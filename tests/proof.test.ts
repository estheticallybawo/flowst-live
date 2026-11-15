import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
test("Articles and Updates use truthful states", () => {
  const articles=readFileSync("app/articles/page.tsx","utf8");
  const updates=readFileSync("app/updates/page.tsx","utf8");
  const articleHeading = articles.match(/<h1>(.*?)<\/h1>/s)?.[1].replace(/<[^>]*>/g, "");
  assert.equal(articleHeading, "Articles &amp; perspectives");
  assert.match(articles,/const \[featured, \.\.\.archive\] = ARTICLES/);
  assert.match(updates,/publish updates when the work ships/i);
  assert.equal(existsSync("app/articles/[slug]/page.tsx"),true);
});
test("legal, sitemap, robots, and branded not-found routes exist", () => {
  for (const path of ["app/privacy/page.tsx","app/terms/page.tsx","app/sitemap.ts","app/robots.ts","app/not-found.tsx"]) assert.ok(existsSync(path),path);
});
test("public legal pages omit internal review banners and date placeholders", () => {
  for (const path of ["app/privacy/page.tsx","app/terms/page.tsx"]) {
    const source=readFileSync(path,"utf8");
    assert.doesNotMatch(source,/legal-review-note|Review gate|\[INSERT DATE\]|working product-specific draft|review before deployment|require legal review|The proposed rules/i,path);
  }
});
test("old multi-agent-assisted positioning is absent from live page sources", () => {
  const paths=["app/page.tsx","app/about/page.tsx","app/school/page.tsx","app/home-learning/page.tsx","app/games/page.tsx","app/agents/page.tsx"];
  const copy=paths.map((path)=>readFileSync(path,"utf8")).join("\n");
  assert.doesNotMatch(copy,/multi-agents assisted/i);
});
