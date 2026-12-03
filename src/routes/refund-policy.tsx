import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/refund-policy")({
  head: () => pageMeta("Refund Policy", "Cancel DailyPeers anytime and request a full refund within 14 days of purchase."),
  component: Page,
});
function Page() {
  return (
    <LegalPage eyebrow="No pressure" title="Refund Policy" description="We want DailyPeers to feel right for you. If it doesn’t, getting your money back should be easy.">
      <h2>Cancel anytime</h2>
      <p>You can cancel your subscription at any time. Your access continues until the end of the period you have already paid for, and you will not be charged again.</p>
      <h2>14-day refund</h2>
      <p>If you are not happy, you can request a full refund within 14 days of any purchase — including the first payment after a free trial and yearly renewals. No questions asked.</p>
      <h2>How to request a refund</h2>
      <p>Payments are processed by Paddle, our merchant of record. To request a refund, either reply to your Paddle receipt email, visit <a href="https://paddle.net" target="_blank" rel="noreferrer">paddle.net</a>, or write to us through our <Link to="/contact">contact form</Link> and we will arrange it for you. Refunds are returned to the original payment method, usually within 5–10 business days.</p>
      <h2>After 14 days</h2>
      <p>After 14 days, payments are generally not refundable, but you can still cancel to stop future renewals. Where the law gives you additional rights, those always apply.</p>
    </LegalPage>
  );
}
