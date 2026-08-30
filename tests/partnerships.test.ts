import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { COMPANY_LINKS, NAVIGATION_GROUPS, PRIMARY_LINKS } from "../lib/navigation.ts";

test("Partnerships is a first-class company route", () => {
  assert.ok(existsSync("app/partnerships/page.tsx"));
  const support = NAVIGATION_GROUPS.find((group) => group.label === "Support");
  assert.ok(support?.items.some((item) => item.href === "/partnerships"));
  assert.deepEqual(PRIMARY_LINKS.map((item) => item.href), ["/about"]);
  assert.ok(COMPANY_LINKS.some((item) => item.href === "/partnerships"));
  assert.match(readFileSync("app/sitemap.ts", "utf8"), /"\/partnerships"/);
});

test("partnership page addresses every intended partner group without unsupported claims", () => {
  const source = readFileSync("app/partnerships/page.tsx", "utf8");
  for (const audience of ["Educators", "Community leaders & venue owners", "Investors & VCs", "Engineers & builders", "Institutions & research organizations"]) assert.match(source, new RegExp(audience.replace("&", "&")));
  assert.match(source, /Flowst is still at a stage/);
  assert.match(source, /Prospective Pebbles Education Partners/);
  assert.match(source, /applications, memberships, commissions, and partner status are not currently active/);
  assert.match(source, /A conversation does not imply an active funding round/);
  assert.doesNotMatch(source, /industry-leading|world-class|guaranteed/i);
});

test("partnership CTA preselects the correct contact reason", () => {
  const page = readFileSync("app/partnerships/page.tsx", "utf8");
  const contact = readFileSync("app/support/contact/page.tsx", "utf8");
  const form = readFileSync("components/marketing/SupportForm.tsx", "utf8");
  assert.match(page, /\/support\/contact\?reason=partnership/);
  assert.match(contact, /reason === "partnership"/);
  assert.match(contact, /defaultReason=\{partnership \? "Partnership inquiry" : ""\}/);
  assert.match(form, /<option>Partnership inquiry<\/option>/);
  assert.doesNotMatch(form, /<option>Agents<\/option>/);
});
