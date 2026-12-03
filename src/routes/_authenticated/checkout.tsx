import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback } from "react";
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from "@stripe/react-stripe-js";
import { Site } from "@/components/dailypeers/site";
import { allPriceIds, describePriceId, pageMeta } from "@/lib/dailypeers";
import { getStripe, getStripeEnvironment } from "@/lib/stripe";
import { createCheckoutSession } from "@/lib/payments.functions";
export const Route = createFileRoute("/_authenticated/checkout")({
  validateSearch: (s: Record<string, unknown>): { price?: string | undefined } => ({
    price: typeof s["price"] === "string" ? s["price"] : undefined,
  }),
  head: () => pageMeta("Start your free trial", "Start your DailyPeers subscription with 14 days free."),
  component: Checkout,
});
function Checkout() {
  const { price } = Route.useSearch();
  const valid = price && allPriceIds.includes(price) ? price : null;
  const fetchClientSecret = useCallback(async () => {
    const r = await createCheckoutSession({
      data: {
        priceId: valid!,
        returnUrl: `${window.location.origin}/dashboard?checkout=success`,
        environment: getStripeEnvironment(),
      },
    });
    if ("error" in r) throw new Error(r.error);
    return r.clientSecret;
  }, [valid]);
  return (
    <Site>
      <div className="container section">
        <div className="eyebrow">14 days free</div>
        <h1>{valid ? describePriceId(valid)?.label : "Choose a plan"}</h1>
        <p className="text-muted-foreground mt-3 mb-8">
          You won’t be charged today. Cancel anytime before the trial ends and you pay nothing.
        </p>
        {valid ? (
          <EmbeddedCheckoutProvider stripe={getStripe()} options={{ fetchClientSecret }}>
            <EmbeddedCheckout />
          </EmbeddedCheckoutProvider>
        ) : (
          <Link to="/pricing">See the plans</Link>
        )}
      </div>
    </Site>
  );
}
