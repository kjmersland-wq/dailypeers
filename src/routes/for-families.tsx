import { createFileRoute, Link } from "@tanstack/react-router";
import { Site, Intro, FamilyBlock, Heading, CTA, Checks } from "@/components/dailypeers/site";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/for-families")({
  head: () => pageMeta("For families and loved ones", "Explore DailyPeers together: simple daily planning and personal memories, with privacy first. Family sharing is a future feature, not active today."),
  component: Page,
});
function Page() {
  return <Site>
    <Intro eyebrow="For the people you love" title="A helping hand. Not a takeover." description="Explore a little plan or a favourite memory together. Your loved one's choices, comfort and privacy always come first." />
    <section className="section"><div className="container"><FamilyBlock /></div></section>
    <section className="section section-soft"><div className="container max-w-3xl">
      <Heading eyebrow="Their day. Their decisions." title="What you can do together now." />
      <Checks items={["Choose a few comfortable activities on their device", "Help save a memory in their own words", "Export a backup with their permission", "Respect private notes: nothing is shared automatically"]} />
      <p className="text-muted-foreground mt-6">Current notes are saved only in the browser being used. Creating or signing into an account does not sync or share them. Family sharing, multi-device sync and shared planning are future Plus features; they are not available today.</p>
      <Button asChild className="mt-6"><Link to="/">Open the daily tools <ArrowRight /></Link></Button>
    </div></section>
    <CTA />
  </Site>;
}
