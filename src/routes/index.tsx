import { createFileRoute } from "@tanstack/react-router";
import { MarketingPage } from "@/components/dailypeers/marketing";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/")({
  head: () => pageMeta("DailyPeers — Daily phone companionship", "Familiar local peers and an automatic daily phone call for older adults. No app needed. Family can help with setup and payment."),
  component: () => <MarketingPage kind="home" />,
});
