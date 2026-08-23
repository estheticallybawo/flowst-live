import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { AGENTS, getAgentById, getAgentStaticParams, isAgentId } from "../lib/agents.ts";

test("marketing roster includes Sofia as the Clarity Agent", () => {
  assert.deepEqual(AGENTS.map((agent) => agent.id), ["miro","sofia","amira","neo","kai"]);
  assert.equal(getAgentById("sofia")?.role, "Clarity Agent");
  assert.equal(isAgentId("sofia"), true);
  assert.deepEqual(getAgentStaticParams().map(({id}) => id), ["miro","sofia","amira","neo","kai"]);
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

test("Sofia and Neo are both publicly generated profile pages", () => {
  const config=readFileSync("next.config.mjs","utf8");
  const profile=readFileSync("app/agents/[id]/page.tsx","utf8");
  const overview=readFileSync("app/agents/page.tsx","utf8");
  assert.doesNotMatch(config,/agents\/sofia/);
  assert.match(profile,/getAgentStaticParams/);
  assert.match(overview,/Five agents/);
  assert.match(overview,/Sofia clarifies the core concept/);
});
