import { createFileRoute } from "@tanstack/react-router";
import { Account } from "@/components/dailypeers/account";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/login")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string | undefined } => ({
    redirect: typeof s["redirect"] === "string" ? s["redirect"] : undefined,
  }),
  head: () =>
    pageMeta(
      "Log in",
      "Log in to your DailyPeers account.",
    ),
  component: Page,
});
function Page() {
  const { redirect } = Route.useSearch();
  return <Account redirect={redirect} />;
}
