import { createFileRoute, Link } from "@tanstack/react-router";
import { Site, Intro, FamilyBlock, Heading, CTA, Checks } from "@/components/dailypeers/site";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Users, ShieldCheck } from "lucide-react";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/for-families")({
  head: () =>
    pageMeta(
      "For families",
      "Help your parent find daily companionship with DailyPeers. Set up together, pay for their subscription and support their independence.",
    ),
  component: Families,
});
function Families() {
  return (
    <Site>
      <Intro
        eyebrow="For the people you love"
        title="A little peace of mind. A lot of heart."
        description="You want your parent to feel connected, even when you can’t be there. Help them find a familiar voice close to home."
      />
      <section className="section">
        <div className="container">
          <FamilyBlock />
        </div>
      </section>
      <section className="section section-sage">
        <div className="container">
          <Heading
            eyebrow="Support, without taking over"
            title="Their friendships. Your helping hand."
          />
          <div className="steps-grid">
            {[
              {
                icon: Heart,
                title: "Start together",
                text: "Talk with your parent about what they enjoy and when they’d like a call. Their comfort and consent come first.",
              },
              {
                icon: Users,
                title: "Take care of the details",
                text: "Help with setup and pay for Basis or Plus. There’s no app for your parent to learn.",
              },
              {
                icon: ShieldCheck,
                title: "Stay gently connected",
                text: "With Plus, add family members to the circle. Encourage independence, not constant monitoring.",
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
      <section className="section">
        <div className="container max-w-2xl">
          <h2 className="editorial-title">A simple place to help.</h2>
          <p className="text-muted-foreground mt-5">
            Your family dashboard brings the essentials together, while your parent enjoys the
            conversations.
          </p>
          <Checks
            items={[
              "See your parent’s familiar peer circle",
              "Help choose their preferred call time",
              "Explore shared activities and outings",
              "Manage family members and the subscription",
            ]}
          />
          <Button variant="outline" asChild>
            <Link to="/dashboard">
              Explore the family dashboard preview <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
      <CTA />
    </Site>
  );
}
