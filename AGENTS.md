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
- Accounts are real (email + Google via Cloud auth); /dashboard lives under src/routes/_authenticated (client-side gate redirecting to /login?redirect=). Peers, call times and activities are samples and no subscription is activated; this prevents the preview from implying live service delivery.
- Price IDs are `<plan>_<monthly|yearly>_<eur|usd>` built by priceIdFor in src/lib/dailypeers.ts; first-time subscribers get the trialDays free trial; one active subscription per account.
- Contact form submits through sendContactMessage (src/lib/contact.functions.ts): server inserts into public.contact_submissions, then emails the owner via the fixed-recipient contact-notification template with reply-to set to the visitor; keeps leads stored even if email fails.
- Legal pages share LegalPage and both refund URLs render the same RefundContent; this prevents conflicting refund promises.
- Use neutral phone-companionship marketing and Paddle order terms, with honest checkout-connectivity disclosure at the account/purchase boundary; never imply approval or activate a trial through account creation, because copy cannot establish provider eligibility or delivery.
- App emails use the server-only managed send helper and React Email registry; keep /lovable/* self-authenticating and bypass app guards, with no email queues or email database tables, because delivery and suppression are managed by Lovable.

- Root and legacy public URLs redirect to locale-prefixed content; locale leaf files retain independent metadata. Locale my-day routes preserve browser-local Companion backups without account sync, because saved notes must survive navigation and language changes.
- Public Basis and Plus features describe the intended phone-based companionship product, with launch status explicitly unavailable until operational; wording must not disguise telephony as a different product to obtain approval.

- Derive language from the validated locale route; use shared translation dictionaries, typed routeTargets and localeHead for equivalent-page switching, canonical and hreflang. Keep legal identity shared and permit explicitly labelled legal summaries with English links, because translations must not fork the product or obscure authoritative text.
- Gate email and Google signup with unchecked policy acceptance; only a verified payment integration may enable checkout or the subscription portal, because account creation must never imply a paid trial.

- Contact and Support share one stored-submission action and a fixed recipient sourced from legalConfig; preserve visitor reply-to and stored messages on email failure, because delivery must never lose support requests.

- Render operator contact fields from the shared legal configuration only when nonempty, and filter missing address parts; this prevents incomplete legal rows and fabricated contact links.

- Share marketing image imports through src/lib/dailypeers-images.ts and alt text through locale messages; keep old asset pointers for published-version compatibility rather than deleting their media.
