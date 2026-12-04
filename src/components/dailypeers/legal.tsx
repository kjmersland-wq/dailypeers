import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { refundWindowDays, trialDays } from "@/lib/dailypeers";
import { Check } from "lucide-react";
import { Site, Intro } from "@/components/dailypeers/site";
import { Button } from "@/components/ui/button";
import { useServerFn } from "@tanstack/react-start";
import { contactSchema } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";

export const legalUpdated = "4 December 2026";

export function LegalPage({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Site>
      <Intro eyebrow={eyebrow} title={title} description={description} />
      <section className="section">
        <div className="container legal-body">
          <p className="legal-updated">Last updated: {legalUpdated}</p>
          {children}
        </div>
      </section>
    </Site>
  );
}


export function RefundContent() {
  return (
    <>
      <h2>Current availability</h2>
      <p>DailyPeers offers free early access to its digital tools. No payments are collected and no paid subscription or trial is activated through this website. The following policy describes the intended terms when paid subscriptions become available.</p>
      <h2>{trialDays}-day free trial at launch</h2>
      <p>First-time subscribers will receive a {trialDays}-day free trial. Cancel before the trial ends and you will not be charged. Creating an account today does not start the trial. The first charge date and total price will be shown before you subscribe.</p>
      <h2>Cancellation and renewal</h2>
      <p>Planned subscriptions renew automatically each month or year until cancelled. You may cancel at any time to stop the next renewal and keep access until the end of the paid period. Cancellation does not itself request a refund.</p>
      <p>At launch, cancellation instructions will be provided in your billing confirmation and account. You can also request cancellation through our <Link to="/contact">contact form</Link>. No billing portal is active today.</p>
      <h2>{refundWindowDays}-day refund policy</h2>
      <p>You may request a full refund within {refundWindowDays} days of a subscription payment, including the first charge after a trial and monthly or yearly renewals. After that period, requests are reviewed individually. Your mandatory consumer rights always apply.</p>
      <h2>How to request a refund</h2>
      <p>Use the <Link to="/contact">contact form</Link> with the email address used for the purchase and, if available, the order reference. Do not send card details. Our public support address is <a href="mailto:support@dailypeers.com">support@dailypeers.com</a>; the contact form is currently the reliable way to reach us.</p>
      <p>Once payments are available, approved refunds will be returned to the original payment method through the provider identified on your receipt. Processing time will depend on the provider and your bank. We do not claim to have an approved payment provider today.</p>
      <h2>Questions?</h2>
      <p>We read every contact-form message personally and reply to the address you provide.</p>
    </>
  );
}


export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const send = useServerFn(sendContactMessage);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  if (status === "sent")
    return (
      <div className="contact-success" role="status">
        <Check />
        <h2>Thank you — your message has arrived.</h2>
        <p>We read every message personally and will reply to the email address you gave us.</p>
      </div>
    );
  return (
    <form
      className="contact-form"
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const parsed = contactSchema.safeParse(Object.fromEntries(form));
        if (!parsed.success) {
          setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message])));
          return;
        }
        setErrors({});
        setStatus("sending");
        try {
          const res = await send({ data: parsed.data });
          setStatus(res.ok ? "sent" : "failed");
        } catch {
          setStatus("failed");
        }
      }}
    >
      {(["name", "email"] as const).map((f) => (
        <div className="field" key={f}>
          <label htmlFor={f}>{f === "name" ? "Your name" : "Email address"}</label>
          <input id={f} name={f} type={f === "email" ? "email" : "text"} autoComplete={f} maxLength={f === "name" ? 100 : 255} aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `${f}-error` : undefined} />
          {errors[f] && <p className="field-error" id={`${f}-error`}>{errors[f]}</p>}
        </div>
      ))}
      <div className="field">
        <label htmlFor="message">Your message</label>
        <textarea id="message" name="message" rows={6} maxLength={1000} aria-invalid={!!errors["message"]} aria-describedby={errors["message"] ? "message-error" : undefined} />
        {errors["message"] && <p className="field-error" id="message-error">{errors["message"]}</p>}
      </div>
      {status === "failed" && (
        <p className="field-error" role="alert">Sorry, your message could not be sent. Please try again in a moment.</p>
      )}
      <Button type="submit" size="lg" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
