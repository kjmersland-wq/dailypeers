import { describe, expect, it } from "vitest";
import { plans, trialDays, annualPrice, refundWindowDays } from "../lib/dailypeers";
describe("DailyPeers subscriptions", () => {
  it("offers Basis for 19 per month", () =>
    expect(plans.find((p) => p.name === "Basis")?.monthly).toBe(19));
  it("offers Plus for 29 per month", () =>
    expect(plans.find((p) => p.name === "Plus")?.monthly).toBe(29));
  it("offers a 14-day free trial", () => expect(trialDays).toBe(14));
  it("allows a refund request within 14 days of payment", () => expect(refundWindowDays).toBe(14));
  it("provides an annual discount", () => {
    expect(annualPrice(19)).toBe(190);
    expect(annualPrice(29)).toBe(290);
  });
});
import { priceIdFor, allPriceIds, describePriceId, subscriptionIsActive } from "../lib/dailypeers";
describe("DailyPeers checkout prices", () => {
  it("maps plan, period and currency to a checkout price", () => {
    expect(priceIdFor("Basis", false, "EUR")).toBe("basis_monthly_eur");
    expect(priceIdFor("Plus", true, "USD")).toBe("plus_yearly_usd");
  });
  it("sells eight prices", () => expect(allPriceIds).toHaveLength(8));
  it("labels yearly Plus in euros at 290", () =>
    expect(describePriceId("plus_yearly_eur")?.label).toBe("Plus · €290 / year"));
});
describe("subscription access", () => {
  const now = Date.parse("2026-12-03T00:00:00Z");
  it("keeps access during a trial", () =>
    expect(subscriptionIsActive({ status: "trialing", current_period_end: "2026-12-17T00:00:00Z" }, now)).toBe(true));
  it("keeps a cancelled plan until the paid period ends", () =>
    expect(subscriptionIsActive({ status: "canceled", current_period_end: "2026-12-20T00:00:00Z" }, now)).toBe(true));
  it("ends access once a cancelled period is over", () =>
    expect(subscriptionIsActive({ status: "canceled", current_period_end: "2026-12-01T00:00:00Z" }, now)).toBe(false));
});
