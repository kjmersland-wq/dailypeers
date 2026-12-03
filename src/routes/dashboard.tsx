import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/dailypeers/account";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/dashboard")({
  head: () =>
    pageMeta(
      "Family dashboard preview",
      "Explore a sample DailyPeers family dashboard with familiar peers, a daily call schedule and gentle wellbeing check-ins.",
    ),
  component: Dashboard,
});
