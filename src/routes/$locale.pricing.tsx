import { createFileRoute } from "@tanstack/react-router";
import { MarketingPage } from "@/components/dailypeers/marketing";
import { localeHead, isLocale } from "@/lib/i18n/locales";
import { message } from "@/lib/i18n/messages";
export const Route = createFileRoute("/$locale/pricing")({
  head: ({ params }) => { const locale = isLocale(params.locale) ? params.locale : "en"; return localeHead(locale, "pricing", message("pricingTitle", locale), message("homeDescription", locale)); },
  component: () => <MarketingPage kind="pricing" />,
});
