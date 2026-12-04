import { createFileRoute } from "@tanstack/react-router";
import { Companion } from "@/components/dailypeers/companion";
import { localeHead, isLocale } from "@/lib/i18n/locales";
export const Route = createFileRoute("/$locale/my-day")({
  head: ({ params }) => { const locale = isLocale(params.locale) ? params.locale : "en"; const title = {en:"My daily tools",no:"Mine daglige verktøy",pl:"Moje narzędzia na co dzień"}[locale]; return localeHead(locale,"my-day",title,{en:"Your private browser-local planner, journal and routines.",no:"Din private dagsplan, dagbok og rutiner lagret i nettleseren.",pl:"Twój prywatny plan dnia, dziennik i zwyczaje zapisane w przeglądarce."}[locale]); },
  component: Companion,
});
