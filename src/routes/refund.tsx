import { createFileRoute } from "@tanstack/react-router";
import { RootRedirect } from "@/components/dailypeers/root-redirect";
import { localeHead } from "@/lib/i18n/locales";
export const Route = createFileRoute("/refund")({
  head: () => localeHead("en","refund","DailyPeers — Refund","DailyPeers: scheduled companionship phone conversations for older adults. No app needed."),
  component: () => <RootRedirect page="refund" />,
});
