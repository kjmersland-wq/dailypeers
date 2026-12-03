import { createFileRoute } from "@tanstack/react-router";
import { Account } from "@/components/dailypeers/account";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/signup")({
  head: () =>
    pageMeta(
      "Get started",
      "Find a little more daily connection for yourself or a loved one. Explore DailyPeers and its 14-day free trial plans.",
    ),
  component: Signup,
});
function Signup() {
  return <Account signup />;
}
