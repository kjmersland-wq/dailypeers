import { createFileRoute } from "@tanstack/react-router";
import { Site, Intro, Steps, Heading, CTA, FAQ } from "@/components/dailypeers/site";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/how-it-works")({
  head: () => pageMeta("How the digital companion works", "What works today in DailyPeers, how your notes are saved and which subscription and family features are still planned."),
  component: Page,
});
function Page() {
  return (
    <Site>
      <Intro eyebrow="Simple by design" title="Your day. Your own rhythm." description="A working digital companion for little plans, personal memories and everyday inspiration. Free to use during early access." />
      <section className="section"><div className="container"><Steps /></div></section>
      <section className="section section-soft"><div className="container">
        <Heading eyebrow="Clear from the start" title="What is available today?" />
        <div className="comparison"><table>
          <caption className="sr-only">Current service availability</caption>
          <thead><tr><th scope="col">Feature</th><th scope="col">Availability</th></tr></thead>
          <tbody>
            <tr><th scope="row">Daily plans and completed moments</th><td>Working · Saved in this browser</td></tr>
            <tr><th scope="row">Journal, routines and activity library</th><td>Working · Free early access</td></tr>
            <tr><th scope="row">Backup export, restore and deletion</th><td>Working · Your device, your control</td></tr>
            <tr><th scope="row">Email / Google accounts and contact form</th><td>Available · Account does not sync your notes</td></tr>
            <tr><th scope="row">Paid plans and free subscription trials</th><td>Not active · Subject to launch and provider approval</td></tr>
            <tr><th scope="row">Family sharing and multi-device sync</th><td>Planned · Not available</td></tr>
            <tr><th scope="row">Automatic peer matching and phone calls</th><td>Separate future concept · Not included in digital plans</td></tr>
          </tbody>
        </table></div>
        <p className="mt-6 text-muted-foreground">The digital product offered here is a planner, journal and activity toolkit. It does not sell calls, paid conversation partners, medical services or access to a paid community. No live payment provider is active.</p>
      </div></section>
      <section className="section"><div className="container"><Heading eyebrow="A few things you might wonder" title="Simple answers." /><FAQ /></div></section>
      <CTA />
    </Site>
  );
}
