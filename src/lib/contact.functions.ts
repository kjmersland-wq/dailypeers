import { createServerFn } from "@tanstack/react-start";
import { legalConfig } from "./operator";
import { contactSchema } from "./contact";

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("contact_submissions").insert({ id, ...data });
    if (error) {
      console.error("contact insert failed", error);
      return { ok: false as const };
    }
    try {
      const { sendTemplateEmail } = await import("./email-templates/send-email");
      await sendTemplateEmail("contact-notification", legalConfig.SUPPORT_EMAIL, {
        templateData: data,
        idempotencyKey: `contact-notification-${id}`,
        replyTo: data.email,
      });
    } catch (e) {
      console.error("contact notification failed", e);
    }
    return { ok: true as const };
  });
