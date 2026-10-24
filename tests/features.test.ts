import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { AGENTS } from "../lib/agents.ts";
import { FEATURES, getFeatureById, RELEASE_LABELS } from "../lib/features.ts";

test("understanding and community come first while individual workspaces arrive progressively", () => {
  assert.deepEqual(FEATURES.filter((feature) => feature.releasePhase === "initial").map((feature) => feature.id), ["understanding-feedback", "community"]);
  assert.equal(getFeatureById("agent-workspaces").releasePhase, "progressive");
  for (const id of ["canvas", "projects", "airs"] as const) assert.equal(getFeatureById(id).releasePhase, "upcoming", id);
  assert.deepEqual(RELEASE_LABELS, { initial: "At launch", progressive: "Introduced progressively", upcoming: "Coming soon" });
  assert.doesNotMatch(Object.values(RELEASE_LABELS).join(" "), /Live|Available now/);
  assert.match(getFeatureById("community").summary,/Private academic feedback stays separate/);
});

test("collaborative features use the guides they need and keep people responsible for decisions", () => {
  const understanding = getFeatureById("understanding-feedback");
  assert.equal(understanding.category, "collaborative");
  assert.deepEqual(understanding.agentIds, ["misu", "kyla", "amina", "kai"]);
  assert.match(understanding.summary,/student reflects and tries again/i);
  assert.match(understanding.summary,/teacher sees evidence of understanding and chooses what comes next/);
  assert.equal(getFeatureById("community").category, "community");
  assert.deepEqual(getFeatureById("community").agentIds, []);
  assert.deepEqual(getFeatureById("airs").agentIds, ["misu", "amina", "kai"]);
  assert.deepEqual(getFeatureById("canvas").agentIds, ["neo"]);
  assert.deepEqual(getFeatureById("projects").agentIds, ["nyles"]);
  const canonicalIds = new Set(AGENTS.map((agent) => agent.id));
  for (const feature of FEATURES) {
    assert.equal(new Set(feature.agentIds).size, feature.agentIds.length, feature.id);
    for (const id of feature.agentIds) assert.ok(canonicalIds.has(id), `${feature.id}: ${id}`);
  }
});

test("feature destinations resolve to existing pages or homepage anchors", () => {
  assert.equal(new Set(FEATURES.map((feature) => feature.id)).size, FEATURES.length);
  const homepage = readFileSync("app/page.tsx", "utf8");
  for (const feature of FEATURES) {
    assert.ok(feature.href.startsWith("/"), feature.id);
    const [pathname, anchor] = feature.href.split("#");
    const page = pathname === "/" ? "app/page.tsx" : `app${pathname}/page.tsx`;
    assert.ok(existsSync(page), feature.href);
    if (anchor) assert.ok(readFileSync(page, "utf8").includes(`id="${anchor}"`), feature.href);
  }
  assert.match(homepage,/<section id="community"/);
  assert.match(readFileSync("app/agents/page.tsx", "utf8"),/id="agent-workspaces"/);
});
