# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: owners of micro, small and informal retail businesses in Nigeria, mostly in fast-moving consumer goods (FMCG), plus the distributors and suppliers they buy from. Their job on the public site is to understand whether Loadstone can fund their next restock, a large purchase order or an unpaid invoice, and then create an account and apply. (Confirmed: businesses needing capital come first.)

Secondary: savers and investors who want to set money aside or earn returns by lending through Loadstone.

## Product Purpose

Loadstone is a supply-chain finance company. It gives retailers collateral-free business financing and connects them to trusted distributors and manufacturers, so stock keeps moving and businesses grow. Success on the public site is a qualified business creating an account and applying.

## Positioning

Financing built around the FMCG supply chain rather than general consumer lending: working capital, Local Purchase Order (LPO) financing and invoice discounting for businesses that buy and sell stock, with no collateral, plus a link to trusted distributors and manufacturers.

## Operating Context

- Visitors are business owners, often on phones, often between serving customers.
- Account flow: create an account, complete the business profile and upload verification documents, then apply for a loan. No long forms, no collateral.
- Signup opens in a modal from any public page (`?step=account`).
- The loan calculator offers working capital, purchase order financing and invoice discounting, loan amounts from ₦50,000, durations of 1 to 6 months; results are indicative and may differ after risk assessment.

## Capabilities and Constraints

- Products: operating/working capital financing, LPO financing, invoice discounting; savings plans with flexible saving and withdrawal; investment (lend with Loadstone) from ₦5,000 depending on plan; savings with ARM; insurance tiers by business size and loan type (FAQ only, no product page).
- Claims allowed in copy (confirmed: only what the site already states): up to ₦10M in funding, funding within 24 hours (updated by the user from "about six hours"), zero collateral, B2B/FMCG focus, loans from ₦50,000, investing from ₦5,000, 24/7 support, licensed financial services provider that operates digitally (not a bank).
- The dashboard is out of scope for the public-site redesign.
- Savings & investment is hidden from the public site for now (user decision): no nav, footer, home or FAQ mentions, and `/Saving-Investment` redirects to `/finance`. The page component is kept for later.

## Brand Commitments

- Name: Loadstone (one spelling everywhere). Legal/entity name in copy: Loadstone Financials.
- Keep the existing colours: brand purple #602fcc, light purple #9668ff, orange #f1582e, yellow #eaa942 (confirmed by the user).
- Existing logo assets in `public/images/logos/`.
- Voice: plain, warm, practical; speaks to business owners as peers. No jargon, no hype.
- Design direction (chosen by the user): classic fintech, at the craft level of leading Nigerian fintech sites, without copying any of them. Details in DESIGN.md.

## Evidence on Hand

- Mission, vision and "who we are" copy on the About page.
- Product imagery of Nigerian traders and market scenes in `public/images/landing/`.
- Testimonials (previously `Testimonial.tsx`, removed in the redesign) were unverified: one photo reused for two names. Do not feature testimonials until real, consented ones exist.
- No disbursement totals, customer counts, approval rates, ratings, partner logos or licences to cite. Do not fabricate any.
- Location (confirmed): Loadstone is based in Ibadan, Oyo State. Address: Temidayo, Ajadi Power Line, Ologun Eru Rd., Ibadan, Ido, Oyo State.
- Blog/news content is placeholder (a republished Nairametrics article).
- Terms and Conditions page has no content yet.

## Product Principles

1. Show the money moving through the supply chain, not abstract finance.
2. Every promise is one the product already makes; nothing invented.
3. The next step (create an account / apply) is always one tap away.
4. Respect the visitor's time and data: fast pages, readable on any phone.

## Accessibility & Inclusion

WCAG 2.2 AA. Mobile-first, low-bandwidth friendly, reduced-motion respected.

## Open Questions

- Contact channels (user will supply real numbers later): the old page showed a placeholder phone number (+234 810 000 0000) and WhatsApp/Telegram/social icons with no links. Only email is shown until real details exist.
- Mobile app: the old site had App Store / Google Play badges with no links. Removed until the apps are live.
