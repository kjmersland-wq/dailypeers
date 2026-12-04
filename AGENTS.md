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
- Price IDs are `<plan>_<monthly|yearly>_<eur|usd>` built by priceIdFor in src/lib/dailypeers.ts; first-time subscribers get the trialDays free trial; one active subscription per account.
- Contact form submits through sendContactMessage (src/lib/contact.functions.ts): server inserts into public.contact_submissions, then emails the owner via the fixed-recipient contact-notification template with reply-to set to the visitor; keeps leads stored even if email fails.
- Legal pages (privacy, terms, refund, legal, contact) share LegalPage in src/components/dailypeers/legal.tsx and name Polar (Polar Software, Inc.) as merchant of record; required for payment-provider approval.
- Payments: Polar (polar.sh) Checkout Links as Merchant of Record; URLs come from VITE_POLAR_CHECKOUT_<PLAN>_<PERIOD>[_USD] and VITE_POLAR_CUSTOMER_PORTAL_URL via src/lib/polar.ts, so the owner can paste links without code changes. No webhook yet, so the dashboard does not show live subscription status.
- App emails use the server-only managed send helper and React Email registry; keep /lovable/* self-authenticating and bypass app guards, with no email queues or email database tables, because delivery and suppression are managed by Lovable.
