import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { TermsContent } from "@/components/dailypeers/policy-content";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/terms")({
  head: () => pageMeta("Terms of Service", "DailyPeers companionship software terms: participation, Paddle orders, prices, renewal, cancellation and consumer rights."),
  component: () => <LegalPage eyebrow="Clear and fair" title="Terms of Service" description="DailyPeers companionship software terms: participation, Paddle orders, prices, renewal, cancellation and consumer rights."><TermsContent /></LegalPage>,
});
