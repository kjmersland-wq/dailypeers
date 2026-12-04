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
      "Create a free DailyPeers account. No subscription, trial or payment is activated, and your device-local notes are not synced.",
    ),
  component: Page,
});
function Page() {
  const { redirect } = Route.useSearch();
  return <Account signup redirect={redirect} />;
}
