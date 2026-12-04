import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { pageMeta, plans, annualPrice, trialDays } from "@/lib/dailypeers";
import { operatorLine } from "@/lib/operator";
export const Route = createFileRoute("/terms")({
  head: () => pageMeta("Terms of Service", "DailyPeers digital-tool terms, free early access, local data storage and planned subscription, renewal and refund terms."),
  component: Page,
});
function Page() {
  return (
    <LegalPage eyebrow="The fine print, made clear" title="Terms of Service" description="Terms for the digital tools available today and the paid plans proposed for the future.">
      <h2>1. Operator and current availability</h2>
      <p>DailyPeers is operated by {operatorLine}. The daily planner, journal, routines, activity library and local backup tools are working and free during early access. You may also create an account and contact support. No paid subscription, trial, peer matching or phone connection is activated through the site today.</p>
      <p>Personal entries in the daily tools are stored in your browser on your device, not in your account. Export a backup to keep a separate copy. Clearing browser data may delete entries. The separate family dashboard still contains clearly marked examples; it does not send invitations, place calls or book events.</p>
      <h2>2. The digital product and its limits</h2>
      <p>DailyPeers is a digital everyday companion for older adults: personal planning, journaling, activity inspiration and routines. Planned Plus tools include family sharing, multi-device sync and shared planning. These Plus features are not yet available.</p>
      <p>Automatic peer conversations are a separate future concept and are not part of the current digital tools or proposed Basis and Plus digital subscriptions. We do not sell paid conversation partners or paid community access through this product. DailyPeers is not a medical service, health-monitoring service, crisis line or substitute for professional care. In an emergency, contact your local emergency service (112 in the EU). We do not guarantee friendship or health outcomes. Activity suggestions are general inspiration, not professional advice.</p>
      <h2>3. Planned digital subscriptions and prices</h2>
      <ul>
        {plans.map((plan) => <li key={plan.name}><strong>{plan.name}:</strong> €{plan.monthly} / ${plan.monthly} per month, or €{annualPrice(plan.monthly)} / ${annualPrice(plan.monthly)} per year.</li>)}
      </ul>
      <p>Annual prices cover twelve months for the price of ten. At launch, first-time subscribers are intended to receive a {trialDays}-day free trial. There will be one active subscription per account. Applicable taxes, the total charge, renewal interval and first billing date will be shown before purchase.</p>
      <h2>4. Payment status and planned billing</h2>
      <p>No payment provider or Merchant of Record is active for purchases through this website. Paddle is being considered, subject to its written acceptance of the actual service and seller eligibility. This website does not claim Paddle approval or affiliation.</p>
      <p>Before paid subscriptions become available, we will identify the approved payment provider, any Merchant of Record and the applicable purchase terms. Do not send payment-card details through our contact form.</p>
      <p>At launch, subscriptions are intended to renew automatically each month or year unless cancelled. A family member may purchase for another adult only with that person's agreement. Creating an account is not a purchase.</p>
      <h2>5. Cancellation, refunds and plan changes at launch</h2>
      <p>You may cancel at any time to stop the next renewal. Access continues until the paid period ends. Cancel before the free trial ends to avoid a charge. Refunds are described in our <Link to="/refund">Refund Policy</Link>.</p>
      <p>Plan changes are intended to take effect immediately, with the prorated price difference charged or credited. The change and its cost must be shown before you confirm it.</p>
      <h2>6. Kind and safe participation</h2>
      <p>Participation must be voluntary. Do not harass, threaten, discriminate against or exploit others; solicit money; sell products during calls; send spam; share someone else's personal information without permission; or use false identities. Do not upload or share content you do not have the right to use. Current journal entries are local; no public posting or sharing feature is active.</p>
      <p>We may restrict accounts that breach these rules. The digital tools are intended for adults. Future sharing will require the necessary permissions and safeguards before launch.</p>
      <h2>7. Reliability and consumer rights</h2>
      <p>Digital tools depend on your browser and device. Browser storage can be cleared or unavailable; please keep backups of important notes. We cannot guarantee uninterrupted availability or recover device-local entries that have been deleted. Nothing in these terms excludes or limits mandatory consumer rights or liability that cannot lawfully be excluded.</p>
      <h2>8. Changes, governing law and contact</h2>
      <p>These terms are governed by Polish law, without reducing mandatory protections in your country. Material changes will be communicated to account holders. Launch terms will be available before any purchase.</p>
      <p>Use our <Link to="/contact">contact form</Link> for support, privacy questions or complaints. Our public support address is <a href="mailto:support@dailypeers.com">support@dailypeers.com</a>; the form is currently the reliable way to reach us. Operator information is on our <Link to="/legal">Legal / Impressum</Link> page.</p>
    </LegalPage>
  );
}
