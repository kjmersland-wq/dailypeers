import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/dailypeers/account";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => pageMeta("Your dashboard", "Your DailyPeers account and a clearly marked family dashboard example. No calls, subscriptions or invitations are activated."),
  component: Dashboard,
});
