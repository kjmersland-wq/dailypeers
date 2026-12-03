import { createFileRoute } from "@tanstack/react-router";
import { Account } from "@/components/dailypeers/account";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/signup")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string | undefined } => ({
    redirect: typeof s["redirect"] === "string" ? s["redirect"] : undefined,
  }),
  head: () =>
    pageMeta(
      "Get started",
      "Create your DailyPeers account and start a 14-day free trial.",
    ),
  component: Page,
});
function Page() {
  const { redirect } = Route.useSearch();
  return <Account signup redirect={redirect} />;
}
