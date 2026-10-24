import assert from "node:assert/strict";
import test from "node:test";
import { FAQ_CATEGORIES } from "../lib/faq.ts";
test("FAQ covers every agreed category", () => {
  assert.deepEqual(FAQ_CATEGORIES.map((category)=>category.title),["Getting Started","School","Home","Canvas","Projects","Agents and Adaptation","Privacy and Data"]);
});
test("FAQ states teacher, privacy, adaptation, and launch availability", () => {
  const copy=JSON.stringify(FAQ_CATEGORIES);
  assert.match(copy,/Teachers define objectives/);
  assert.match(copy,/fixed labels/);
  assert.match(copy,/academic learning evidence is private/i);
  assert.match(copy,/Join the launch list to get notified/i);
  assert.match(copy,/physical or digital products with Nyles/i);
  assert.match(copy,/supervise physical risk/i);
});

test("FAQ explains the shared launch journey and protects private learner feedback", () => {
  const startingCopy = FAQ_CATEGORIES.find((category) => category.title === "Getting Started")?.items.map((item) => item.answer).join(" ") ?? "";
  const privacyCopy = FAQ_CATEGORIES.find((category) => category.title === "Privacy and Data")?.items.map((item) => item.answer).join(" ") ?? "";
  assert.match(startingCopy,/dedicated learning platform and community for young people/);
  assert.match(startingCopy,/Parents can support learning beyond class and explore their own interests within the community/);
  assert.match(startingCopy,/Teachers use evidence from students' work to assess understanding/);
  assert.match(startingCopy,/Flowst is preparing for launch/);
  assert.match(startingCopy,/initial release[^.]*learning community[^.]*shared[^.]*understanding(?:-and-| and )feedback/);
  assert.match(startingCopy,/Individual agent workspaces will be introduced progressively within Flowst/);
  assert.match(privacyCopy,/does not give parents or other members automatic access to a learner's private academic feedback/);
});
