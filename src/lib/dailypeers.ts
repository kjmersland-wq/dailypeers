export const plans = [
  {
    name: "Basis",
    monthly: 19,
    description: "A familiar voice, every day.",
    features: [
      "1–3 fixed local peers",
      "Automatic daily phone calls",
      "Your preferred call time",
      "Peer profiles and pictures",
      "Family payment option",
    ],
  },
  {
    name: "Plus",
    monthly: 29,
    description: "More ways to feel connected.",
    features: [
      "Everything in Basis",
      "Gentle wellbeing check-ins",
      "Shared activity suggestions",
      "Local events and outings",
      "Walking guides",
      "Add family members",
    ],
  },
];
export const trialDays = 14;
export const annualPrice = (monthly: number) => monthly * 10;
export const pageMeta = (title: string, description: string) => ({
  meta: [
    { title: `${title} | DailyPeers` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | DailyPeers` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
