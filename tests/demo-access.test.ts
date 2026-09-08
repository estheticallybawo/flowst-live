import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
test("demo access gate validates codes server-side", () => {
  const route=readFileSync("app/api/demo-access/route.ts","utf8");
  assert.match(route,/DEMO_ACCESS_CODES/);
  assert.match(route,/allowedCodes\.includes/);
});
test("demo page clearly describes the current earlier experience", () => {
  const page=readFileSync("app/demo-access/page.tsx","utf8");
  assert.match(page,/current learning demo represents Flowst's earlier guided-learning experience/i);
  assert.match(page,/School, Home, Canvas, and Projects experiences are being developed/i);
});
