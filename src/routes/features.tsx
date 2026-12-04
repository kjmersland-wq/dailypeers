import { createFileRoute } from "@tanstack/react-router";
import { MarketingPage } from "@/components/dailypeers/marketing";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/features")({
  head: () => pageMeta("Companionship features", "Daily calls, familiar local peers, family support and optional Plus check-ins and activity ideas. No app needed."),
  component: () => <MarketingPage kind="features" />,
});
