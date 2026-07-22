---
target: src/app/page.tsx
total_score: 29
p0_count: 1
p1_count: 1
timestamp: 2026-07-16T15-32-36Z
slug: src-app-page-tsx
---
Method: dual-agent (A: general-purpose design-review sub-agent · B: general-purpose detector/evidence sub-agent)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3/4 | Cart/favorites failures handled (toast, error badge); no skeleton states beyond SSR |
| 2 | Match System / Real World | 3/4 | Matches ML mental model, but category subnav is dead code (commented out) |
| 3 | User Control and Freedom | 3/4 | Nothing blocking on this surface |
| 4 | Consistency and Standards | 2/4 | Several hardcoded non-token colors bypass DESIGN.md's six CSS custom properties |
| 5 | Error Prevention | 3/4 | CartBadge / LoadErrorToast degrade gracefully on fetch failure |
| 6 | Recognition Rather Than Recall | 4/4 | Department icons+images, search history via Suspense |
| 7 | Flexibility and Efficiency | 3/4 | Theme toggle, search history |
| 8 | Aesthetic and Minimalist Design | 2/4 | Hero stat block is decorative filler unconnected to real data |
| 9 | Error Recovery | 3/4 | Specific toast messaging, proper aria-labels on fallback states |
| 10 | Help and Documentation | 3/4 | "Ajuda" present in navbar + footer, real FAQ content |
| **Total** | | **29/40** | **Good** — solid foundation, one localized AI-slop spot drags the score down |

## Anti-Patterns Verdict

**LLM assessment**: Yes, in one specific spot — the hero banner. The rest of the page (product grids, department cards, footer, navbar) is disciplined product-register work: token-driven neutrals, flat-at-rest cards with hover lift, no gradient text, no eyebrows, no cream/sand background, no side-stripes. But `hero-banner.tsx` lines 38–50 (the `+120k / 12x / 48h` three-up stat row in `bg-white/10` glass boxes) is a textbook **hero-metric template**: big number / small label, glassmorphism-as-decoration, paired with hardcoded non-real numbers that exist purely as visual filler. That's the one element on the page that reads as "someone asked an LLM for a hero section" rather than designed for this specific storefront.

**Deterministic scan**: exit code 2, 12 findings — 1 `gray-on-color` (hero-banner.tsx:31, `text-zinc-900` on `bg-yellow-400`) and 11 `design-system-font-size` (9–11px, spread across hero-banner, home-footer, navbar, section-header). Both are the same false positives already resolved in prior critique rounds: `zinc-900` on yellow is the documented Signage Ink pattern (ink color reserved for yellow surfaces), and 9–11px is the documented "Label" type-ramp step in DESIGN.md's prose (functional micro-labels), just not captured literally by the scanner. No genuinely new findings from the detector.

**Visual overlays**: Unavailable — no Next.js dev server was reachable on the ports checked (3000 unreachable, 3001 is the backend Express API, 3002 unreachable). No browser evidence captured this run.

## Overall Impression

The page is not systemically "AI slop" — it's a disciplined, token-driven product surface with real accessibility care (focus rings everywhere, labeled icons, graceful error states). The "looks too AI" feeling traces almost entirely to one component: the hero banner's stat row, which grafts generic SaaS-landing-page grammar (glass cards, fake big numbers, an eyebrow pill) onto a page that's everywhere else correctly dense and task-focused. Fix that one spot and tighten token discipline in three other places, and the AI-slop read goes away.

## What's Working

1. **Theme-token discipline is real** in most components — departments-grid, product-card (mostly), promo-row, home-footer correctly use the six `--color-*` custom properties instead of literal hex/gray values.
2. **Hover-lift interaction** on product-card correctly implements the Flat-by-Default Rule — nothing shadowed at rest, lift only on hover.
3. **Consistent focus-visible treatment** across every interactive element in all six home components — accessibility wasn't bolted on afterward.

## Priority Issues

**[P0] Hero stat block reads as AI-template filler**
- What: `hero-banner.tsx` lines 38–50 — the `+120k / 12x / 48h` three-up glass boxes.
- Why it matters: Hardcoded, non-real numbers in a glassmorphism treatment is the single most "AI made this" element on the page, in a product register meant to prioritize density/scanability over persuasion.
- Fix: Either wire the numbers to real data (offer count, actual delivery SLA) or drop the block entirely and let the CTA carry the hero, per DESIGN.md's "2-3 largest moments per screen" rule.
- Suggested command: `/impeccable bolder` or `/impeccable polish` scoped to hero-banner.tsx

**[P1] Hardcoded colors bypass the theme-token system**
- What: navbar.tsx's search-form fallback (`bg-white`, `text-zinc-700`, `ring-yellow-300`, `placeholder:text-zinc-400`); product-card.tsx's NOVO badge (`bg-emerald-950 text-emerald-300` instead of the deep-trust-green/trust-green tokens); section-header.tsx (`text-[#FFE600]` literal hex instead of `var(--color-brand)`).
- Why it matters: DESIGN.md's Canvas/Ink Inversion Rule is explicit that new colors must use the token set or they'll look correct in one theme and broken in the other — the search fallback in particular renders wrong in dark mode.
- Fix: Replace literals with the corresponding CSS custom properties.
- Suggested command: `/impeccable harden`

**[P2] Category subnav is commented out, not deleted**
- What: `page.tsx` line 39: `{/* <Subnav /> */}`, with the fully-built `subnav.tsx` component orphaned.
- Why it matters: Removes the category-browsing path central to the real Mercado Livre's IA; the departments grid (icons only) is a weaker substitute for text-first category scanning. Commented-out UI in production code is also a Clean Code violation per this repo's own AGENTS.md.
- Fix: Either restore it deliberately or delete the dead component.
- Suggested command: `/impeccable layout`

**[P3] Promo row's yellow card is a full-panel background**
- What: `promo-row.tsx` — the Mercado Pago card fills its whole surface with `bg-[var(--color-brand)]`.
- Why it matters: Borderline violation of DESIGN.md's own One Yellow Rule ("never a full section background outside the navbar itself").
- Fix: Move to a neutral/navy card with yellow reserved for icon chips and the CTA.
- Suggested command: `/impeccable colorize`

## Persona Red Flags

**Riley (stress-tester)**: Toggling dark mode exposes the hardcoded white/zinc search-form fallback instantly — a visible bug under exactly the kind of poking this persona does.

**Jordan (first-timer)**: The hero's promotional stat block and eyebrow pill may read as generic ad content rather than a trustworthy storefront on first impression, undercutting the "faithful clone" positioning before the user reaches the actual product grids.

**Casey (mobile)**: Hero stat row (three `flex-1` boxes) on narrow viewports squeezes "+120k / produtos em oferta" into a tight column — worth checking real wrap behavior around 360px width.

## Minor Observations

- `departments-grid.tsx`'s small circular icon fallback filled with brand yellow is contained enough to stay compliant with the One Yellow Rule, unlike the promo card.
- Footer is arguably thin (four links + copyright) relative to the density everywhere else on the page — a flat close after an otherwise strong scroll, worth a look if you want the ending to match the rest.
- `PromoRow`'s icon+title+description+CTA card shape is generic "feature card" grammar — fine for this register, but worth watching it doesn't spread into more sections unchecked.

## Questions to Consider

- The hero's three stats are static, not real data — if they can't be backed by an actual number, what does removing them (headline + CTA only) do to how "real" the storefront feels?
- Subnav is fully built and styled but commented out on the one page that needs it most — intentional replacement by the departments grid, or a `//` that never got revisited?
