import { renderWelcomeEmail } from "../../../lib/email/welcome.ts";

export type LeadType = "notify" | "demo" | "contact" | "feature_request";
interface BaseLead { type: LeadType; name?: string; email: string; source: string; createdAt: string; }
export interface NotifyLead extends BaseLead { type: "notify"; }
export interface DemoLead extends BaseLead { type: "demo"; organization?: string; role?: string; audienceSize?: string; message?: string; }
export interface ContactLead extends BaseLead { type: "contact"; name: string; reason: string; organization?: string; profession?: string; interests?: string; message: string; privacyAccepted: true; }
export interface FeatureRequestLead extends BaseLead { type: "feature_request"; name: string; productArea: string; problem: string; proposedImprovement: string; beneficiaries: string; importance: string; supportingDetail?: string; privacyAccepted: true; }
export type LeadPayload = NotifyLead | DemoLead | ContactLead | FeatureRequestLead;

interface DestinationResult { ok: boolean; status: number; }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BREVO_CONTACTS_URL = "https://api.brevo.com/v3/contacts";
const BREVO_EMAIL_URL = "https://api.brevo.com/v3/smtp/email";
const GENERIC_ERROR = "We couldn't deliver your request yet. Please try again.";

function clean(value: unknown, max = 1000): string | undefined {
  if (typeof value !== "string") return undefined;
  const normalized = value.replace(/\0/g, "").replace(/\r\n/g, "\n").trim();
  return normalized ? normalized.slice(0, max) : undefined;
}
function listId(value?: string) { const id = value ? Number.parseInt(value, 10) : NaN; return Number.isFinite(id) ? id : undefined; }
function escapeHtml(value: string) { return value.replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" })[char] || char); }

async function postWebhook(payload: LeadPayload): Promise<DestinationResult | null> {
  const url = process.env.FLOWST_LEAD_WEBHOOK_URL;
  if (!url) return null;
  try {
    const headers: Record<string,string> = { "content-type": "application/json" };
    if (process.env.FLOWST_LEAD_WEBHOOK_SECRET) headers.authorization = `Bearer ${process.env.FLOWST_LEAD_WEBHOOK_SECRET}`;
    const response = await fetch(url, { method: "POST", headers, body: JSON.stringify(payload) });
    return { ok: response.ok, status: response.ok ? 200 : 502 };
  } catch { return { ok: false, status: 502 }; }
}

async function postBrevoContact(payload: NotifyLead | DemoLead): Promise<DestinationResult | null> {
  const apiKey = process.env.BREVO_API_KEY;
  const targetList = listId(payload.type === "demo" ? process.env.BREVO_DEMO_LIST_ID ?? process.env.BREVO_WAITLIST_LIST_ID : process.env.BREVO_WAITLIST_LIST_ID);
  if (!apiKey || !targetList) return null;
  const attributes: Record<string,string> = {};
  if (payload.name) attributes.FIRSTNAME = payload.name.split(/\s+/)[0];
  const response = await fetch(BREVO_CONTACTS_URL, {
    method: "POST",
    headers: { accept: "application/json", "api-key": apiKey, "content-type": "application/json" },
    body: JSON.stringify({ email: payload.email, listIds: [targetList], updateEnabled: true, ...(Object.keys(attributes).length ? { attributes } : {}) }),
  });
  return { ok: response.ok, status: response.ok ? 200 : 502 };
}

async function sendWelcome(payload: NotifyLead) {
  if (process.env.BREVO_SEND_WELCOME_EMAIL !== "true" || !process.env.BREVO_API_KEY || !process.env.BREVO_SENDER_EMAIL) return;
  const rendered = renderWelcomeEmail({ name: payload.name });
  try {
    await fetch(BREVO_EMAIL_URL, {
      method: "POST",
      headers: { accept: "application/json", "api-key": process.env.BREVO_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({
        sender: { name: process.env.BREVO_SENDER_NAME ?? "Flowst", email: process.env.BREVO_SENDER_EMAIL },
        to: [{ email: payload.email, ...(payload.name ? { name: payload.name } : {}) }],
        replyTo: { name: process.env.BREVO_SENDER_NAME ?? "Flowst", email: process.env.BREVO_REPLY_TO_EMAIL ?? process.env.BREVO_SENDER_EMAIL },
        subject: rendered.subject, htmlContent: rendered.html, textContent: rendered.text,
      }),
    });
  } catch (error) { console.error("Flowst welcome email failed.", error instanceof Error ? error.message : "Unknown error"); }
}

function supportRows(payload: ContactLead | FeatureRequestLead): Array<[string,string]> {
  if (payload.type === "contact") {
    const rows: Array<[string,string]> = [["Type","Contact"],["Name",payload.name],["Email",payload.email],["Reason",payload.reason]];
    if (payload.profession) rows.push(["Role or profession",payload.profession]);
    if (payload.interests) rows.push(["Interests",payload.interests]);
    rows.push(["Organization",payload.organization ?? ", "],["Message",payload.message],["Source",payload.source],["Created",payload.createdAt]);
    return rows;
  }
  return [["Type","Feature request"],["Name",payload.name],["Email",payload.email],["Product area",payload.productArea],["Problem",payload.problem],["Proposed improvement",payload.proposedImprovement],["Beneficiaries",payload.beneficiaries],["Importance",payload.importance],["Supporting detail",payload.supportingDetail ?? ", "],["Source",payload.source],["Created",payload.createdAt]];
}

async function postSupportEmail(payload: ContactLead | FeatureRequestLead): Promise<DestinationResult | null> {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;
  const supportEmail = process.env.FLOWST_SUPPORT_EMAIL;
  if (!apiKey || !senderEmail || !supportEmail) return null;
  const rows = supportRows(payload);
  const html = `<h1>${payload.type === "contact" ? "Flowst contact request" : "Flowst feature request"}</h1><table style="border-collapse:collapse">${rows.map(([label,value]) => `<tr><th style="text-align:left;padding:8px;border-bottom:1px solid #ddd">${escapeHtml(label)}</th><td style="white-space:pre-wrap;padding:8px;border-bottom:1px solid #ddd">${escapeHtml(value)}</td></tr>`).join("")}</table>`;
  try {
    const response = await fetch(BREVO_EMAIL_URL, {
      method: "POST",
      headers: { accept: "application/json", "api-key": apiKey, "content-type": "application/json" },
      body: JSON.stringify({
        sender: { name: process.env.BREVO_SENDER_NAME ?? "Flowst", email: senderEmail },
        to: [{ email: supportEmail }],
        replyTo: { name: payload.name, email: payload.email },
        subject: payload.type === "contact" ? `Flowst contact: ${payload.reason}` : `Flowst feature request: ${payload.productArea}`,
        htmlContent: html,
        textContent: rows.map(([label,value]) => `${label}: ${value}`).join("\n\n"),
      }),
    });
    return { ok: response.ok, status: response.ok ? 200 : 502 };
  } catch { return { ok: false, status: 502 }; }
}

function base(body: Record<string,unknown>, type: LeadType, email: string): BaseLead {
  return { type, email, name: clean(body.name, 100), source: clean(body.source, 200) ?? "useflowst.com", createdAt: new Date().toISOString() };
}
function required(body: Record<string,unknown>, key: string, max: number): string | null { return clean(body[key], max) ?? null; }

export async function POST(request: Request) {
  let body: Record<string,unknown>;
  try { body = await request.json(); } catch { return Response.json({ ok:false, error:"Invalid JSON payload." }, { status:400 }); }

  const type = clean(body.type, 30) as LeadType | undefined;
  if (!type || !["notify","demo","contact","feature_request"].includes(type)) return Response.json({ ok:false, error:"Unsupported request type." }, { status:400 });
  if (clean(body.companyWebsite, 200)) return Response.json({ ok:true });
  const email = clean(body.email, 254)?.toLowerCase();
  if (!email || !EMAIL_RE.test(email)) return Response.json({ ok:false, error:"A valid email address is required." }, { status:400 });

  if (type === "notify" || type === "demo") {
    const shared = base(body, type, email);
    const payload: NotifyLead | DemoLead = type === "notify"
      ? { ...shared, type }
      : { ...shared, type, organization: clean(body.organization,150), role: clean(body.role,100), audienceSize: clean(body.audienceSize,50), message: clean(body.message,2000) };
    const brevo = await postBrevoContact(payload);
    if (brevo?.ok) { if (payload.type === "notify") void sendWelcome(payload); return Response.json({ ok:true, destination:"brevo" }); }
    const webhook = await postWebhook(payload);
    if (webhook?.ok) return Response.json({ ok:true, destination:"webhook" });
    return Response.json({ ok:false, error:GENERIC_ERROR }, { status:brevo?.status ?? webhook?.status ?? 503 });
  }

  if (body.privacyAccepted !== true) return Response.json({ ok:false, error:"Privacy acceptance is required." }, { status:400 });
  const name = required(body,"name",100);
  if (!name) return Response.json({ ok:false, error:"Your name is required." }, { status:400 });

  let payload: ContactLead | FeatureRequestLead;
  if (type === "contact") {
    const reason = required(body,"reason",100), message = required(body,"message",3000);
    if (!reason || !message) return Response.json({ ok:false, error:"A reason and message are required." }, { status:400 });
    payload = { ...base(body,type,email), type, name, reason, organization:clean(body.organization,150), profession:clean(body.profession,150), interests:clean(body.interests,2000), message, privacyAccepted:true };
  } else {
    const productArea=required(body,"productArea",100), problem=required(body,"problem",2000), proposedImprovement=required(body,"proposedImprovement",2000), beneficiaries=required(body,"beneficiaries",300), importance=required(body,"importance",100);
    if (!productArea || !problem || !proposedImprovement || !beneficiaries || !importance) return Response.json({ ok:false, error:"Please complete every required feature-request field." }, { status:400 });
    payload = { ...base(body,type,email), type, name, productArea, problem, proposedImprovement, beneficiaries, importance, supportingDetail:clean(body.supportingDetail,2000), privacyAccepted:true };
  }

  const [emailResult, webhookResult] = await Promise.all([postSupportEmail(payload), postWebhook(payload)]);
  const destinations = [emailResult?.ok ? "email" : null, webhookResult?.ok ? "webhook" : null].filter(Boolean);
  if (destinations.length) return Response.json({ ok:true, destinations });
  return Response.json({ ok:false, error:GENERIC_ERROR }, { status:emailResult?.status ?? webhookResult?.status ?? 503 });
}
