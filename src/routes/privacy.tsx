import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/dailypeers/legal";
import { pageMeta } from "@/lib/dailypeers";
import { operatorLine } from "@/lib/operator";
export const Route = createFileRoute("/privacy")({
  head: () => pageMeta("Privacy Policy", "How DailyPeers collects, uses and protects personal data, and your rights under the GDPR."),
  component: Page,
});
function Page() {
  return (
    <LegalPage eyebrow="Your privacy" title="Privacy Policy" description="We keep this simple and honest: what we collect, why we collect it, and the choices you have.">
      <h2>1. Who we are</h2>
      <p>DailyPeers is operated by {operatorLine} (the “controller”). You can reach us at any time through our <Link to="/contact">contact form</Link>.</p>
      <h2>2. What we collect today</h2>
      <ul>
        <li><strong>Account details:</strong> your name and email address, and the information needed to authenticate your account. Google sign-in shares account information needed for sign-in if you choose it.</li>
        <li><strong>Contact messages:</strong> the name, email address and message you submit through our contact form. Messages are stored and sent to the operator for a personal reply.</li>
        <li><strong>Daily planner, journal and routines:</strong> entries are saved in this browser on your device. The app does not upload or sync them to your account. Exported backups contain your entries; keep them somewhere private. Clearing this browser’s storage may delete entries.</li>
        <li><strong>Sample family dashboard:</strong> the people and activities shown are examples. Changes to the sample circle, schedule and check-ins remain in the page session and are not saved as live service records.</li>
      </ul>
      <p>No phone connections, live peer matching or paid subscriptions are active through this website. We do not collect payment-card details or call recordings. Your journal may contain personal information you choose to write; those entries remain local to your device and are not sent to us by the app.</p>
      <h2>3. Why we use this information</h2>
      <p>We use account details to provide your account and contact details to respond to your request (steps requested by you and performance of a contract). We process necessary security information to protect the site (legitimate interest) and information required by law (legal obligation).</p>
      <p>We do not sell your personal data or use contact messages for advertising.</p>
      <h2>4. Providers and planned service data</h2>
      <p>Our hosting, authentication and email-delivery providers process information needed to operate the website and deliver support messages. Access to contact messages is restricted to the operator and necessary service providers. You can request more information through the <Link to="/contact">contact form</Link>.</p>
      <p>Future family sharing and account sync will require additional data processing. We will explain the recipients, any international transfers and your choices before those features launch. Any separate future telephone service will need its own clear disclosures before phone numbers or call preferences are collected. No Merchant of Record is currently active for purchases on this site.</p>
      <p>Optional wellbeing information will require a separate, appropriate consent process before collection. No such live collection is active today.</p>
      <h2>5. Website analytics and cookies</h2>
      <p>Sign-in uses necessary browser storage to maintain your authenticated session. You can sign out or clear your browser storage to end that session.</p>
      <p>We use privacy-friendly visitor analytics provided by our hosting platform, Lovable. It uses no cookies, stores nothing on your device, doesn’t keep IP addresses and doesn’t identify you. It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors and clicks. Detailed data is kept for 90 days and daily summaries for one year. We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Lovable’s privacy policy</a> explains how it handles it.</p>
      <p>The daily tools use browser storage for your plans, notes and routines. You can delete those entries with the app’s local-delete control or your browser settings. They are not automatically removed when you sign out of your account.
      </p>
      <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
      <h2>6. How long we keep data</h2>
      <p>We keep account data while your account remains open. After you close your account, we delete or anonymise it within 90 days, except where a legal obligation requires longer retention. No billing records are created by purchases on this site today. Contact form messages are deleted after 24 months. Device-local plans and journal entries remain until you delete them, clear browser data or lose access to the device; we cannot delete or recover them remotely.</p>
      <h2>7. Your rights (GDPR)</h2>
      <p>You have the right to access, correct, delete or export your data, to restrict or object to processing, and to withdraw consent at any time. You may also complain to a data protection authority — in Poland, the President of the Personal Data Protection Office (UODO). To use any of these rights, simply write to us through the <Link to="/contact">contact form</Link>.</p>
      <h2>8. Changes</h2>
      <p>If we change this policy, we will update this page and, for important changes, let account holders know in advance.</p>
    </LegalPage>
  );
}
