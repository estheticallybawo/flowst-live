import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { COMPANY_LINKS, NAVIGATION_GROUPS, PRIMARY_LINKS } from "../lib/navigation.ts";
import { PARTNERS } from "../lib/partners.ts";

test("Partnerships is a first-class company route", () => {
  assert.ok(existsSync("app/partnerships/page.tsx"));
  const support = NAVIGATION_GROUPS.find((group) => group.label === "Support");
  assert.ok(support?.items.some((item) => item.href === "/partnerships"));
  assert.deepEqual(PRIMARY_LINKS.map((item) => item.href), ["/about"]);
  assert.ok(COMPANY_LINKS.some((item) => item.href === "/partnerships"));
  assert.match(readFileSync("app/sitemap.ts", "utf8"), /"\/partnerships"/);
});

test("partnership page is focused on corporate contributions without other recruitment routes", () => {
  const source = readFileSync("app/partnerships/page.tsx", "utf8");
  assert.match(source, /title: "Corporate partnerships \| Flowst"/);
  assert.match(source, /companies and brands/);
  assert.match(source, /education priorities/);
  assert.equal((source.match(/id="partnership-paths"/g) ?? []).length, 1);
  assert.doesNotMatch(source, /partnerPaths|partnership-paths__list|Pebbles|SILT|\b(?:investors?|VCs?|volunteers?|researchers?|policymakers?)\b/i);
  assert.doesNotMatch(source, /id="(?:educators|education-partners|investors|communities|builders|institutions)"/);
  assert.doesNotMatch(source, /industry-leading|world-class|guaranteed/i);
});

test("partnerships support teacher preparation and wider experiential learning as goals", () => {
  const source = readFileSync("app/partnerships/page.tsx", "utf8");
  assert.match(source, /equip (?:teachers|the people teaching them)/i);
  assert.match(source, /AI training/);
  const tasks = [...source.matchAll(/<dt>([^<]+)<\/dt>/g)].map((match) => match[1]).join(" ");
  assert.match(tasks, /lesson preparation/i);
  assert.match(tasks, /classroom support/i);
  assert.match(tasks, /assess(?:ing|ment| understanding)/i);
  assert.match(source, /design goal[^.]*without adding another layer of work for teachers/i);
  assert.match(source, /teacher feedback/i);
  assert.match(source, /students, teachers, and school owners/);
  assert.match(source, /visits, practical activities, industry connections, and educational media/);
  assert.match(source, /widen access to learning technology/i);
});

test("the partner credit names only confirmed in60 and uses its real supplied logo", () => {
  assert.deepEqual(PARTNERS, [{
    id: "startupin60",
    name: "in60",
    category: "Media partner",
    website: "https://startupin60.com/",
    logoSrc: "/assets/partners/startupin60.jpg",
  }]);
  const partner = PARTNERS[0];
  assert.ok(partner.name && partner.logoSrc);
  const logoPath = `public${partner.logoSrc}`;
  assert.ok(existsSync(logoPath));
  const logo = readFileSync(logoPath);
  assert.deepEqual([...logo.subarray(0, 3)], [0xff, 0xd8, 0xff]);
  assert.equal(new URL(partner.website!).protocol, "https:");
  const page = readFileSync("app/partnerships/page.tsx", "utf8");
  const component = readFileSync("components/marketing/PartnerCommunity.tsx", "utf8");
  assert.equal((page.match(/<PartnerCommunity\s*\/>/g) ?? []).length, 1);
  const bandPosition = page.search(/<PartnerCommunity\s*\/>/);
  assert.ok(bandPosition > page.indexOf('className="partnership-hero'));
  assert.ok(bandPosition < page.indexOf('id="partnership-paths"'));
  assert.ok(bandPosition < page.indexOf('id="teachers-first"'));
  assert.match(page, /href="#our-partners"/);
  assert.match(component, /id="our-partners"/);
  assert.match(component, /href=\{partner\.website\}/);
  assert.match(component, /target="_blank"/);
  assert.match(component, /rel="noopener noreferrer"/);
  assert.match(component, /opens in a new tab/);
  assert.doesNotMatch(component, /partnership-partners__invite|Your brand|<Button/);
  assert.doesNotMatch([page, component, JSON.stringify(PARTNERS)].join("\n"), /Delta|delta-media|logo pending/i);
});

test("partnership CTA preselects the correct contact reason", () => {
  const page = readFileSync("app/partnerships/page.tsx", "utf8");
  const contact = readFileSync("app/support/contact/page.tsx", "utf8");
  const form = readFileSync("components/marketing/SupportForm.tsx", "utf8");
  const contactHref = page.match(/const contactHref = "([^"]+)"/)?.[1];
  assert.equal(contactHref, "/support/contact?reason=partnership");
  assert.match(page, /href=\{contactHref\}/);
  assert.match(contact, /reason === "partnership"/);
  assert.match(contact, /defaultReason=\{partnership \? "Partnership inquiry" : ""\}/);
  assert.match(contact, /corporate partnership/i);
  assert.match(form, /<option value="Partnership inquiry">Corporate partnership<\/option>/);
  assert.doesNotMatch(form, /<option>Agents<\/option>/);
});
