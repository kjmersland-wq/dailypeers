import { createFileRoute } from "@tanstack/react-router";
import { MarketingPage } from "@/components/dailypeers/marketing";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/how-it-works")({
  head: () => pageMeta("How DailyPeers works", "Choose a call time, meet 1–3 familiar local peers and simply answer your phone. How DailyPeers companionship software works."),
  component: () => <MarketingPage kind="how" />,
});
