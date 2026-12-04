import { createFileRoute } from "@tanstack/react-router";
import { Account } from "@/components/dailypeers/account";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/signup")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string | undefined; plan?: "basis" | "plus"; period?: "monthly" | "yearly"; currency?: "EUR" | "USD" } => ({
    redirect: typeof s["redirect"] === "string" ? s["redirect"] : undefined,
    plan: s["plan"] === "plus" ? "plus" : "basis",
    period: s["period"] === "yearly" ? "yearly" : "monthly",
    currency: s["currency"] === "USD" ? "USD" : "EUR",
  }),
  head: () =>
    pageMeta(
      "Get started",
      "Choose Basis or Plus and create a DailyPeers account with clear trial and renewal terms and required policy acceptance. Paddle checkout awaits activation.",
    ),
  component: Page,
});
function Page() {
  const { redirect, plan, period, currency } = Route.useSearch();
  return <Account signup redirect={redirect} initialPlan={plan ?? "basis"} initialPeriod={period ?? "monthly"} initialCurrency={currency ?? "EUR"} />;
}
