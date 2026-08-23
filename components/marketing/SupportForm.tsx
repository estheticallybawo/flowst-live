"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

type FormKind = "contact" | "feature_request";
type SubmitState = "idle" | "loading" | "success" | "error";

function Field({ label, name, children, wide = false }: { label: string; name: string; children: React.ReactNode; wide?: boolean }) {
  return <label className={`form-field${wide ? " form-field--wide" : ""}`} htmlFor={name}>{label}{children}</label>;
}

export function SupportForm({ kind, defaultReason = "" }: { kind: FormKind; defaultReason?: string }) {
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");
  const feature = kind === "feature_request";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...values, type: kind, privacyAccepted: values.privacyAccepted === "on", source: `useflowst.com/support/${feature ? "request-feature" : "contact"}` }) });
      const data = await response.json().catch(() => null) as { error?: string } | null;
      if (!response.ok) throw new Error(data?.error || "We could not deliver your message.");
      setState("success");
      setMessage(feature ? "Thank you. Your feature request has been delivered." : "Thank you. Your message has been delivered.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "We could not deliver your message.");
    }
  }

  return <form className="support-form" onSubmit={submit} noValidate>
    <div className="form-grid">
      <Field label="Name" name="name"><input id="name" name="name" required maxLength={100} autoComplete="name" /></Field>
      <Field label="Email" name="email"><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" /></Field>
      <label className="honeypot" aria-hidden="true">Company website<input name="companyWebsite" tabIndex={-1} autoComplete="off" /></label>
      {feature ? <>
        <Field label="Product area" name="productArea">
          <select id="productArea" name="productArea" required defaultValue=""><option value="" disabled>Select an area</option><option>Flowst School</option><option>Flowst Home</option><option>Flowst Games</option><option>Agents</option><option>Accessibility</option><option>Other</option></select>
        </Field>
        <Field label="Importance" name="importance">
          <select id="importance" name="importance" required defaultValue=""><option value="" disabled>Select importance</option><option>Helpful</option><option>Important</option><option>Critical to my use case</option></select>
        </Field>
        <Field label="What problem are you experiencing?" name="problem" wide><textarea id="problem" name="problem" required maxLength={2000} /></Field>
        <Field label="What improvement do you propose?" name="proposedImprovement" wide><textarea id="proposedImprovement" name="proposedImprovement" required maxLength={2000} /></Field>
        <Field label="Who would benefit?" name="beneficiaries" wide><input id="beneficiaries" name="beneficiaries" required maxLength={300} /></Field>
        <Field label="Supporting detail (optional)" name="supportingDetail" wide><textarea id="supportingDetail" name="supportingDetail" maxLength={2000} /></Field>
      </> : <>
        <Field label="Reason" name="reason">
          <select id="reason" name="reason" required defaultValue={defaultReason}><option value="" disabled>Choose a reason</option><option>General question</option><option>Partnership inquiry</option><option>School demonstration</option><option>Flowst Games partnership</option><option>Press or collaboration</option><option>Privacy or data</option><option>Something else</option></select>
        </Field>
        <Field label="Organization (optional)" name="organization"><input id="organization" name="organization" maxLength={150} autoComplete="organization" /></Field>
        <Field label="Message" name="message" wide><textarea id="message" name="message" required maxLength={3000} /></Field>
      </>}
    </div>
    <label className="form-consent"><input type="checkbox" name="privacyAccepted" required /><span>I have read and accept the <a href="/privacy" target="_blank">Privacy notice</a> for this submission.</span></label>
    {state === "success" ? <p className="form-status" role="status">{message}</p> : null}
    {state === "error" ? <p className="form-status form-status--error" role="alert">{message} You can also email <a href="mailto:info@useflowst.com">info@useflowst.com</a>.</p> : null}
    <div><Button type="submit" variant="accent" disabled={state === "loading"}>{state === "loading" ? "Sending…" : feature ? "Send feature request" : "Send message"}</Button></div>
  </form>;
}

