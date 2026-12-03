import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/dailypeers/account";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => pageMeta("Your dashboard", "Your DailyPeers subscription and family circle."),
  component: Dashboard,
});
