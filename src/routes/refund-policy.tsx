import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, RefundContent } from "@/components/dailypeers/legal";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/refund-policy")({
  head: () => pageMeta("Cancellation and refunds", "DailyPeers cancellation and refund information, including planned 14-day refunds and automatic renewal."),
  component: Page,
});
function Page() {
  return (
    <LegalPage eyebrow="Clear and fair" title="Refund Policy" description="Current availability and the cancellation and refund terms planned for launch.">
      <RefundContent />
    </LegalPage>
  );
}
