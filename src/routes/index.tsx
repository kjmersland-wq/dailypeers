import { createFileRoute } from "@tanstack/react-router";
import { Companion } from "@/components/dailypeers/companion";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/")({
  head: () => pageMeta("Daily planner and personal journal", "DailyPeers is a simple digital companion for older adults: plan your day, keep memories, find activity ideas and save routines. Free early access."),
  component: Companion,
});
