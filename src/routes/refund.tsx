import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { RefundContent } from "@/components/dailypeers/policy-content";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/refund")({
  head: () => pageMeta("Refund Policy", "14-day free trial, cancellation, statutory withdrawal rights and 14-day first-payment refunds through Paddle."),
  component: () => <LegalPage eyebrow="Clear and fair" title="Refund Policy" description="14-day free trial, cancellation, statutory withdrawal rights and 14-day first-payment refunds through Paddle."><RefundContent /></LegalPage>,
});
