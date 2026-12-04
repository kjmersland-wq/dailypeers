import type { Currency } from "./dailypeers";

/**
 * Polar Checkout Links. Paste your Polar URLs into these environment variables
 * (Polar dashboard → Products → Checkout Links). Optional *_USD variants
 * override the default link when USD is selected.
 */
const env = import.meta.env as Record<string, string | undefined>;
const links: Record<string, string | undefined> = {
  BASIS_MONTHLY: env["VITE_POLAR_CHECKOUT_BASIS_MONTHLY"],
  BASIS_YEARLY: env["VITE_POLAR_CHECKOUT_BASIS_YEARLY"],
  PLUS_MONTHLY: env["VITE_POLAR_CHECKOUT_PLUS_MONTHLY"],
  PLUS_YEARLY: env["VITE_POLAR_CHECKOUT_PLUS_YEARLY"],
  BASIS_MONTHLY_USD: env["VITE_POLAR_CHECKOUT_BASIS_MONTHLY_USD"],
  BASIS_YEARLY_USD: env["VITE_POLAR_CHECKOUT_BASIS_YEARLY_USD"],
  PLUS_MONTHLY_USD: env["VITE_POLAR_CHECKOUT_PLUS_MONTHLY_USD"],
  PLUS_YEARLY_USD: env["VITE_POLAR_CHECKOUT_PLUS_YEARLY_USD"],
};

export function polarCheckoutUrl(plan: string, annual: boolean, currency: Currency): string | null {
  const key = `${plan.toUpperCase()}_${annual ? "YEARLY" : "MONTHLY"}`;
  return (currency === "USD" && links[`${key}_USD`]) || links[key] || null;
}

/** Polar customer portal, where subscribers change plan, card or cancel. */
export const polarPortalUrl: string | null = env["VITE_POLAR_CUSTOMER_PORTAL_URL"] || null;
