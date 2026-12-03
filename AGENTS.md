<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Application structure

- Keep public content in individual TanStack routes and share the DailyPeers shell and content blocks through src/components/dailypeers; this gives each page independent metadata and a consistent accessible experience.
- Keep subscription rules in src/lib/dailypeers.ts with concrete tests; this prevents pricing drift across previews and pricing pages.
- Accounts are real (email + Google via Cloud auth); /dashboard and /checkout live under src/routes/_authenticated (client-side gate redirecting to /login?redirect=). Peers, call times and activities on the dashboard are still samples; only the subscription panel is real.
- Payments use Lovable built-in Stripe (seamless) with automatic_tax, not managed payments, because a human-delivered phone service may not qualify; webhook at src/routes/api/public/payments/webhook.ts writes public.subscriptions (service role only).
- Price IDs are `<plan>_<monthly|yearly>_<eur|usd>` built by priceIdFor in src/lib/dailypeers.ts; first-time subscribers get the trialDays free trial; one active subscription per account.
- Cancel and plan changes go through the Stripe customer portal configured in payments.functions.ts: cancel at period end, plan switch immediate with proration.
- Contact form inserts into public.contact_submissions from the browser via an anon insert-only RLS policy (no read access); validation is zod client-side plus table CHECK constraints.
- Legal pages (privacy, terms, refund, legal, contact) share LegalPage in src/components/dailypeers/legal.tsx and name Creem (Armitage Labs OÜ) as merchant of record; required for Creem approval.
