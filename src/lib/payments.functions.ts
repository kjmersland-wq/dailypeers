import { createServerFn } from "@tanstack/react-start";
import type Stripe from "stripe";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { createStripeClient, getStripeErrorMessage } from "./stripe.server";
import { allPriceIds, trialDays } from "./dailypeers";

const envSchema = z.enum(["sandbox", "live"]);

async function resolveOrCreateCustomer(
  stripe: Stripe,
  options: { email?: string | undefined; userId: string },
): Promise<string> {
  if (!/^[a-zA-Z0-9_-]+$/.test(options.userId)) throw new Error("Invalid userId");
  const found = await stripe.customers.search({
    query: `metadata['userId']:'${options.userId}'`,
    limit: 1,
  });
  if (found.data.length) return found.data[0]!.id;
  if (options.email) {
    const existing = await stripe.customers.list({ email: options.email, limit: 1 });
    const customer = existing.data[0];
    if (customer) {
      if (customer.metadata?.["userId"] !== options.userId) {
        await stripe.customers.update(customer.id, {
          metadata: { ...customer.metadata, userId: options.userId },
        });
      }
      return customer.id;
    }
  }
  const created = await stripe.customers.create({
    ...(options.email && { email: options.email }),
    metadata: { userId: options.userId },
  });
  return created.id;
}

export const createCheckoutSession = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z
      .object({
        priceId: z.enum(allPriceIds as [string, ...string[]]),
        returnUrl: z.string().url(),
        environment: envSchema,
      })
      .parse(d),
  )
  .handler(async ({ data, context }): Promise<{ clientSecret: string } | { error: string }> => {
    try {
      const { userId, supabase } = context;
      const { data: userData } = await supabase.auth.getUser();
      const email = userData.user?.email ?? undefined;

      // One subscription per account: send existing subscribers to manage billing instead.
      const { data: existing } = await supabase
        .from("subscriptions")
        .select("status, current_period_end")
        .eq("user_id", userId)
        .eq("environment", data.environment);
      const now = Date.now();
      const rows = existing ?? [];
      const hasActive = rows.some(
        (s) =>
          ["active", "trialing", "past_due"].includes(s.status) &&
          (!s.current_period_end || new Date(s.current_period_end).getTime() > now),
      );
      if (hasActive) return { error: "You already have a subscription. Manage it from your dashboard." };

      const stripe = createStripeClient(data.environment);
      const prices = await stripe.prices.list({ lookup_keys: [data.priceId] });
      const stripePrice = prices.data[0];
      if (!stripePrice) throw new Error("Price not found");

      const customerId = await resolveOrCreateCustomer(stripe, { email, userId });
      // The free trial is for first-time subscribers only.
      const firstTime = rows.length === 0;

      const session = await stripe.checkout.sessions.create({
        line_items: [{ price: stripePrice.id, quantity: 1 }],
        mode: "subscription",
        ui_mode: "embedded_page",
        return_url: data.returnUrl,
        customer: customerId,
        automatic_tax: { enabled: true },
        customer_update: { address: "auto" },
        metadata: { userId, managed_payments: "false" },
        subscription_data: {
          metadata: { userId },
          ...(firstTime && { trial_period_days: trialDays }),
        },
      });
      return { clientSecret: session.client_secret ?? "" };
    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });

let portalConfigId: Partial<Record<"sandbox" | "live", string>> = {};

async function getPortalConfiguration(stripe: Stripe, env: "sandbox" | "live") {
  const cached = portalConfigId[env];
  if (cached) return cached;
  const prices = await stripe.prices.list({ lookup_keys: allPriceIds, limit: 20 });
  const byProduct = new Map<string, string[]>();
  for (const p of prices.data) {
    const product = typeof p.product === "string" ? p.product : p.product.id;
    byProduct.set(product, [...(byProduct.get(product) ?? []), p.id]);
  }
  const config = await stripe.billingPortal.configurations.create({
    business_profile: { headline: "Manage your DailyPeers subscription" },
    features: {
      invoice_history: { enabled: true },
      payment_method_update: { enabled: true },
      customer_update: { enabled: true, allowed_updates: ["email", "address"] },
      // Cancelling keeps calls until the end of the paid period.
      subscription_cancel: { enabled: true, mode: "at_period_end" },
      // Switching Basis <-> Plus happens now, charging or crediting the difference.
      subscription_update: {
        enabled: true,
        default_allowed_updates: ["price"],
        proration_behavior: "create_prorations",
        products: [...byProduct].map(([product, ids]) => ({ product, prices: ids })),
      },
    },
  });
  portalConfigId = { ...portalConfigId, [env]: config.id };
  return config.id;
}

export const createPortalSession = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z.object({ returnUrl: z.string().url(), environment: envSchema }).parse(d),
  )
  .handler(async ({ data, context }): Promise<{ url: string } | { error: string }> => {
    const { supabase, userId } = context;
    const { data: sub } = await supabase
      .from("subscriptions")
      .select("stripe_customer_id")
      .eq("user_id", userId)
      .eq("environment", data.environment)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    if (!sub?.stripe_customer_id) return { error: "No subscription found yet." };
    try {
      const stripe = createStripeClient(data.environment);
      const configuration = await getPortalConfiguration(stripe, data.environment);
      const portal = await stripe.billingPortal.sessions.create({
        customer: sub.stripe_customer_id,
        return_url: data.returnUrl,
        configuration,
      });
      return { url: portal.url };
    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });
