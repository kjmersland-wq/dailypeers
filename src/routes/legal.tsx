import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { ImpressumContent } from "@/components/dailypeers/policy-content";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/legal")({
  head: () => pageMeta("Legal / Impressum", "DailyPeers operator identity, contact details and planned Paddle purchase arrangement."),
  component: () => <LegalPage eyebrow="Clear and fair" title="Legal / Impressum" description="DailyPeers operator identity, contact details and planned Paddle purchase arrangement."><ImpressumContent /></LegalPage>,
});
