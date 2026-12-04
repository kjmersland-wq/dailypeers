import { useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { Site, Intro } from "@/components/dailypeers/site";
import { Button } from "@/components/ui/button";
import { useServerFn } from "@tanstack/react-start";
import { contactSchema } from "@/lib/contact";
import { sendContactMessage } from "@/lib/contact.functions";

export const legalUpdated = "3 December 2026";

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
