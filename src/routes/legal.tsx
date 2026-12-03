import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/legal")({
  head: () => pageMeta("Legal notice (Impressum)", "Legal information about the operator of DailyPeers."),
  component: Page,
});
function Page() {
  return (
    <LegalPage eyebrow="Legal notice" title="Legal / Impressum" description="Information about who operates DailyPeers.">
      <h2>Operator</h2>
      <p>Kjell Mersland<br />Gabin, Poland</p>
      <h2>Service</h2>
      <p>DailyPeers (dailypeers.com) — a subscription service for daily phone conversations with local peers. Payments are processed by Paddle.com, our merchant of record.</p>
      <h2>Contact</h2>
      <p>Please get in touch through our <Link to="/contact">contact form</Link>. For privacy reasons, no personal email address is displayed on this website. Every message is read and answered personally.</p>
      <h2>More information</h2>
      <p><Link to="/privacy">Privacy Policy</Link> · <Link to="/terms">Terms of Service</Link> · <Link to="/refund-policy">Refund Policy</Link></p>
    </LegalPage>
  );
}
