import { createFileRoute } from "@tanstack/react-router";
import { MarketingPage } from "@/components/dailypeers/marketing";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/about")({
  head: () => pageMeta("Our story", "Why DailyPeers creates simple software for everyday phone companionship between older adults."),
  component: () => <MarketingPage kind="about" />,
});
