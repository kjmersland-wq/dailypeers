import { createFileRoute } from "@tanstack/react-router";
import {
  Site,
  Intro,
  Steps,
  Heading,
  Checks,
  CTA,
  FAQ,
  images,
} from "@/components/dailypeers/site";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageMeta(
      "How it works",
      "Meet familiar local peers, choose a time, and simply answer the phone. Discover how DailyPeers makes daily companionship easy.",
    ),
  component: HowItWorks,
});
function HowItWorks() {
  return (
    <Site>
      <Intro
        eyebrow="Simple by design"
        title="Your only job? Say hello."
        description="No apps to download. No new technology to master. Just real people, connected by an ordinary phone call."
      />
      <section className="section">
        <div className="container">
          <Steps />
        </div>
      </section>
      <section className="section section-soft">
        <div className="container editorial-grid">
          <div className="editorial-copy">
            <div className="eyebrow">A rhythm that feels right</div>
            <h2 className="editorial-title">
              Same people. Same time.
              <br />
              Something to look forward to.
            </h2>
            <p>
              Tell us a little about yourself, your neighbourhood and what you enjoy. We help you
              find a small circle of people with something in common.
            </p>
            <Checks
              items={[
                "Choose a daily time together",
                "Receive an automatic call on your usual phone",
                "Talk for a few minutes — with no pressure",
                "Let conversations turn into shared walks and outings",
              ]}
            />
          </div>
          <img
            src={images.phone}
            className="editorial-image"
            alt="An older woman enjoying an easy phone call at home"
          />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Heading eyebrow="A few things you might wonder" title="Simple answers." />
          <FAQ />
        </div>
      </section>
      <CTA />
    </Site>
  );
}
