import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/privacy")({
  head: () => pageMeta("Privacy Policy", "How DailyPeers collects, uses and protects personal data, and your rights under the GDPR."),
  component: Page,
});
function Page() {
  return (
    <LegalPage eyebrow="Your privacy" title="Privacy Policy" description="We keep this simple and honest: what we collect, why we collect it, and the choices you have.">
      <h2>1. Who we are</h2>
      <p>DailyPeers is operated by Kjell Mersland, Gabin, Poland (the “controller”). You can reach us at any time through our <Link to="/contact">contact form</Link>.</p>
      <h2>2. What data we collect</h2>
      <ul>
        <li><strong>Account details:</strong> name, email address, phone number and preferred call times.</li>
        <li><strong>Matching details:</strong> approximate location (town or area), language and interests you choose to share, so we can suggest local peers.</li>
        <li><strong>Family accounts:</strong> names and contact details of family members who are added to an account, and who pays for the subscription.</li>
        <li><strong>Call information:</strong> when calls are scheduled, connected and how long they last. We do not record the content of conversations.</li>
        <li><strong>Optional wellbeing check-ins (Plus):</strong> simple answers about sleep, mood and activity, if you choose to give them.</li>
        <li><strong>Payment information:</strong> handled by Polar (Polar Software, Inc.), our merchant of record. We receive confirmation of your subscription and billing status, but never your full card details.</li>
        <li><strong>Messages:</strong> what you send us through the contact form.</li>
      </ul>
      <h2>3. How we use your data</h2>
      <ul>
        <li>To provide the service: matching you with peers and arranging your daily calls (performance of a contract).</li>
        <li>To manage subscriptions, billing and support (performance of a contract and legal obligations).</li>
        <li>To process optional wellbeing answers only with your consent, which you can withdraw at any time.</li>
        <li>To keep the service safe and improve it (legitimate interest).</li>
      </ul>
      <p>We never sell your data, and we do not use it for advertising.</p>
      <h2>4. Who we share data with</h2>
      <ul>
        <li><strong>Polar (Polar Software, Inc.)</strong> — payments, subscriptions, invoicing and VAT as merchant of record.</li>
        <li><strong>Telephony and hosting providers</strong> — to place calls and run the website, under data processing agreements.</li>
        <li><strong>Your peers</strong> — only your first name, profile picture and shared interests, never your phone number.</li>
      </ul>
      <h2>5. Website analytics and cookies</h2>
      <p>We use privacy-friendly visitor analytics provided by our hosting platform, Lovable. It uses no cookies, stores nothing on your device, doesn’t keep IP addresses and doesn’t identify you. It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors and clicks. Detailed data is kept for 90 days and daily summaries for one year. We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Lovable’s privacy policy</a> explains how it handles it.</p>
      <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
      <h2>6. How long we keep data</h2>
      <p>We keep account data while your subscription is active. After you close your account, we delete or anonymise it within 90 days, except where we must keep billing records longer by law (usually up to 5 years). Contact form messages are deleted after 24 months.</p>
      <h2>7. Your rights (GDPR)</h2>
      <p>You have the right to access, correct, delete or export your data, to restrict or object to processing, and to withdraw consent at any time. You may also complain to a data protection authority — in Poland, the President of the Personal Data Protection Office (UODO). To use any of these rights, simply write to us through the <Link to="/contact">contact form</Link>.</p>
      <h2>8. Changes</h2>
      <p>If we change this policy, we will update this page and, for important changes, let account holders know in advance.</p>
    </LegalPage>
  );
}
