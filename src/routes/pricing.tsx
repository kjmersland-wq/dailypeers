import { createFileRoute } from "@tanstack/react-router";
import { Site, Intro, Pricing, FAQ, Comparison, Heading, CTA } from "@/components/dailypeers/site";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/pricing")({
  head: () =>
    pageMeta(
      "Planned digital subscription prices",
      "Planned DailyPeers digital subscriptions: Basis €19 / $19 monthly and Plus €29 / $29 monthly. Current tools are free; no paid subscription or trial is active.",
    ),
  component: PricingPage,
});
function PricingPage() {
  return (
    <Site>
      <Intro
        eyebrow="A small investment in belonging"
        title="Free today. Clear plans for tomorrow."
        description="Use the daily tools free during early access. These are proposed digital subscription prices, not an invitation to pay. Peer phone calls are not included."
      />
      <section className="section">
        <div className="container">
          <Pricing />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Heading eyebrow="Side by side" title="Compare the planned digital plans." />
          <Comparison />
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <Heading eyebrow="No surprises" title="A few questions, answered." />
          <FAQ />
        </div>
      </section>
      <CTA />
    </Site>
  );
}
