import { createFileRoute } from "@tanstack/react-router";
import { LocalizedPolicy } from "@/components/dailypeers/localized-policy";
import { localeHead, isLocale } from "@/lib/i18n/locales";
import { message } from "@/lib/i18n/messages";
export const Route = createFileRoute("/$locale/refund-policy")({
  head: ({ params }) => { const locale = isLocale(params.locale) ? params.locale : "en"; return localeHead(locale,"refund-policy",message("refund",locale),message("legalDescription",locale)); },
  component: () => <LocalizedPolicy kind="refund" />,
});
