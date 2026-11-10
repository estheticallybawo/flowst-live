import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const pages = [
  ["app/school/page.tsx", "flowst-school.png"],
  ["app/home-learning/page.tsx", "flowst-home.png"],
  ["app/games/page.tsx", "flowst-games.png"],
  ["app/projects/page.tsx", "flowst-projects.png"],
] as const;

test("the adaptation page shares the editorial structure without a product cover image", () => {
  const source = readFileSync("app/how-flowst-adapts/page.tsx", "utf8");
  assert.match(source, /ProductEditorialLayout/);
  assert.doesNotMatch(source, /image=/);
});

test("product pages use the shared editorial structure and their own artwork", () => {
  for (const [pagePath, artwork] of pages) {
    const source = readFileSync(pagePath, "utf8");
    assert.match(source, /ProductEditorialLayout/);
    assert.match(source, new RegExp(artwork.replace(".", "\\.")));
    assert.match(source, /chapters=\{chapters\}/);
    assert.ok(existsSync(`public/assets/products/${artwork}`));
  }
});

test("Flowst Home includes the guided-learning demo video", () => {
  const source = readFileSync("app/home-learning/page.tsx", "utf8");
  assert.match(source, /youtube-nocookie\.com\/embed\/YH18H2XXa6Q/);
  assert.match(source, /title="Flowst Home guided-learning demo"/);
  assert.match(source, /allowFullScreen/);
  assert.doesNotMatch(source, /home-demo__agents/);
  assert.doesNotMatch(source, /Neo/);
});

test("the product editorial system includes numbered navigation and a sticky chapter rail", () => {
  const component = readFileSync("components/marketing/ProductEditorial.tsx", "utf8");
  const styles = readFileSync("app/styles/marketing.css", "utf8");
  assert.match(component, /product-editorial-hero__pagination/);
  assert.match(component, /product-editorial__rail/);
  assert.match(styles, /\.product-editorial__rail\s*\{[\s\S]*position:\s*sticky/);
  assert.match(styles, /@media \(max-width: 620px\)[\s\S]*\.product-editorial__chapter/);
});
test("Flowst Projects describes project building with Nyles without release labels", () => {
  const source = readFileSync("app/projects/page.tsx", "utf8");
  assert.match(source, /Flowst Projects/);
  assert.match(source, /junior and senior secondary learners/);
  assert.match(source, /physical product, digital product/);
  assert.match(source, /eyebrow: "Nyles · Co-Build Agent"/);
  assert.doesNotMatch(source, /coming.?soon/i);
  assert.match(source, /Imagine, Plan, Build, Improve/);
  assert.match(source, /does not operate equipment/);
  assert.match(source, /Get project updates/);
  assert.doesNotMatch(source, /Try Nyles/);
  const airs = readFileSync("app/airs/page.tsx", "utf8");
  assert.match(airs, /eyebrow="Flowst Airs"/);
  assert.doesNotMatch(airs, /coming.?soon|product-launch-status/i);
});

test("Nyles project chapters do not leak into School, Home, or Canvas", () => {
  for (const pagePath of ["app/school/page.tsx", "app/home-learning/page.tsx", "app/games/page.tsx"]) {
    const source = readFileSync(pagePath, "utf8");
    assert.doesNotMatch(source, /school-projects|home-projects|canvas-projects/);
    assert.doesNotMatch(source, /Co-Build Projects with Nyles/);
  }
});
