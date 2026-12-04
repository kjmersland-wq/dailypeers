import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { RefundContent } from "@/components/dailypeers/policy-content";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/refund-policy")({
  head: () => pageMeta("Cancellation and refunds", "DailyPeers cancellation and refund terms: 14-day trial and first-payment refunds, plus mandatory consumer rights."),
  component: () => <LegalPage eyebrow="Clear and fair" title="Refund Policy" description="DailyPeers cancellation and refund terms: 14-day trial and first-payment refunds, plus mandatory consumer rights."><RefundContent /></LegalPage>,
});
