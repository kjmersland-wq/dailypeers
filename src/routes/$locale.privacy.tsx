import { createFileRoute } from "@tanstack/react-router";
import { LocalizedPolicy } from "@/components/dailypeers/localized-policy";
import { localeHead, isLocale } from "@/lib/i18n/locales";
import { message } from "@/lib/i18n/messages";
export const Route = createFileRoute("/$locale/privacy")({
  head: ({ params }) => { const locale = isLocale(params.locale) ? params.locale : "en"; return localeHead(locale,"privacy",message("privacy",locale),message("legalDescription",locale)); },
  component: () => <LocalizedPolicy kind="privacy" />,
});
