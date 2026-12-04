import { createFileRoute } from "@tanstack/react-router";
import { Account } from "@/components/dailypeers/account";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/login")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string | undefined; recover?: boolean } => ({
    redirect: typeof s["redirect"] === "string" ? s["redirect"] : undefined,
    recover: s["recover"] === "true" || s["recover"] === true,
  }),
  head: () =>
    pageMeta(
      "Log in",
      "Log in to your DailyPeers account.",
    ),
  component: Page,
});
function Page() {
  const { redirect, recover } = Route.useSearch();
  return <Account redirect={redirect} recovery={recover ?? false} />;
}
