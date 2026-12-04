import { createFileRoute } from "@tanstack/react-router";
import { RootRedirect } from "@/components/dailypeers/root-redirect";
import { localeHead } from "@/lib/i18n/locales";
export const Route = createFileRoute("/my-day")({ head: () => localeHead("en","my-day","My daily tools","DailyPeers private browser-local planner, journal and routines."), component: () => <RootRedirect page="my-day" /> });
