import { createFileRoute } from "@tanstack/react-router";
import { Site, Intro, CTA, Heading, images } from "@/components/dailypeers/site";
import { Heart, Phone, Leaf } from "lucide-react";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta(
      "Our story and mission",
      "DailyPeers exists to reduce loneliness and support everyday wellbeing through real human conversation. Technology is only the glue.",
    ),
  component: About,
});
function About() {
  return (
    <Site>
      <Intro
        eyebrow="Why DailyPeers exists"
        title="Everyone deserves a familiar voice."
        description="We believe a little human connection, every day, can make the world feel a little warmer."
      />
      <section className="section">
        <div className="container editorial-grid">
          <div className="editorial-copy">
            <div className="eyebrow">People first. Always.</div>
            <h2 className="editorial-title">
              Technology is the glue.
              <br />
              The conversation is the gift.
            </h2>
            <p>
              As life changes, our everyday circles can get smaller. Friends move away. Family lives
              further afield. Even a full day can feel quiet without someone to share it with.
            </p>
            <p>
              DailyPeers is built on a simple idea: make it easier for older adults nearby to find
              each other, and give them a small, familiar moment of connection each day.
            </p>
            <p>
              Not another app. Not endless scrolling. Just a phone ringing, a familiar voice, and a
              genuine “How are you?”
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
                text: "Real conversations with real people. Friendship, not a substitute for it.",
              },
              {
                icon: Phone,
                title: "Radical simplicity",
                text: "The best technology gets out of the way. Older adults only need to answer.",
              },
              {
                icon: Leaf,
                title: "Everyday wellbeing",
                text: "Small moments of belonging that encourage a more active, engaged life.",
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
