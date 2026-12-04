export const plans = [
  {
    name: "Basis",
    monthly: 19,
    description: "A familiar voice, every day.",
    features: ["Automatic daily group call", "1–3 familiar local peers", "Your chosen call time", "No app needed", "Family setup and dashboard"],
  },
  {
    name: "Plus",
    monthly: 29,
    description: "More ways to stay connected.",
    features: ["Everything in Basis", "Optional wellbeing check-ins with consent", "Gentle conversation prompts", "Consent-based family updates"],
  },
];
export const trialDays = 14;
export const refundWindowDays = 14;
export const annualPrice = (monthly: number) => monthly * 10;
export const pageMeta = (title: string, description: string, imageUrl?: string) => ({
  meta: [
    { title: `${title} | DailyPeers` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | DailyPeers` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    ...(imageUrl?.startsWith("https://")
      ? [
          { property: "og:image", content: imageUrl },
          { name: "twitter:image", content: imageUrl },
        ]
      : []),
  ],
});
export type Currency = "EUR" | "USD";
export const priceIdFor = (plan: string, annual: boolean, currency: Currency) =>
  `${plan.toLowerCase()}_${annual ? "yearly" : "monthly"}_${currency.toLowerCase()}`;
export const allPriceIds = plans.flatMap((p) =>
  [false, true].flatMap((annual) =>
    (["EUR", "USD"] as Currency[]).map((c) => priceIdFor(p.name, annual, c)),
  ),
);
export const describePriceId = (priceId: string) => {
  const [plan, period, currency] = priceId.split("_");
  const found = plans.find((p) => p.name.toLowerCase() === plan);
  if (!found || !period || !currency) return null;
  const annual = period === "yearly";
  const symbol = currency === "eur" ? "€" : "$";
  const amount = annual ? annualPrice(found.monthly) : found.monthly;
  return { plan: found.name, label: `${found.name} · ${symbol}${amount} / ${annual ? "year" : "month"}` };
};
type SubLike = { status: string; current_period_end: string | null };
/** Active, trialing and past-due keep access; a cancelled plan keeps access until its paid period ends. */
export const subscriptionIsActive = (s: SubLike | null | undefined, now = Date.now()) => {
  if (!s) return false;
  const end = s.current_period_end ? new Date(s.current_period_end).getTime() : null;
  if (["active", "trialing", "past_due"].includes(s.status)) return end === null || end > now;
  if (s.status === "canceled") return end !== null && end > now;
  return false;
};

/** Only owner-supplied currencies and prices; no inferred exchange rates. */
export const billingCurrencies = [{ code: "EUR", symbol: "€" }, { code: "USD", symbol: "$" }] as const;
export const priceFor = (plan: string, annual: boolean, currency: Currency) => {
  const found = plans.find(p => p.name === plan);
  const unit = billingCurrencies.find(c => c.code === currency);
  return found && unit ? { currency: unit.code, symbol: unit.symbol, amount: annual ? annualPrice(found.monthly) : found.monthly } : null;
};
