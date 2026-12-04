# DailyPeers website review pass — not published

## Changed pages
- Homepage, How it works, Features, For families, About and Pricing.
- Signup and Login, plus the shared subscription section in the signed-in family dashboard.
- Terms, Privacy, Refund, the matching /refund-policy alias, Legal / Impressum and Contact.
- The existing browser-local planner remains available at /my-day; notes keep their existing storage format.

## Changed shared elements
Header, footer, English / Norsk language control, persistent contrast preference, skip link, feature icons, pricing / comparison / FAQ blocks, account form and policy acceptance, contact form labels and validation, bilingual legal content, operator identity configuration, Button and global accessibility styles.

## Image inventory
No new or replacement image files were added. Both photographs are existing project assets, recorded as original project imagery in the project roadmap. No external photographs were scraped or hotlinked.
- `phone.asset.json` / `dailypeers-phone.jpg` (363 KB): restored to the homepage hero; reused on How it works and Pricing. Shows an older adult enjoying a phone conversation at home. English and Norwegian descriptive alt text.
- `walk.asset.json` / `dailypeers-walk.jpg` (581 KB): homepage family section, Features, For families and About. Shows two older friends walking in a park. English and Norwegian descriptive alt text.
- Existing favicon / brand illustration: unchanged, decorative empty alt inside the named home link.
- Lucide feature icons: daily call, familiar peers, no app needed, family support, voluntary wellbeing check-ins and optional activities. MIT-licensed existing icon package; decorative icons accompany visible text.

## Confirmed operator identity — updated 4 December 2026
Kjell Mersland operates as a sole trader / individual until formal registration of jednoosobowa działalność gospodarcza in Poland; JDG is not yet registered. Location: Gabin, Poland. Support: support@dailypeers.com.
Unknown street, postal code, registration number, VAT number and support phone are omitted, not invented. No operator placeholders remain visible. A verified postal address may still be requested by Paddle or applicable law.

## Verified
33 relevant tests pass. Public pages render with unique metadata and one main content area. Existing photographs load. Pricing preserves Plus / yearly / USD into signup ($290 yearly). Email and Google signup are enabled; both signup buttons remain unavailable until policy acceptance. Show/hide password works. Real signed-in test account opens the dashboard and can log out. Email login displays a clear failure message for invalid credentials. Keyboard skip link focuses main content. English / Norsk and contrast preference persist. Field-specific contact validation works. No horizontal document scrolling at 320, 390 or 640 CSS pixels; 640-pixel reflow represents a 1280-pixel viewport at 200% zoom. Muted text contrast is 9.51:1 on background, 8.50:1 on secondary and 8.84:1 on muted surfaces.

## Not activated / not certified
No publish or deployment. No live Paddle keys, checkout, billing portal, subscription or trial activation. No operational peer matching or calling. Dashboard data remains explicitly illustrative. No guarantee of Paddle eligibility: the intended SaaS still places phone calls and must be reviewed as such. Unknown official business details are omitted; a verified postal address may still be required. The support email inbox and managed sending-domain verification remain external setup tasks. Complete email confirmation / recovery delivery and successful new email-account signup have not been verified end to end in this pass. No claim of a complete WCAG conformance audit or legal certification.


# Global readiness follow-up — 4 December 2026

## Locale routes
`/en`, `/no`, `/pl`, each with `/pricing`, `/how-it-works`, `/features`, `/for-families`, `/about`, `/signup`, `/login`, `/contact`, `/support`, `/terms`, `/privacy`, `/refund`, `/legal`, `/refund-policy` and `/my-day`.
Root and legacy unprefixed content URLs use client-side language detection after hydration: saved choice first, then browser language (Norwegian → no, Polish → pl, otherwise en). Explicit locale URLs determine rendered language regardless of saved preference. The language switcher retains the equivalent route and plan/currency search state. Locale definitions, message dictionaries and typed route targets are shared.

Every locale content page has canonical and og:url pointing to its own www.dailypeers.com URL. Alternate hreflang links use en, nb and pl, with x-default pointing to the equivalent English page. html lang is route-derived during rendering and stays correct on navigation. Full Norwegian legal pages are retained. Polish legal pages provide detailed plain-language summaries and clearly labelled links to the full English policies. The exact Paddle order sentence remains in all three Terms pages.

## Pricing and positioning
Prices remain EUR / USD only and are shared through one currency / price config: Basis 19 monthly / 190 yearly; Plus 29 monthly / 290 yearly. Billing currency is explicit and preserved into signup. Taxes are not guessed; copy explains Paddle calculates, collects and remits applicable sales tax / VAT for the customer’s country. Marketing no longer promotes walks, outings or events as paid features. Neutral complete product copy replaces repeated review banners. Signup explicitly states that account creation is not a purchase and checkout must be connected before subscription activation. This factual line is deliberately retained, not hidden to obtain approval.

## Support delivery check (lead-capture-forms workflow)
Contact and Support share the same stored-submission action and fixed notification recipient support@dailypeers.com. The sender domain is active. A real Polish support-form submission produced a stored row and visible success confirmation. A managed email send event to support@dailypeers.com was recorded, followed by a hard bounce: the receiving mailbox rejected delivery. The address is now globally bounce-suppressed until 3 January 2027 unless another bounce extends it; project code cannot bypass or lift this. The confirmed address is retained; no alternate mailbox is invented. Owner must make the mailbox accept incoming email; automatic email delivery remains blocked. Stored messages remain available in More → Database → contact_submissions. Only the verification row was deleted by its exact ID.

## Verification
47 relevant tests pass. Browser checks cover all required pages in all three locales, English default for unsupported browser languages, Norwegian/Polish detection, saved choice preference, equivalent-page switching, plan/currency preservation, policy consent, support form validation and actual storage/send attempt. All requested pages reflow at 320, 390 and 640 CSS pixels without document horizontal scrolling. Local daily tools are also prefixed and translated; stored notes survive language switching and reload. Header and mobile menu show native language names. Help stays visible while scrolling and opens the current locale’s support page. No page errors in browser checks; latest build is OK. Existing photography is unchanged; meaningful alt text is now localized in all three languages. No new images or external image sources.

## Paddle verification findings
Official requirements reviewed: https://www.paddle.com/help/start/account-verification/what-is-domain-verification
- Complete product description, deliverables, prices, operator legal name and easily accessible Terms / Privacy / Refund / Contact: present in preview across all locales.
- Exact Paddle Merchant of Record sentence: present in all localized Terms.
- Trial, cancellation, withdrawal and first-payment refunds: retained with mandatory local rights and Paddle support.
- HTTPS: existing primary domain responds over HTTPS. New locale changes are not on that published site until a future requested publish.
- Eligibility remains unresolved. Official AUP lists “Phone services”: https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle . Calling the product SaaS does not remove this restriction or guarantee acceptance. Paddle must accept the actual telephone-delivered product.
- Live purchases and service operations cannot be asserted: no Paddle checkout/portal or operational peer calls were added.
- Operator placeholders have been removed following owner confirmation of individual status. Unknown postal address, phone and registration / VAT details are not represented as verified facts. Paddle may request additional seller details.
- The support address is owner-confirmed, not a placeholder, but receiving-mailbox delivery needs correction after the hard bounce.

No publish or deployment was performed. No 100% Paddle approval or legal/WCAG certification is claimed.
