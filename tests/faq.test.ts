import assert from "node:assert/strict";
import test from "node:test";
import { FAQ_CATEGORIES } from "../lib/faq.ts";
test("FAQ covers every agreed category", () => {
  assert.deepEqual(FAQ_CATEGORIES.map((category)=>category.title),["Getting Started","School","Home","Canvas","Projects","Agents and Adaptation","Privacy and Data"]);
});
test("FAQ states teacher, privacy, adaptation, and how to get started", () => {
  const copy=JSON.stringify(FAQ_CATEGORIES);
  assert.match(copy,/Teachers define objectives/);
  assert.match(copy,/fixed labels/);
  assert.match(copy,/academic learning evidence is private/i);
  assert.match(copy,/Get started to open the Flowst app at app\.useflowst\.com/i);
  assert.match(copy,/physical or digital products with Nyles/i);
  assert.match(copy,/supervise physical risk/i);
});

test("FAQ explains the learning community, progressive features, and private learner feedback", () => {
  const startingCopy = FAQ_CATEGORIES.find((category) => category.title === "Getting Started")?.items.map((item) => item.answer).join(" ") ?? "";
  const privacyCopy = FAQ_CATEGORIES.find((category) => category.title === "Privacy and Data")?.items.map((item) => item.answer).join(" ") ?? "";
  assert.match(startingCopy,/dedicated learning platform and community for young people/);
  assert.match(startingCopy,/Parents can support learning beyond class and explore their own interests within the community/);
  assert.match(startingCopy,/Teachers use evidence from students' work to assess understanding/);
  assert.match(startingCopy,/Get started to open the Flowst app at app\.useflowst\.com/);
  assert.match(startingCopy,/Features are being introduced progressively/);
  assert.doesNotMatch(startingCopy,/Join the launch list|Flowst is preparing for launch/);
  assert.match(privacyCopy,/does not give parents or other members automatic access to a learner's private academic feedback/);
});

test("privacy FAQ directs readers to the notice and contact details", () => {
  const items = FAQ_CATEGORIES.find((category) => category.title === "Privacy and Data")?.items ?? [];
  const notice = items.find((item) => /read the Privacy notice/.test(item.question));
  assert.ok(notice);
  assert.match(notice.answer,/useflowst\.com\/privacy/);
  assert.match(notice.answer,/info@useflowst\.com/);
  assert.doesNotMatch(JSON.stringify(items),/published draft|legal review|final legal advice/i);
});
