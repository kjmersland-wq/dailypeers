import { createFileRoute } from "@tanstack/react-router";
import { Companion } from "@/components/dailypeers/companion";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/my-day")({
  head: () => pageMeta("My daily planner and journal", "Your free browser-local daily planner, journal and routines. Notes are not synced to your account."),
  component: Companion,
});
