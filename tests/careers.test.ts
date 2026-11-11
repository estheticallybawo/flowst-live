import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";

const careersPage = readFileSync("app/careers/page.tsx", "utf8");
const navigation = readFileSync("lib/navigation.ts", "utf8");
const careersCss = readFileSync("app/styles/careers.css", "utf8");

test("careers page exists and has proper SEO metadata", () => {
  assert.ok(existsSync("app/careers/page.tsx"));
  assert.match(careersPage, /title:\s*"Careers \| The Flowst Experience"/);
  assert.match(careersPage, /description:/);
});

test("careers page establishes remote-first, equity ownership, and beta-first onboarding", () => {
  assert.match(careersPage, /Remote-first/i);
  assert.match(careersPage, /equity ownership|founding equity/i);
  assert.match(careersPage, /Step inside the beta|beta-first/i);
  assert.match(careersPage, /In-Person Retreats|gatherings/i);
});

test("careers page features the team tech stack in a calm signature bar", () => {
  const stack = ["Node.js", "JavaScript", "Python", "AWS", "Next.js", "Vue"];
  for (const item of stack) {
    assert.ok(careersPage.includes(item), `missing stack technology: ${item}`);
  }
  assert.match(careersCss, /\.careers-stack__bar/);
  assert.match(careersCss, /\.careers-stack-pill/);
});

test("careers page emphasizes ownership, independent critical thinking, and clarity", () => {
  assert.match(careersPage, /Independent Critical Thinkers & Self-Starters/);
  assert.match(careersPage, /ownership/i);
  assert.match(careersPage, /Radical Clarity & Precision/);
});

test("careers page enforces personal learning experience and verified AI savviness requirements", () => {
  assert.match(careersPage, /personal experience, observation, or insight/i);
  assert.match(careersPage, /worldview/i);
  assert.match(careersPage, /conviction/i);
  assert.match(careersPage, /graduate/i);
  assert.match(careersPage, /AI savviness/i);
  assert.match(careersPage, /certifications/i);
});

test("careers page groups roles by department with exclusive accordion dropdowns and equity allocations", () => {
  const departments = [
    "Executive",
    "Engineering",
    "Research",
    "Design",
    "Curriculum",
    "People & Communications",
  ];

  for (const dept of departments) {
    assert.ok(careersPage.includes(dept), `missing department: ${dept}`);
  }

  // Exclusive department & role dropdown accordions
  assert.match(careersPage, /<details\s+className="careers-dept-accordion"\s+name="flowst-careers-department"/);
  assert.match(careersPage, /<details\s+className="careers-role-accordion"\s+name="flowst-careers-roles"/);
  assert.match(careersPage, /<summary>/);
  assert.match(careersPage, /0\.2%|0\.5%|2\.0%/);
});

test("careers page features all specialized generalist roles including GTM Engineer", () => {
  const roles = [
    "Chief Technology Officer (CTO)",
    "AI Engineer",
    "Product Engineer",
    "Go-To-Market Engineer (GTM Engineer)",
    "Research Engineer",
    "Pedagogical Research Specialist",
    "Design Engineer",
    "Instructional Designer",
    "Curriculum Engineer (Adaptive Pedagogy)",
    "Learning Experience & Subject Specialist",
    "People & Culture Lead",
    "Communications & Storytelling",
  ];

  for (const role of roles) {
    assert.ok(careersPage.includes(role), `missing role: ${role}`);
  }
});

test("careers page includes a direct, frictionless email application action", () => {
  assert.match(careersPage, /mailto:careers@useflowst\.com/);
  assert.match(careersPage, /Founding Interest at Flowst/);
});

test("careers page incorporates scroll animation data-reveal markers", () => {
  assert.match(careersPage, /data-reveal/);
});

test("careers page employs an editorial sticky rail split formation for high focus", () => {
  assert.match(careersPage, /className="careers-roles-layout marketing-container"/);
  assert.match(careersPage, /className="careers-roles__rail"/);
  assert.match(careersPage, /className="careers-roles__scrollable"/);
  assert.match(careersCss, /\.careers-roles-layout/);
  assert.match(careersCss, /\.careers-roles__rail/);
  assert.match(careersCss, /\.careers-roles__scrollable/);
});

test("careers page presents stack, department counts, and role meta as clean text without borders or pill containers", () => {
  assert.match(careersCss, /\.careers-stack-pill\s*\{[^}]*border:\s*none/);
  assert.match(careersCss, /\.careers-dept-count\s*\{[^}]*border:\s*none/);
  assert.match(careersCss, /\.careers-equity-badge\s*\{[^}]*border:\s*none/);
  assert.match(careersCss, /\.careers-role-tag\s*\{[^}]*border:\s*none/);
});

test("careers page culture section provides crisp contrast on dark background", () => {
  assert.match(careersCss, /\.careers-model h2\s*\{[^}]*color:\s*#ffffff !important/);
  assert.match(careersCss, /\.careers-model p\s*\{[^}]*color:\s*rgba\(255,\s*255,\s*255,\s*0\.88\) !important/);
  assert.match(careersCss, /\.careers-model \.marketing-eyebrow\s*\{[^}]*color:\s*#dcecff !important/);
  assert.match(careersCss, /\.careers-model \.marketing-eyebrow::before/);
  assert.match(careersCss, /\.careers-model-perk strong\s*\{[^}]*color:\s*#ffffff !important/);
});

test("careers page introduces Flowst Partners Network for school distribution with early interest collection", () => {
  assert.match(careersPage, /Flowst(?:'s)? Partners Network/i);
  assert.match(careersPage, /distribution team|onboard schools/i);
  assert.match(careersPage, /coming soon/i);
  assert.match(careersPage, /mailto:careers@useflowst\.com/);
  assert.match(careersPage, /Early Interest: Flowst Partners Network/);
  assert.match(careersCss, /\.careers-network/);
  assert.match(careersCss, /\.careers-network__card/);
  // Ensure affiliate 5% commission details are omitted as requested
  assert.doesNotMatch(careersPage, /\b5%\s*commission|\bcommission\b/i);
});

test("careers navigation is properly exposed in navigation library and styling imported", () => {
  assert.match(navigation, /href:\s*"\/careers"/);
  assert.match(careersCss, /\.careers-hero/);
  assert.match(careersCss, /\.careers-stack/);
  assert.match(careersCss, /\.careers-departments/);
  assert.match(careersCss, /\.careers-dept-accordion/);
  assert.match(careersCss, /\.careers-role-accordion/);
});
