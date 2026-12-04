import { describe, expect, it } from "vitest";
import { canProceed, mayRequestFirstPaymentRefund, refundEndsAccess, paddleCheckoutReady, paddlePortalUrl } from "@/lib/paddle";
import { legalConfig, supportPhoneHref } from "@/lib/operator";
describe("purchase safeguards", () => {
  it("blocks signup before policy acceptance", () => expect(canProceed(false)).toBe(false));
  it("allows accepted signup while not busy", () => expect(canProceed(true)).toBe(true));
  it("blocks repeated submission while busy", () => expect(canProceed(true, true)).toBe(false));
  it("does not activate checkout before approval", () => expect(paddleCheckoutReady).toBe(false));
  it("does not send customers to an unconfigured portal", () => expect(paddlePortalUrl).toBeNull());
});
describe("first-payment refund", () => {
  const paid = Date.parse("2026-12-04T12:00:00Z");
  it("accepts a request within 14 days of the first payment", () => expect(mayRequestFirstPaymentRefund(paid, paid + 14 * 86400000)).toBe(true));
  it("does not promise automatic discretionary refunds after day 14", () => expect(mayRequestFirstPaymentRefund(paid, paid + 14 * 86400000 + 1)).toBe(false));
  it("ends access when a refund is issued", () => expect(refundEndsAccess(true)).toBe(true));
});
describe("official identity placeholders", () => {
  it("keeps the legal entity unverified", () => expect(legalConfig.LEGAL_ENTITY_LINE).toBe("[LEGAL ENTITY NAME — registered company name if applicable, otherwise sole trader: Kjell Mersland]"));
  it("keeps legal form unverified", () => expect(legalConfig.LEGAL_FORM).toBe("[sole trader / limited company / other — insert official form]"));
  it("does not create a telephone link for a missing phone number", () => expect(supportPhoneHref(legalConfig.SUPPORT_PHONE)).toBeUndefined());
  it("can link a supplied telephone number", () => expect(supportPhoneHref("+47 123 45 678")).toBe("tel:+4712345678"));
});
