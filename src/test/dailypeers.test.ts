import { describe, expect, it } from "vitest";
import { plans, trialDays, annualPrice } from "../lib/dailypeers";
describe("DailyPeers subscriptions", () => {
  it("offers Basis for 19 per month", () =>
    expect(plans.find((p) => p.name === "Basis")?.monthly).toBe(19));
  it("offers Plus for 29 per month", () =>
    expect(plans.find((p) => p.name === "Plus")?.monthly).toBe(29));
  it("offers a 14-day free trial", () => expect(trialDays).toBe(14));
  it("provides an annual discount", () => {
    expect(annualPrice(19)).toBe(190);
    expect(annualPrice(29)).toBe(290);
  });
});
