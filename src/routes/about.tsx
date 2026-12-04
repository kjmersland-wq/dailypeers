import { createFileRoute } from "@tanstack/react-router";
import { Site, Intro, CTA, Heading, images } from "@/components/dailypeers/site";
import { Heart, Phone, Leaf } from "lucide-react";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta(
      "Our story and mission",
      "DailyPeers creates simple digital tools for older adults to plan their days, keep memories and make room for connection. Meet the purpose behind the product.",
    ),
  component: About,
});
function About() {
  return (
    <Site>
      <Intro
        eyebrow="Why DailyPeers exists"
        title="Everyone deserves a little space to flourish."
        description="We believe a little human connection, every day, can make the world feel a little warmer."
      />
      <section className="section">
        <div className="container editorial-grid">
          <div className="editorial-copy">
            <div className="eyebrow">People first. Always.</div>
            <h2 className="editorial-title">
              Simple tools.
              <br />
              A more personal everyday life.
            </h2>
            <p>
              As life changes, our everyday circles can get smaller. Friends move away. Family lives
              further afield. Even a full day can feel quiet without someone to share it with.
            </p>
            <p>
              DailyPeers began with an idea for conversations between local peers. Today, we are building a digital everyday companion: a little planning, a personal journal and gentle activity ideas. The tools work now; automatic peer calls remain a separate future concept, not part of the proposed digital subscriptions.
            </p>
            <p>
              No pressure to fill every hour. No race to complete a list. Just a small space to choose what matters to you, keep a thought and enjoy your own rhythm.
            </p>
          </div>
          <img
            src={images.walk}
            className="editorial-image"
            alt="A friendship growing through a shared walk"
          />
        </div>
      </section>
      <section className="section section-sage">
        <div className="container">
          <Heading eyebrow="What we stand for" title="A more connected everyday life." />
          <div className="steps-grid">
            {[
              {
                icon: Heart,
                title: "Human connection",
                text: "Digital tools that make room for real life and connection, without pretending to replace friendship.",
              },
              {
                icon: Phone,
                title: "Radical simplicity",
                text: "Readable controls, familiar choices and no account required for the daily tools.",
              },
              {
                icon: Leaf,
                title: "Everyday wellbeing",
                text: "Everyday inspiration, not healthcare, monitoring or promises about health outcomes.",
              },
            ].map((v) => (
              <div className="step" key={v.title}>
                <div className="step-icon">
                  <v.icon />
                </div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </Site>
  );
}
