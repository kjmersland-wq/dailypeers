import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/dailypeers/site";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "Daily conversations. Real connection.",
      "DailyPeers connects older adults with 1–3 familiar local peers through automatic daily phone conversations. No app needed. Start with a 14-day free trial.",
    ),
  component: Home,
});
