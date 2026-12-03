import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { pageMeta } from "@/lib/dailypeers";

export const Route = createFileRoute("/refund")({
  head: () =>
    pageMeta(
      "Refund Policy",
      "Cancel your DailyPeers subscription anytime and request a refund within 14 days of your first payment.",
    ),
  component: Page,
});

function Page() {
  return (
    <LegalPage
      eyebrow="No pressure"
      title="Refund Policy"
      description="DailyPeers wants you to feel comfortable trying the service."
    >
      <h2>14-day free trial</h2>
      <p>
        All new subscriptions include a 14-day free trial. You can cancel at any time during the
        trial and you will not be charged.
      </p>
      <h2>Cancellation</h2>
      <p>
        You can cancel your subscription at any time. Cancellation stops the next renewal. You will
        continue to have access until the end of the current paid period.
      </p>
      <h2>Refunds</h2>
      <p>
        If you are not satisfied, you can request a refund within 14 days of your first payment.
        After 14 days, refunds are handled on a case-by-case basis.
      </p>
      <h2>How to request a refund</h2>
      <p>
        Contact us through the contact form on this website and we will help you. Because Paddle is
        our merchant of record, some refund requests are processed directly by Paddle.
      </p>
      <h2>Questions?</h2>
      <p>Use the contact form. We read every message and reply personally.</p>
    </LegalPage>
  );
}
