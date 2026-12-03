# DailyPeers website

- [x] Build design system, logo, favicon and original photography.
- [x] Build homepage, how it works, features, pricing, about and family pages.
- [x] Build clearly labeled login/signup and family dashboard previews.
- [x] Verify navigation, pricing rules and mobile layouts.

## Payments (switching to Stripe)
- [x] User disconnects Paddle in the Payments dashboard (waiting on user)
- [x] Enable built-in Stripe, recreate Basis/Plus monthly+yearly in EUR/USD with 14-day trial
- [x] Real accounts (sign-in) + checkout from Pricing + subscription shown in dashboard
- [ ] Update Terms/Privacy/Refund pages that name Paddle (waiting on user go-ahead: legal wording)

## Replacement payment provider
- [x] Mollie connection not completed; user reports it requires a business account.
- [x] Check Creem eligibility: individuals supported; services require strict due diligence under current account-review rules.
- [ ] Connect Creem and replace checkout only after user confirms provider approval for DailyPeers (waiting on user/provider).

## Creem checkout
- [x] Legal pages + contact name Creem as merchant of record; support email shown
- [ ] Creem secrets CREEM_API_KEY / CREEM_WEBHOOK_SECRET (waiting on user)
- [ ] Product IDs: basis_monthly = prod_20d3PU38cXVlh7Hysfehjg; basis yearly, plus monthly/yearly, USD variants (waiting on user)
- [ ] Checkout, webhook and manage-subscription button via Creem
