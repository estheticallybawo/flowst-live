import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { AGENTS, getAgentById, getAgentStaticParams, isAgentId } from "../lib/agents.ts";

test("marketing roster includes Kyla as the Clarity Agent", () => {
  assert.deepEqual(AGENTS.map((agent) => agent.id), ["miro","kyla","amina","neo","nyles","kai"]);
  assert.equal(getAgentById("kyla")?.role, "Clarity Agent");
  assert.equal(isAgentId("kyla"), true);
  assert.deepEqual(getAgentStaticParams().map(({id}) => id), ["miro","kyla","amina","neo","nyles","kai"]);
});

test("every vision-first agent has complete profile content and artwork", () => {
  for (const agent of AGENTS) {
    assert.ok(agent.summary.length > 30);
    assert.ok(agent.promise.length > 20);
    assert.ok(agent.flow.length >= 4);
    assert.ok(agent.bestFor.length >= 4);
    assert.ok(agent.goals.length >= 4);
    assert.ok(existsSync(`public${agent.assets.avatar}`));
    assert.ok(existsSync(`public${agent.assets.portrait}`));
  }
});

test("Kyla, Neo, and Nyles are publicly generated profile pages", () => {
  const config=readFileSync("next.config.mjs","utf8");
  const profile=readFileSync("app/agents/[id]/page.tsx","utf8");
  const overview=readFileSync("app/agents/page.tsx","utf8");
  assert.doesNotMatch(config,/agents\/kyla/);
  assert.match(profile,/getAgentStaticParams/);
  assert.match(overview,/Six agents/);
  assert.match(overview,/Kyla clarifies the core concept/);
  assert.match(overview,/Nyles turns ideas into projects/);
  assert.equal(getAgentById("nyles")?.role, "Co-Build Agent");
  assert.equal(getAgentById("nyles")?.status, "Coming soon");
  assert.equal(getAgentById("nyles")?.flowName, "Co-Build Projects with Nyles");
  assert.match(getAgentById("nyles")?.teachingNotes?.join(" ") ?? "", /appropriate adult, teacher, specialist, or workplace oversight/);
  assert.equal(isAgentId("nyles"), true);
  assert.equal(isAgentId("unknown"), false);
  assert.equal(getAgentById("unknown"), undefined);
  assert.match(readFileSync("app/sitemap.ts", "utf8"), /agents\/nyles/);
});
