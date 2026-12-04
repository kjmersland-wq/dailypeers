import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { PrivacyContent } from "@/components/dailypeers/policy-content";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/privacy")({
  head: () => pageMeta("Privacy Policy", "How DailyPeers handles account and service data, Paddle payments, privacy-friendly analytics and your GDPR rights."),
  component: () => <LegalPage eyebrow="Clear and fair" title="Privacy Policy" description="How DailyPeers handles account and service data, Paddle payments, privacy-friendly analytics and your GDPR rights."><PrivacyContent /></LegalPage>,
});
