import { createFileRoute } from "@tanstack/react-router";
import { Site, Intro, FeatureGrid, CTA, Checks, images } from "@/components/dailypeers/site";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/features")({
  head: () =>
    pageMeta(
      "Thoughtful features",
      "Familiar local peers, automatic calls, gentle wellbeing check-ins and shared activities. Explore the thoughtful features of DailyPeers.",
    ),
  component: Features,
});
function Features() {
  return (
    <Site>
      <Intro
        eyebrow="Built around real life"
        title="Little details. A big difference."
        description="Everything in DailyPeers is designed to make connection feel natural — and everyday life a little richer."
      />
      <section className="section">
        <div className="container">
          <FeatureGrid />
        </div>
      </section>
      <section className="section section-soft">
        <div className="container editorial-grid">
          <img
            src={images.walk}
            className="editorial-image"
            alt="Older friends chatting during a walk in the park"
          />
          <div className="editorial-copy">
            <div className="eyebrow">Together feels better</div>
            <h2 className="editorial-title">Friendship doesn’t have to stay on the phone.</h2>
            <p>
              A shared interest can be the start of a lovely afternoon. Plus helps your circle find
              simple ways to spend time together.
            </p>
            <Checks
              items={[
                "Gentle Tai Chi and outdoor walks",
                "Healthy eating and brain training together",
                "Local events with clear dates and addresses",
                "Easy walking routes with simple guides",
              ]}
            />
          </div>
        </div>
      </section>
      <CTA />
    </Site>
  );
}
