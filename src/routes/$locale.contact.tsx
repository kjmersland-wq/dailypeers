import { createFileRoute } from "@tanstack/react-router";
import { SupportPage } from "@/components/dailypeers/support";
import { localeHead, isLocale } from "@/lib/i18n/locales";
import { message } from "@/lib/i18n/messages";
export const Route = createFileRoute("/$locale/contact")({
  head: ({ params }) => { const locale = isLocale(params.locale) ? params.locale : "en"; return localeHead(locale,"contact",message("contact",locale),message("supportIntro",locale)); },
  component: SupportPage,
});
