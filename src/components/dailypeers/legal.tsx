import { useState, type ReactNode } from "react";

import { useLanguage } from "./language";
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
  const { t } = useLanguage();
  const titles: Record<string, string> = { "Terms of Service": "Bruksvilkår", "Privacy Policy": "Personvernerklæring", "Refund Policy": "Angrerett, oppsigelse og refusjon", "Legal / Impressum": "Juridisk informasjon / Impressum" };
  return (
    <Site>
      <Intro eyebrow={t(eyebrow, "Tydelig og enkelt")} title={t(title, titles[title] ?? title)} description={t("Read about your rights, the service and how to get help.", "Les om rettighetene dine, tjenesten og hvordan du får hjelp.")} />
      <section className="section">
        <div className="container legal-body">
          <p className="legal-updated">{t("Last updated", "Sist oppdatert")}: {t(legalUpdated, "4. desember 2026")}</p>
          {children}
        </div>
      </section>
    </Site>
  );
}


export function ContactForm() {
  const { t } = useLanguage();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const send = useServerFn(sendContactMessage);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  if (status === "sent")
    return (
      <div className="contact-success" role="status">
        <Check />
        <h2>{t("Thank you — your message has arrived.", "Takk – meldingen din har kommet frem.")}</h2>
        <p>{t("We read every message personally and will reply to the email address you gave us.", "Vi leser alle meldinger personlig og svarer til e-postadressen du oppga.")}</p>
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
          setErrors(Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), t(i.message, i.path[0] === "name" ? "Skriv inn navnet ditt (maks 100 tegn)." : i.path[0] === "email" ? "Skriv inn en gyldig e-postadresse." : "Skriv en melding (maks 1000 tegn).")])));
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
          <label htmlFor={f}>{f === "name" ? t("Your name", "Navnet ditt") : t("Email address", "E-postadresse")}</label>
          <input id={f} name={f} type={f === "email" ? "email" : "text"} required autoComplete={f} maxLength={f === "name" ? 100 : 255} aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `${f}-error` : undefined} />
          {errors[f] && <p className="field-error" id={`${f}-error`}>{errors[f]}</p>}
        </div>
      ))}
      <div className="field">
        <label htmlFor="message">{t("Your message", "Meldingen din")}</label>
        <textarea id="message" name="message" required rows={6} maxLength={1000} aria-invalid={!!errors["message"]} aria-describedby={errors["message"] ? "message-error" : undefined} />
        {errors["message"] && <p className="field-error" id="message-error">{errors["message"]}</p>}
      </div>
      {status === "failed" && (
        <p className="field-error" role="alert">{t("Sorry, your message could not be sent. Please try again in a moment.", "Beklager, meldingen kunne ikke sendes. Prøv igjen om litt.")}</p>
      )}
      <Button type="submit" size="lg" disabled={status === "sending"}>
        {status === "sending" ? t("Sending…", "Sender…") : t("Send message", "Send melding")}
      </Button>
    </form>
  );
}

export { RefundContent } from "./policy-content";
