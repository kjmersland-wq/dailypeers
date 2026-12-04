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

## Visible placeholders awaiting the owner
- [LEGAL ENTITY NAME — registered company name if applicable, otherwise sole trader: Kjell Mersland]
- [sole trader / limited company / other — insert official form]
- [ORGANISATION / COMPANY REGISTRATION NUMBER, if applicable]
- [VAT NUMBER, if registered; otherwise omit this line]
- [STREET ADDRESS]
- [POSTAL CODE]
- [SUPPORT PHONE NUMBER including country code]

Published identity retained: Kjell Mersland, Gabin, Poland; support and privacy email support@dailypeers.com.

## Verified
33 relevant tests pass. Public pages render with unique metadata and one main content area. Existing photographs load. Pricing preserves Plus / yearly / USD into signup ($290 yearly). Email and Google signup are enabled; both signup buttons remain unavailable until policy acceptance. Show/hide password works. Real signed-in test account opens the dashboard and can log out. Email login displays a clear failure message for invalid credentials. Keyboard skip link focuses main content. English / Norsk and contrast preference persist. Field-specific contact validation works. No horizontal document scrolling at 320, 390 or 640 CSS pixels; 640-pixel reflow represents a 1280-pixel viewport at 200% zoom. Muted text contrast is 9.51:1 on background, 8.50:1 on secondary and 8.84:1 on muted surfaces.

## Not activated / not certified
No publish or deployment. No live Paddle keys, checkout, billing portal, subscription or trial activation. No operational peer matching or calling. Dashboard data remains explicitly illustrative. No guarantee of Paddle eligibility: the intended SaaS still places phone calls and must be reviewed as such. Official business placeholders still need verified values. The support email inbox and managed sending-domain verification remain external setup tasks. Complete email confirmation / recovery delivery and successful new email-account signup have not been verified end to end in this pass. No claim of a complete WCAG conformance audit or legal certification.
