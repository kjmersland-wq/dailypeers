import { describe, expect, it } from "vitest";
import { detectLocale, equivalentPage, localePath, localeHead, publicPages } from "@/lib/i18n/locales";
import { messages } from "@/lib/i18n/messages";
import { priceFor, billingCurrencies } from "@/lib/dailypeers";
import { legalConfig } from "@/lib/operator";
import { template } from "@/lib/email-templates/contact-notification";
describe("locale rules", () => {
  it("detects Norwegian Bokmål", () => expect(detectLocale(null,"nb-NO")).toBe("no"));
  it("detects Polish", () => expect(detectLocale(null,"pl-PL")).toBe("pl"));
  it("defaults unsupported languages to English", () => expect(detectLocale(null,"de-DE")).toBe("en"));
  it("prefers a saved language over browser language", () => expect(detectLocale("pl","nb-NO")).toBe("pl"));
  it("retains the earlier saved Bokmål choice", () => expect(detectLocale("nb","en-US")).toBe("no"));
  it("keeps equivalent pricing page when switching", () => expect(localePath("no",equivalentPage("/en/pricing"))).toBe("/no/pricing"));
  it("creates the Polish support path", () => expect(localePath("pl","support")).toBe("/pl/support"));
  it("includes all requested public pages", () => expect(publicPages).toEqual(expect.arrayContaining(["","pricing","how-it-works","features","for-families","about","signup","login","contact","support","terms","privacy","refund","legal"])));
  it("all message dictionaries contain every supported locale", () => { for(const entry of Object.values(messages)) { expect(entry.en.length).toBeGreaterThan(0); expect(entry.no.length).toBeGreaterThan(0); expect(entry.pl.length).toBeGreaterThan(0); } });
});
describe("global pricing", () => {
  it("keeps only owner-supplied currencies", () => expect(billingCurrencies.map(c=>c.code)).toEqual(["EUR","USD"]));
  it("prices yearly Plus in USD at 290", () => expect(priceFor("Plus",true,"USD")).toEqual({currency:"USD",symbol:"$",amount:290}));
  it("prices monthly Basis in EUR at 19", () => expect(priceFor("Basis",false,"EUR")).toEqual({currency:"EUR",symbol:"€",amount:19}));
});
describe("confirmed support destination", () => {
  it("uses the confirmed support email", () => expect(legalConfig.SUPPORT_EMAIL).toBe("support@dailypeers.com"));
  it("sends notifications to the confirmed support email", () => expect(template.to).toBe("support@dailypeers.com"));
});
