import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { pageMeta } from "@/lib/dailypeers";
import { operator, operatorAddressLines } from "@/lib/operator";
export const Route = createFileRoute("/legal")({
  head: () => pageMeta("Legal notice (Impressum)", "Legal information about the operator of DailyPeers."),
  component: Page,
});
function Page() {
  return (
    <LegalPage eyebrow="Legal notice" title="Legal / Impressum" description="Information about who operates DailyPeers.">
      <h2>Operator</h2>
      <p>{operatorAddressLines.map((line) => <span key={line}>{line}<br /></span>)}</p>
      <p>
        Support phone: {operator.supportPhone}<br />
        Company registration number: {operator.registrationNumber}<br />
        VAT number: {operator.vatNumber}
      </p>
      <p>Bracketed fields are placeholders and will be replaced with the operator's official details before paid subscriptions become available.</p>
      <h2>Service</h2>
      <p>DailyPeers (dailypeers.com) offers a working digital daily planner, journal, activity library, routines and local backup tools for older adults. The digital tools are free during early access. Paid subscriptions, family sharing and account sync are not active. Automatic peer phone conversations are a separate future concept, not included in the digital subscription plans.</p>
      <h2>Payment status</h2>
      <p>No payment provider or Merchant of Record is active on this website. Any future provider will be identified before purchases become available. Nothing on this site implies payment-provider approval.</p>
      <h2>Contact</h2>
      <p>Please get in touch through our <Link to="/contact">contact form</Link>. Our public support address is <a href="mailto:support@dailypeers.com">support@dailypeers.com</a>. The contact form is currently the reliable way to reach the operator; messages are read and answered personally.</p>
      <h2>More information</h2>
      <p><Link to="/privacy">Privacy Policy</Link> · <Link to="/terms">Terms of Service</Link> · <Link to="/refund">Refund Policy</Link></p>
    </LegalPage>
  );
}
