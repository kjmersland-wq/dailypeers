import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { locales, localeForPath, equivalentPage, type Language, type Locale } from "@/lib/i18n/locales";
import { routeTargets } from "@/lib/i18n/routes";
import { message } from "@/lib/i18n/messages";
import { toolMessages } from "@/lib/i18n/tools";
import { polish } from "@/lib/i18n/pl";
export type { Language } from "@/lib/i18n/locales";
const LanguageContext = createContext({ locale: "en" as Locale, language: "en" as Language, setLanguage: (_value: Language) => {}, t: (en: string, _nb: string) => en, m: (key: string) => message(key, "en") });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const location = useRouterState({ select: s => s.location });
  const navigate = useNavigate();
  const locale = localeForPath(location.pathname);
  const language = locales.find(l => l.code === locale)?.lang ?? "en";
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  function choose(value: Language) {
    const next = locales.find(l => l.lang === value)?.code ?? "en";
    try { localStorage.setItem("dp-language", next); } catch { /* optional storage */ }
    const page = equivalentPage(location.pathname);
    void navigate({ to: routeTargets[page], params: { locale: next }, search: location.search });
  }
  return <LanguageContext.Provider value={{ locale, language, setLanguage: choose, t: (en, nb) => locale === "no" ? toolMessages[en]?.no ?? nb : locale === "pl" ? toolMessages[en]?.pl ?? polish[en] ?? message(en, "pl") : en, m: key => message(key, locale) }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);
