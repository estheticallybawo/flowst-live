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
    assert.deepEqual(JSON.parse(webhook.body).organization,"Bright School");
  } finally { globalThis.fetch=original; process.env=previous; }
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

