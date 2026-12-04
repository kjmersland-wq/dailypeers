import { createFileRoute } from "@tanstack/react-router";
import { RootRedirect } from "@/components/dailypeers/root-redirect";
import { localeHead } from "@/lib/i18n/locales";
export const Route = createFileRoute("/legal")({
  head: () => localeHead("en","legal","DailyPeers — Legal","DailyPeers: scheduled companionship phone conversations for older adults. No app needed."),
  component: () => <RootRedirect page="legal" />,
});
