import { createFileRoute } from "@tanstack/react-router";
import { Account } from "@/components/dailypeers/account";
import { localeHead, isLocale } from "@/lib/i18n/locales";
import { message } from "@/lib/i18n/messages";
export const Route = createFileRoute("/$locale/signup")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string | undefined; plan?: "basis" | "plus"; period?: "monthly" | "yearly"; currency?: "EUR" | "USD" } => ({
    redirect: typeof s["redirect"] === "string" ? s["redirect"] : undefined,
    plan: s["plan"] === "plus" ? "plus" : "basis",
    period: s["period"] === "yearly" ? "yearly" : "monthly",
    currency: s["currency"] === "USD" ? "USD" : "EUR",
  }),
  head: ({ params }) => { const locale = isLocale(params.locale) ? params.locale : "en"; return localeHead(locale,"signup",message("signup",locale),message("accountDescription",locale)); },
  component: Page,
});
function Page() {
  const { redirect, plan, period, currency } = Route.useSearch();
  return <Account signup redirect={redirect} initialPlan={plan ?? "basis"} initialPeriod={period ?? "monthly"} initialCurrency={currency ?? "EUR"} />;
}
