import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
const source=readFileSync("app/page.tsx","utf8");
const copySource=source.replace(/\{\s*" "\s*\}/g," ").replace(/\s+/g," ");
test("homepage explains its audience, inspiration, goals, and worldview", () => {
  assert.match(source,/eyebrow="Learning in Motion"/);
  assert.match(source,/intro="Flowst is a dedicated learning platform and community for young people\./);
  for (const audience of ["For young people", "For educators", "For parents"]) assert.ok(source.includes(audience));
  assert.match(copySource,/Our inspiration starts with the teenage years/);
  assert.match(copySource,/a search for belonging/);
  assert.match(copySource,/question the responses they receive, and strengthen their own judgment/);
  assert.match(copySource,/educators set objectives, approve materials, and decide what comes next/);
  assert.match(copySource,/progress to be visible in what a learner can do/);
  assert.match(source,/Recall and explanation/);
  assert.match(source,/Application and reasoning/);
  assert.match(source,/Growing independence/);
  assert.match(copySource,/learning continues anywhere, feels fun to return to, and brings people together/);
  assert.match(copySource,/build communities around their discoveries/);
  assert.match(source,/Who is Flowst for\?/);
  assert.match(copySource,/Parents and educators belong here as learners, too/);
  const studios = readFileSync("components/studios/StudiosShowcase.tsx", "utf8");
  assert.match(studios,/Where curiosity comes alive/);
  assert.match(studios,/educational storytelling on YouTube/);
  assert.match(studios,/ask better questions, think more deeply, and build understanding/);
  assert.match(studios,/Welcome to Flowst Nexus/);
  assert.match(studios,/questioning what AI produces/);
  assert.doesNotMatch(studios,/keep school hours|character you want to spend time with|playful to continue after the school day/);
});

test("homepage leaves the feature catalogue in navigation and explains people and purpose", () => {
  assert.doesNotMatch(source,/getFeatureById|RELEASE_LABELS|FeatureRows|feature-index|Explore feature/);
  assert.doesNotMatch(source,/<h[234][^>]*>\s*(?:Agent workspaces|Canvas|Projects|Airs)/);
  const faqBlock=source.match(/const faqs = \[([\s\S]*?)\n\];/)?.[1] ?? "";
  assert.doesNotMatch(faqBlock,/workspaces|coming soon|At launch|features/i);
});

test("homepage preserves the original section order and six-agent hero", () => {
  const content = source.slice(source.indexOf("<SiteShell>"));
  const markers = ["<PageHero", 'id="use-cases"', 'id="about-flowst"', 'id="intelligence"', "<StudiosShowcase", 'id="community"', 'id="support"', "<ClosingStatement"];
  const positions = markers.map((marker) => content.indexOf(marker));
  assert.ok(positions.every((position) => position >= 0));
  assert.ok(positions.every((position, index) => index === 0 || position > positions[index - 1]));
  assert.deepEqual([...content.matchAll(/<section\s+id="([^"]+)"/g)].map((match) => match[1]), ["use-cases", "about-flowst", "intelligence", "community", "support"]);
  for (const anchor of ["how-learning-works", "agent-workspaces"]) assert.ok(content.includes(`<span id="${anchor}" aria-hidden="true" />`));
  assert.doesNotMatch(content,/<section\b[^>]*id="agent-workspaces"/);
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
test("homepage links to the learning approach and FAQ", () => {
  for (const href of ["/how-flowst-adapts","/support/faq"]) assert.match(source,new RegExp(href.replaceAll("/","\\/")));
});

test("homepage About section invites visitors into the About chapters rather than reciting full essays", () => {
  assert.match(source, /id="about-flowst"/);
  assert.match(source, /about-preview-grid/);
  assert.match(source, /aboutPreviews\.map/);
  assert.match(source, /\/about#the-flowst-experience/);
  assert.match(source, /\/about#about-beliefs-title/);
  assert.match(source, /\/about#founder/);
  assert.match(source, /href="\/about"/);
});

