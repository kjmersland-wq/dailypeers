import { createFileRoute } from "@tanstack/react-router";
import { Site, Intro, FeatureGrid, CTA } from "@/components/dailypeers/site";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/features")({
  head: () => pageMeta("Digital tools for a brighter day", "Explore the working DailyPeers daily planner, journal, activity ideas, routines and local backups, plus clearly marked future family features."),
  component: Page,
});
function Page() {
  return <Site><Intro eyebrow="Built around real life" title="Little tools. A little more room for you." description="Simple digital tools you can use today, with readable controls and space to go at your own pace." /><section className="section"><div className="container"><FeatureGrid /></div></section><CTA /></Site>;
}
