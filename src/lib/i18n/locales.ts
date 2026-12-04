export const locales = [
  { code: "en", lang: "en", name: "English" },
  { code: "no", lang: "nb", name: "Norsk" },
  { code: "pl", lang: "pl", name: "Polski" },
] as const;
export type Locale = (typeof locales)[number]["code"];
export type Language = (typeof locales)[number]["lang"];
export const publicPages = ["", "pricing", "how-it-works", "features", "for-families", "about", "signup", "login", "contact", "support", "terms", "privacy", "refund", "legal", "refund-policy", "my-day"] as const;
export type PublicPage = (typeof publicPages)[number];
export const isLocale = (value: string | null | undefined): value is Locale => locales.some(l => l.code === value);
export const localeForPath = (path: string): Locale => { const code = path.split("/")[1]; return isLocale(code) ? code : "en"; };
export function detectLocale(stored: string | null, browser: string): Locale {
  if (isLocale(stored)) return stored;
  if (stored === "nb") return "no"; // retain previously saved Bokmål preference
  const language = browser.toLowerCase().split(/[-_]/)[0];
  return language === "pl" ? "pl" : ["nb", "nn", "no"].includes(language ?? "") ? "no" : "en";
}
export function equivalentPage(path: string): PublicPage {
  const segments = path.split("/").filter(Boolean);
  const slug = isLocale(segments[0]) ? segments[1] ?? "" : segments[0] ?? "";
  return publicPages.find(page => page === slug) ?? "";
}
export const localePath = (locale: Locale, page: PublicPage = "") => `/${locale}${page ? `/${page}` : ""}`;
export function localeHead(locale: Locale, page: PublicPage, title: string, description: string) {
  const url = `https://www.dailypeers.com${localePath(locale, page)}`;
  return {
    meta: [{ title: `${title} | DailyPeers` }, { name: "description", content: description }, { property: "og:title", content: `${title} | DailyPeers` }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { property: "og:url", content: url }, { name: "twitter:card", content: "summary_large_image" }],
    links: [{ rel: "canonical", href: url }, ...locales.map(l => ({ rel: "alternate", hrefLang: l.lang, href: `https://www.dailypeers.com${localePath(l.code, page)}` })), { rel: "alternate", hrefLang: "x-default", href: `https://www.dailypeers.com${localePath("en", page)}` }],
  };
}
