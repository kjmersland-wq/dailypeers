import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, RefundContent } from "@/components/dailypeers/legal";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/refund")({
  head: () => pageMeta("Refund Policy", "Current DailyPeers payment availability and the planned 14-day trial, cancellation and refund policy."),
  component: Page,
});
function Page() {
  return (
    <LegalPage eyebrow="Clear and fair" title="Refund Policy" description="Current availability and the cancellation and refund terms planned for launch.">
      <RefundContent />
    </LegalPage>
  );
}
