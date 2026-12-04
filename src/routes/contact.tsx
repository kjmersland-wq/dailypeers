import { createFileRoute } from "@tanstack/react-router";
import { Site, Intro } from "@/components/dailypeers/site";
import { ContactForm } from "@/components/dailypeers/legal";
import { pageMeta } from "@/lib/dailypeers";
import { operator } from "@/lib/operator";
export const Route = createFileRoute("/contact")({
  head: () => pageMeta("Contact us", "Questions about DailyPeers? Send us a message and we’ll reply personally."),
  component: Page,
});
function Page() {
  return (
    <Site>
      <Intro eyebrow="We’d love to hear from you" title="Contact us" description="Questions, ideas, or just want to say hello? Send us a message and we’ll get back to you personally." />
      <section className="section">
        <div className="container">
          <p className="mb-8">
            Customer support:{" "}
            <a href="mailto:support@dailypeers.com">support@dailypeers.com</a>.
          </p>
          <p className="mb-8 text-muted-foreground">Please use the form below to reach {operator.name}, the DailyPeers operator at {operator.streetAddress}, {operator.postalCode}, {operator.town}, {operator.country}. This is currently our reliable support channel. We reply to the email address you provide. Never include passwords or payment-card details.</p>
          <ContactForm />
        </div>
      </section>
    </Site>
  );
}
