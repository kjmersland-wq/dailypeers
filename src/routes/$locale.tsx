import { createFileRoute, Outlet, notFound } from "@tanstack/react-router";
import { isLocale } from "@/lib/i18n/locales";
export const Route = createFileRoute("/$locale")({
  beforeLoad: ({ params }) => { if (!isLocale(params.locale)) throw notFound(); },
  component: () => <Outlet />,
});
