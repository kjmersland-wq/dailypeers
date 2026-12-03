import { createFileRoute } from "@tanstack/react-router";
import { Site, Intro, Pricing, FAQ, Comparison, Heading, CTA } from "@/components/dailypeers/site";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/pricing")({
  head: () =>
    pageMeta(
      "Simple subscription plans",
      "DailyPeers Basis is €19 / $19 monthly and Plus is €29 / $29 monthly. Try 14 days free and get two months free with annual billing.",
    ),
  component: PricingPage,
});
function PricingPage() {
  return (
    <Site>
      <Intro
        eyebrow="A small investment in belonging"
        title="Simple plans. Meaningful connection."
        description="For you, or someone you love. Start with a 14-day free trial and find the daily rhythm that feels right."
      />
      <section className="section">
        <div className="container">
          <Pricing />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Heading eyebrow="Side by side" title="Compare the plans." />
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
