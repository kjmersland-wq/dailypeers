import { createFileRoute } from "@tanstack/react-router";
import { Account } from "@/components/dailypeers/account";
import { localeHead, isLocale } from "@/lib/i18n/locales";
import { message } from "@/lib/i18n/messages";
export const Route = createFileRoute("/$locale/login")({
  validateSearch: (s: Record<string, unknown>): { redirect?: string | undefined; recover?: boolean } => ({
    redirect: typeof s["redirect"] === "string" ? s["redirect"] : undefined,
    recover: s["recover"] === "true" || s["recover"] === true,
  }),
  head: ({ params }) => { const locale = isLocale(params.locale) ? params.locale : "en"; return localeHead(locale,"login",message("login",locale),message("accountDescription",locale)); },
  component: Page,
});
function Page() {
  const { redirect, recover } = Route.useSearch();
  return <Account redirect={redirect} recovery={recover ?? false} />;
}
