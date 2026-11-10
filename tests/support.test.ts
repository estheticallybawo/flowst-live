import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../app/api/leads/route.ts";
function request(body: Record<string,unknown>) { return new Request("https://useflowst.com/api/leads",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)}); }
test("support submission validates privacy and required fields", async () => {
  const response=await POST(request({type:"contact",name:"Ada",email:"ada@example.com",reason:"Question",message:"Hello"}));
  assert.equal(response.status,400);
  assert.match((await response.json()).error,/Privacy/);
});
test("contact email is sent and complete payload is mirrored to webhook", async () => {
  const previous={...process.env};
  process.env.BREVO_API_KEY="key"; process.env.BREVO_SENDER_EMAIL="sender@example.com"; process.env.FLOWST_SUPPORT_EMAIL="support@example.com"; process.env.FLOWST_LEAD_WEBHOOK_URL="https://hooks.example.com";
  const calls: Array<{url:string;body:string}>=[];
  const original=globalThis.fetch;
  globalThis.fetch=async (input,init) => { calls.push({url:String(input),body:String(init?.body ?? "")}); return new Response(null,{status:200}); };
  try {
    const response=await POST(request({type:"contact",name:"Ada",email:"ada@example.com",reason:"School demonstration",organization:"Bright School",message:"We need a demo.",privacyAccepted:true,source:"test"}));
    assert.equal(response.status,200);
    assert.equal(calls.length,2);
    const webhook=calls.find((call)=>call.url.includes("hooks.example.com"));
    assert.ok(webhook);
    const mirrored = JSON.parse(webhook.body);
    assert.deepEqual(mirrored.organization,"Bright School");
    assert.equal("profession" in mirrored, false);
    assert.equal("interests" in mirrored, false);
    const email = calls.find((call) => call.url === "https://api.brevo.com/v3/smtp/email");
    assert.ok(email);
    assert.doesNotMatch(JSON.parse(email.body).textContent, /Role or profession:|Interests:/);
  } finally { globalThis.fetch=original; process.env=previous; }
});

const betaInterest = {
  type: "contact",
  reason: "Beta team",
  name: "Ada",
  email: "ada@example.com",
  message: "Interested in testing Flowst and sharing feedback.",
  privacyAccepted: true,
  source: "useflowst.com/home-community-beta",
  profession: "Educator and parent",
  interests: "Student understanding and responsible AI",
};

test("beta interest reaches support email and webhook without joining the waitlist", async () => {
  const previous = { ...process.env };
  const original = globalThis.fetch;
  process.env.BREVO_API_KEY = "test-key";
  process.env.BREVO_SENDER_EMAIL = "sender@example.com";
  process.env.FLOWST_SUPPORT_EMAIL = "support@example.com";
  process.env.FLOWST_LEAD_WEBHOOK_URL = "https://hooks.example.com/beta";
  process.env.BREVO_WAITLIST_LIST_ID = "123";
  process.env.BREVO_SEND_WELCOME_EMAIL = "true";
  const calls: Array<{ url: string; method: string | undefined; body: string }> = [];
  globalThis.fetch = async (input, init) => {
    calls.push({ url: String(input), method: init?.method, body: String(init?.body ?? "") });
    return new Response(null, { status: 202 });
  };

  try {
    const response = await POST(request(betaInterest));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true, destinations: ["email", "webhook"] });
    assert.equal(calls.length, 2);
    assert.ok(calls.every((call) => call.method === "POST"));
    assert.ok(calls.every((call) => !call.url.endsWith("/v3/contacts")));

    const email = calls.find((call) => call.url === "https://api.brevo.com/v3/smtp/email");
    assert.ok(email);
    const sentEmail = JSON.parse(email.body);
    assert.equal(sentEmail.subject, "Flowst contact: Beta team");
    assert.deepEqual(sentEmail.to, [{ email: "support@example.com" }]);
    assert.deepEqual(sentEmail.replyTo, { name: betaInterest.name, email: betaInterest.email });
    assert.ok(sentEmail.textContent.includes(betaInterest.message));
    assert.ok(sentEmail.textContent.includes(betaInterest.source));
    assert.ok(sentEmail.textContent.includes(`Role or profession: ${betaInterest.profession}`));
    assert.ok(sentEmail.textContent.includes(`Interests: ${betaInterest.interests}`));
    assert.ok(sentEmail.htmlContent.includes(betaInterest.profession));
    assert.ok(sentEmail.htmlContent.includes(betaInterest.interests));

    const webhook = calls.find((call) => call.url === "https://hooks.example.com/beta");
    assert.ok(webhook);
    const mirrored = JSON.parse(webhook.body);
    assert.deepEqual(mirrored, { ...betaInterest, createdAt: mirrored.createdAt });
    assert.ok(!Number.isNaN(Date.parse(mirrored.createdAt)));
  } finally {
    globalThis.fetch = original;
    process.env = previous;
  }
});

