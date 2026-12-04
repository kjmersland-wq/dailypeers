import { createFileRoute, Link } from "@tanstack/react-router";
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
        All new subscriptions include a 14-day free trial. You will not be charged anything until the
        trial is over. If you cancel at any time during the trial, you will not be charged at all.
      </p>
      <h2>How to cancel</h2>
      <p>
        You can cancel your subscription at any time: sign in, open your dashboard and choose
        “Manage subscription” to open Polar’s customer portal. You can also cancel through the link in your Polar receipt email, or
        simply ask us through the <Link to="/contact">contact form</Link> or by email at{" "}
        <a href="mailto:support@dailypeers.com">support@dailypeers.com</a>. Cancellation stops the next
        renewal, and you keep access until the end of the current paid period.
      </p>
      <h2>Refunds</h2>
      <p>
        If you are not satisfied, you can request a refund within 14 days of your first payment.
        After 14 days, refunds are handled on a case-by-case basis. Where the law gives you
        additional rights, those always apply.
      </p>
      <h2>How to request a refund</h2>
      <p>
        Email us at <a href="mailto:support@dailypeers.com">support@dailypeers.com</a> or use the{" "}
        <Link to="/contact">contact form</Link>, with the email address you subscribed with. Payments
        are handled by Polar (Polar Software, Inc.), our Merchant of Record, so approved refunds are
        issued by Polar to your original payment method, usually within 5–10 business days. You can
        also contact Polar directly through your receipt email.
      </p>
      <h2>Questions?</h2>
      <p>Write to us any time. We read every message and reply personally.</p>
    </LegalPage>
  );
}
