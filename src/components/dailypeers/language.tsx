import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
export type Language = "en" | "nb";
const LanguageContext = createContext({ language: "en" as Language, setLanguage: (_value: Language) => {}, t: (en: string, _nb: string) => en });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  useEffect(() => {
    let stored: string | null = null;
    try { stored = localStorage.getItem("dp-language"); } catch { /* browser storage is optional */ }
    const browser = navigator.language.toLowerCase();
    setLanguage(stored === "nb" || stored === "en" ? stored : /^(nb|no|nn)/.test(browser) ? "nb" : "en");
  }, []);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  function choose(value: Language) {
    setLanguage(value);
    try { localStorage.setItem("dp-language", value); } catch { /* keep the in-memory choice */ }
  }
  return <LanguageContext.Provider value={{ language, setLanguage: choose, t: (en, nb) => language === "nb" ? nb : en }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);
