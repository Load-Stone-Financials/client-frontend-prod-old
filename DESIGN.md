# Design

The public Loadstone site: a clean, confident fintech system in the brand's own purple, with product UI shown working rather than described. Direction chosen by the user: classic fintech, at the craft level of leading Nigerian fintech sites without copying any of them.

## Colour

Committed strategy: brand purple owns whole bands (CTA band, product mockups); a purple-tinted night carries the dark sections.

| Token | Value | Use |
|---|---|---|
| `brand-purple` | #602fcc | Primary actions, links, key words in headlines, CTA band |
| `brand-purple-dark` | #4a1fae | Hover for purple fills |
| `brand-purple-light` | #9668ff | Decoration only (never text on white: 3.7:1) |
| `brand-purple-tint` | #efe7ff | Icon wells, secondary buttons, selected chips |
| `brand-surface` | #f5eff7 | Hero and alternating section ground |
| `brand-night` | #170b36 | Story section, footer, dark cards |
| `brand-ink` | #14142b | Headings and body ink |
| `brand-body` | #4e4b66 | Secondary text |
| `brand-line` | #d9dbe9 | Hairlines and rings |
| `brand-orange` | #f1582e | Timeline progress, bullets, marker on dark, flat accent shapes |
| `brand-yellow` | #eaa942 | Marker highlight on light, small labels on night, accent shapes |

Never: radial "spotlight" glows, gradient text, purple-to-blue gradients.

## Glassmorphism (requested by the user)

Frosted panels over the brand's colour fields. Glass only appears where there is something behind it to blur.

- `.glass` (white 58%, blur 22px, saturate 170%, white hairline, inner highlight): cards on lilac/white sections, navbar at rest, floating chips, stat strip, FAQ list.
- `.glass-strong` (white 78%): navbar when scrolled, dropdowns, mobile menu, forms (contact, funding estimator), cookie banner. Use wherever people read or type a lot.
- `.glass-dark` (white 7% on night): story steps, promises, footer controls.
- `.glass-ink` (night 42%): captions over photographs.
- `.glass-purple` (purple-dark 86%): emphasis cards with white text (mission, "still wondering", chain banner).
- `Aurora` (`src/components/site/Aurora.tsx`): three blurred brand blobs (purple, orange, yellow) drifting slowly behind glass sections; `tone="dark"` on night sections.
- Fallbacks: no backdrop-filter support or `prefers-reduced-transparency` gives solid panels; reduced motion stops the drift.
- Keep text contrast at AA on glass: ink on white glass, white only on `glass-purple`, `glass-ink` or night.

## Type

- Display: Montserrat (`font-display`), bold, tracking -0.02 to -0.03em, `text-wrap: balance`.
- Body: Inter (`font-body`), 16–18px, relaxed leading, `text-wrap: pretty`.
- Numbers: `tabular-nums` everywhere money appears.
- Scale: h1 2.5–4rem, section h2 2–3rem, card h3 1.25–1.5rem. No eyebrow labels above headings.

## Shape and depth

- Radii: pills for buttons and nav; 1.75rem cards; 2–2.5rem large panels.
- Shadows: soft and offset (`0 30px 60px -30px` in night at 35%), only on lift/hover and floating UI.
- Brand motif: the logo's stacked circles, used as flat decorative shapes (CTA band, hero slab).

## Components (`src/components/site/`)

- `ui.tsx`: `Container` (1200px), `ButtonLink` (primary / secondary / light / ghost-light / ghost), `TextLink`, `SectionHeading` (split, centre, start), `Check`.
- `PageHero`, `FeatureSplit`, `CtaBand`, `FundingEstimator`, `ChainDiagram`, `PhoneFrame`.
- Home sections in `site/home/`: `Hero` (interactive funding request), `TrustStrip`, `DayInTheTrade` (sticky-phone scroll story), `ProductBento` (cards with live mini-UIs), `WhoWeFund`, `HowItWorks`.
- Navbar: floating white pill, dropdown panels with icon wells, full-height mobile sheet. Footer: night, four link columns, outlined wordmark.

## Motion

- One grammar: exponential ease-out (`--ease-out-expo`), 600–900ms, content visible without JS.
- Scroll reveals via `RevealController` (`data-reveal`, staggered with `--reveal-delay`); the yellow `.marker` sweeps in under a key phrase.
- Signature moments: rotating phrase in the hero headline; the live funding slider; the sticky phone that swaps screens as the day's story scrolls; money pulses along the supply-chain diagram; footer wordmark stroke drawing in.
- `prefers-reduced-motion` turns every one of these off.

## Imagery

- Real photography of Nigerian traders, shops and markets, high resolution, cropped per slot and stored as WebP in `public/images/site/` (credits in `CREDITS.md` there).
- Avoid photos with baked-in badges, visible third-party logos, or repeated subjects on one page.

## Content rules

- Copy states only what the product already promises (see PRODUCT.md). Demonstration UI and the Bisi story are labelled as examples.
- Actions that start an application link to `?step=account`, which opens signup from any page.
