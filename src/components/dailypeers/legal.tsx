import { useState, type ReactNode } from "react";
import { z } from "zod";
import { Check } from "lucide-react";
import { Site, Intro } from "@/components/dailypeers/site";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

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

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please tell us your name").max(100, "Please keep your name under 100 characters"),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  message: z.string().trim().min(1, "Please write a short message").max(2000, "Please keep your message under 2000 characters"),
});

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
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
        const { error } = await supabase.from("contact_submissions").insert(parsed.data);
        setStatus(error ? "failed" : "sent");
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
        <textarea id="message" name="message" rows={6} maxLength={2000} aria-invalid={!!errors["message"]} aria-describedby={errors["message"] ? "message-error" : undefined} />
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
