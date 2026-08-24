import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const pages = [
  ["app/school/page.tsx", "flowst-school.png"],
  ["app/home-learning/page.tsx", "flowst-home.png"],
  ["app/games/page.tsx", "flowst-games.png"],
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