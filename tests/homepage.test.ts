import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
const source=readFileSync("app/page.tsx","utf8");
const copySource=source.replace(/\{\s*" "\s*\}/g," ").replace(/\s+/g," ");
test("homepage connects student understanding, community, and continued exploration", () => {
  assert.match(source,/eyebrow="Learning in Motion"/);
  assert.match(source,/intro="Flowst brings learners, teachers, and parents together\./);
  assert.match(source,/help students express what they understand/);
  assert.match(source,/give teachers new ways to assess their thinking/);
  assert.match(copySource,/Seeing how each student understands it takes time/);
  assert.match(copySource,/parents and educators learning alongside them/);
  assert.match(source,/One Flowst\. More ways to learn\./);
  assert.match(copySource,/one learning community, with features that work together as your interests grow/);
  assert.match(source,/<h3>Learning together<\/h3>/);
  assert.match(source,/<h3>Agent workspaces<\/h3>/);
  assert.match(source,/Different guides\. One connected learning journey\./);
  assert.match(source,/individual agent workspaces introduced progressively within the same product/);
  assert.match(source,/Nyles/);
  assert.match(source,/Six connected agents/);
  const studios = readFileSync("components/studios/StudiosShowcase.tsx", "utf8");
  assert.match(studios,/On YouTube/);
  assert.match(studios,/worlds bring a playful side to learning/);
  assert.match(studios,/beyond the classroom/);
});

test("homepage preserves the original section order and six-agent hero", () => {
  const content = source.slice(source.indexOf("<SiteShell>"));
  const markers = ["<PageHero", 'id="use-cases"', 'id="about-flowst"', 'id="intelligence"', "<StudiosShowcase", "<Eyebrow>Evidence-based adaptation</Eyebrow>", 'id="support"', "<ClosingStatement"];
  const positions = markers.map((marker) => content.indexOf(marker));
  assert.ok(positions.every((position) => position >= 0));
  assert.ok(positions.every((position, index) => index === 0 || position > positions[index - 1]));
  assert.deepEqual([...content.matchAll(/<section\s+id="([^"]+)"/g)].map((match) => match[1]), ["use-cases", "about-flowst", "intelligence", "support"]);
  assert.match(content,/<div id="agent-workspaces"/);
  assert.match(source,/<article[\s\S]*?"how-learning-works"/);
  assert.doesNotMatch(content,/<section\b[^>]*id="(?:community|how-learning-works|agent-workspaces)"/);
  const hero = content.match(/<PageHero([\s\S]*?)<\/PageHero>/)?.[1] ?? "";
  assert.match(hero.replace(/\{\s*" "\s*\}/g," ").replace(/\s+/g," "),/Learning experiences <span[^>]*>that adapt\.<\/span>/);
  assert.match(hero,/Six Flowst agents/);
  assert.match(hero,/agents\.map/);
  const roster = source.match(/const agents = \[([\s\S]*?)\n\];/)?.[1] ?? "";
  assert.equal((roster.match(/name:/g) ?? []).length, 6);
});
test("homepage previews exactly three FAQ questions and avoids school sales copy", () => {
  const block=source.match(/const faqs = \[([\s\S]*?)\n\];/)?.[1] ?? "";
  assert.equal((block.match(/^  \[/gm) ?? []).length,3);
  assert.doesNotMatch(source,/Book a school demonstration/i);
  assert.doesNotMatch(source,/school pilot/i);
});
test("homepage links to the agents, adaptation, and FAQ", () => {
  for (const href of ["/agents","/how-flowst-adapts","/support/faq"]) assert.match(source,new RegExp(href.replaceAll("/","\\/")));
});
