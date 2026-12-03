import { createFileRoute } from "@tanstack/react-router";
import { Account } from "@/components/dailypeers/account";
import { pageMeta } from "@/lib/dailypeers";
export const Route = createFileRoute("/login")({
  head: () =>
    pageMeta(
      "Log in",
      "Return to your DailyPeers family circle. Explore our account and family dashboard preview.",
    ),
  component: Login,
});
function Login() {
  return <Account />;
}
