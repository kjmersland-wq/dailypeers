import { createFileRoute } from "@tanstack/react-router";
import { MarketingPage } from "@/components/dailypeers/marketing";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/pricing")({
  head: () => pageMeta("Basis and Plus pricing", "Basis €19 / $19 monthly or €190 / $190 yearly; Plus €29 / $29 monthly or €290 / $290 yearly. 14-day trial at launch. Cancel anytime."),
  component: () => <MarketingPage kind="pricing" />,
});
