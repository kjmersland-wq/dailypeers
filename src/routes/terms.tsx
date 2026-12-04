import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/terms")({
  head: () => pageMeta("Terms of Service", "The terms for using DailyPeers, including subscriptions, billing via Polar and cancellation."),
  component: Page,
});
function Page() {
  return (
    <LegalPage eyebrow="The fine print, made clear" title="Terms of Service" description="These terms explain what you can expect from DailyPeers, and what we ask of you.">
      <h2>1. The service</h2>
      <p>DailyPeers is a subscription service operated by Kjell Mersland, Gabin, Poland. It connects older adults with 1–3 local peers for short, automatically scheduled daily phone conversations, with optional activities, events and family features depending on the plan.</p>
      <p>DailyPeers is a social conversation service. It is <strong>not</strong> a medical service, health monitoring service or crisis line, and it does not replace professional help. Peers are not trained to give medical, psychological or emergency advice. In an emergency, always call your local emergency number (112 in the EU).</p>
      <h2>2. Plans and prices</h2>
      <ul>
        <li><strong>Basis:</strong> €19 / $19 per month, or €190 / $190 per year.</li>
        <li><strong>Plus:</strong> €29 / $29 per month, or €290 / $290 per year.</li>
      </ul>
      <p>New subscriptions include a 14-day free trial. Applicable taxes may be added at checkout depending on your location.</p>
      <h2>3. Payments via Polar (Merchant of Record)</h2>
      <p>All payments, subscriptions, invoicing and international sales tax/VAT for DailyPeers are handled by Polar (Polar Software, Inc.), our Merchant of Record. When you subscribe, you buy from Polar, which processes your payment, issues your invoices and collects and pays the applicable taxes. Polar’s own terms also apply to your purchase.</p>
      <p>Subscriptions renew automatically at the end of each monthly or yearly period until cancelled. A family member may purchase and manage a subscription on behalf of the person using the service, with that person’s agreement.</p>
      <h2>4. Cancellation</h2>
      <p>You can cancel at any time. Cancellation stops the next renewal; the service continues until the end of the period you have paid for. If you cancel during the free trial, you will not be charged. Refunds are described in our <Link to="/refund">Refund Policy</Link>.</p>
      <h2>5. Acceptable use</h2>
      <p>Every conversation should feel safe and kind. You agree not to:</p>
      <ul>
        <li>harass, threaten, insult, exploit or deceive other members;</li>
        <li>send spam or make unwanted repeated contact;</li>
        <li>behave inappropriately in calls, including sexual, abusive or discriminatory language;</li>
        <li>ask peers for money, sell products or promote services;</li>
        <li>share another member’s personal information without permission;</li>
        <li>provide false information or use the service for any unlawful purpose.</li>
      </ul>
      <p>We may suspend or end accounts that break these rules, to protect our community.</p>
      <h2>6. Liability</h2>
      <p>We work hard to keep calls reliable, but we cannot guarantee that every call will connect, for example due to network issues. Peers are fellow members, not our employees, and we are not responsible for what they say or do. To the extent permitted by law, our total liability is limited to the amount you paid in the 12 months before the claim. Nothing in these terms limits rights you have as a consumer under applicable law.</p>
      <h2>7. Changes and governing law</h2>
      <p>We may update these terms and will give notice of important changes. These terms are governed by the laws of Poland, without affecting mandatory consumer protections in your country. Questions? Please use our <Link to="/contact">contact form</Link> or email <a href="mailto:support@dailypeers.com">support@dailypeers.com</a>.</p>
    </LegalPage>
  );
}