test("optional beta details are sanitized and bounded while older submissions still work", async () => {
  const previous = { ...process.env };
  const original = globalThis.fetch;
  process.env.BREVO_API_KEY = "test-key";
  process.env.BREVO_SENDER_EMAIL = "sender@example.com";
  process.env.FLOWST_SUPPORT_EMAIL = "support@example.com";
  process.env.FLOWST_LEAD_WEBHOOK_URL = "https://hooks.example.com/beta";
  const professionPrefix = "Educator & parent\n";
  const interestsPrefix = "Student understanding\n";
  const cases = [
    { profession: undefined, interests: undefined, expectedProfession: undefined, expectedInterests: undefined },
    { profession: 123, interests: " \0\r\n ", expectedProfession: undefined, expectedInterests: undefined },
    {
      profession: ` \0Educator & parent\r\n${"P".repeat(180)} `,
      interests: ` \0Student understanding\r\n${"I".repeat(2100)} `,
      expectedProfession: professionPrefix + "P".repeat(150 - professionPrefix.length),
      expectedInterests: interestsPrefix + "I".repeat(2000 - interestsPrefix.length),
    },
  ];

  try {
    for (const details of cases) {
      const calls: Array<{ url: string; body: string }> = [];
      globalThis.fetch = async (input, init) => {
        calls.push({ url: String(input), body: String(init?.body ?? "") });
        return new Response(null, { status: 200 });
      };
      const response = await POST(request({ ...betaInterest, profession: details.profession, interests: details.interests }));
      assert.equal(response.status, 200);
      assert.equal(calls.length, 2);
      const webhook = calls.find((call) => call.url === "https://hooks.example.com/beta");
      const email = calls.find((call) => call.url === "https://api.brevo.com/v3/smtp/email");
      assert.ok(webhook);
      assert.ok(email);
      const mirrored = JSON.parse(webhook.body);
      const sentEmail = JSON.parse(email.body);
      assert.equal(mirrored.reason, betaInterest.reason);
      assert.equal(mirrored.source, betaInterest.source);
      assert.equal(sentEmail.subject, "Flowst contact: Beta team");

      for (const [key, label, expected] of [
        ["profession", "Role or profession", details.expectedProfession],
        ["interests", "Interests", details.expectedInterests],
      ] as const) {
        assert.equal(mirrored[key], expected, key);
        if (expected === undefined) {
          assert.equal(key in mirrored, false, key);
          assert.ok(!sentEmail.textContent.includes(`${label}:`), label);
          assert.ok(!sentEmail.htmlContent.includes(`>${label}</th>`), label);
        } else {
          assert.ok(sentEmail.textContent.includes(`${label}: ${expected}`), label);
        }
      }
      if (details.expectedProfession) {
        assert.equal(mirrored.profession.length, 150);
        assert.equal(mirrored.interests.length, 2000);
        assert.ok(sentEmail.htmlContent.includes("Educator &amp; parent"));
        assert.ok(!sentEmail.htmlContent.includes("Educator & parent"));
      }
    }
  } finally {
    globalThis.fetch = original;
    process.env = previous;
  }
});

test("beta interest reports delivery failure instead of claiming success", async () => {
  const previous = { ...process.env };
  const original = globalThis.fetch;
  process.env.BREVO_API_KEY = "test-key";
  process.env.BREVO_SENDER_EMAIL = "sender@example.com";
  process.env.FLOWST_SUPPORT_EMAIL = "support@example.com";
  process.env.FLOWST_LEAD_WEBHOOK_URL = "https://hooks.example.com/beta";
  process.env.BREVO_WAITLIST_LIST_ID = "123";
  process.env.BREVO_SEND_WELCOME_EMAIL = "true";

  try {
    for (const failure of ["rejected", "unreachable"]) {
      const calls: string[] = [];
      globalThis.fetch = async (input) => {
        calls.push(String(input));
        if (failure === "unreachable") throw new Error("Destination unavailable");
        return new Response(null, { status: 503 });
      };

      const response = await POST(request(betaInterest));
      assert.equal(response.status, 502, failure);
      const result = await response.json();
      assert.equal(result.ok, false, failure);
      assert.match(result.error, /couldn't deliver/i);
      assert.equal("destinations" in result, false, failure);
      assert.deepEqual(calls.sort(), ["https://api.brevo.com/v3/smtp/email", "https://hooks.example.com/beta"].sort());
    }
  } finally {
    globalThis.fetch = original;
    process.env = previous;
  }
});

test("feature requests fail safely when no destination is configured", async () => {
  const previous={...process.env};
  delete process.env.BREVO_API_KEY; delete process.env.BREVO_SENDER_EMAIL; delete process.env.FLOWST_SUPPORT_EMAIL; delete process.env.FLOWST_LEAD_WEBHOOK_URL;
  try {
    const response=await POST(request({type:"feature_request",name:"Ada",email:"ada@example.com",productArea:"Flowst Home",problem:"A meaningful problem",proposedImprovement:"A useful improvement",beneficiaries:"Learners",importance:"Important",privacyAccepted:true}));
    assert.equal(response.status,503);
    assert.match((await response.json()).error,/couldn't deliver/i);
  } finally { process.env=previous; }
});

