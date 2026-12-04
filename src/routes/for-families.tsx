import { createFileRoute } from "@tanstack/react-router";
import { MarketingPage } from "@/components/dailypeers/marketing";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/for-families")({
  head: () => pageMeta("DailyPeers for families", "Help your loved one set up daily phone companionship and manage payment, with their agreement and privacy first."),
  component: () => <MarketingPage kind="family" />,
});
