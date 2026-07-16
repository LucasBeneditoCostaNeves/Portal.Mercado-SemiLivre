---
target: produto/[id]
total_score: 18
p0_count: 2
p1_count: 2
timestamp: 2026-07-15T19-03-18Z
slug: src-app-home-produto-id
---
Method: dual-agent (A: a7d2ecfa5ca850446 · B: a51cd36d65701f4fb)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2/4 | "Comprar agora" has no `onClick` at all (`price-box.tsx:73-78`) — silent dead button at the highest-intent moment |
| 2 | Match Between System / Real World | 1/4 | `PriceBox` is hardwired to `product.variations[0]` (`page.tsx:117`) while `ProductSpecs` shows other variations with different prices/stock — no path to buy the one the user actually reads |
| 3 | User Control and Freedom | 1/4 | No variation picker; review photo lightbox (`review-photos-gallery.tsx:41-59`) has no visible close button and no Escape handling |
| 4 | Consistency and Standards | 2/4 | `ReviewFilters` bypasses the shared `SelectField`/`FormField` components and styling; OFERTA badge color contradicts DESIGN.md's own spec |
| 5 | Error Prevention | 1/4 | `page.tsx:73-78` collapses every backend failure (network, 500, bad id) into the same generic `notFound()` |
| 6 | Recognition Rather Than Recall | 3/4 | Breadcrumbs, sticky price box, conventional thumbnail rail — low recall burden |
| 7 | Flexibility and Efficiency | 2/4 | Deep-linkable review filters are a genuine efficiency win; no keyboard gallery nav, no variation shortcut |
| 8 | Aesthetic and Minimalist Design | 3/4 | Dense, scannable, no ornamentation clutter — docked for off-palette colors undercutting the "curated system" feel |
| 9 | Error Recovery | 1/4 | Favorite-status check silently swallows failures to a default non-favorite state with no user-facing signal |
| 10 | Help and Documentation | 2/4 | Not really applicable to a PDP; scored neutral rather than penalized — no in-context help present or obviously needed |
| **Total** | | **18/40** | **Poor — significant UX gaps in the actual purchase path, not just polish** |

## Anti-Patterns Verdict

**Start here.** Does this look AI-generated?

**LLM assessment**: Structurally, no — the page avoids the classic decorative tells (no side-stripe borders, no gradient text, no glassmorphism, no numbered `01/02/03` scaffolding, no decorative eyebrows). `ProductInfoCards` is the one structurally template-shaped block (3 identical icon+title+description cards), but it's defensible since real Mercado Livre has near-identical trust badges there. The real tell here isn't decorative cliché — it's **design-system drift**: DESIGN.md defines a narrow, disciplined palette and this page quietly ignores it in several places, which reads as "assembled component-by-component without cross-checking the system" rather than "built from one system." Specifically:
- OFERTA badge renders light blue (`bg-[#E6F1FB] text-[#378ADD]`, `product-info.tsx:14`) when DESIGN.md's own `badge-oferta` spec calls for Market Yellow bg / Signage Ink text.
- Star ratings hardcode a fourth, undocumented gold (`#EF9F27`) across three separate files (`product-info.tsx`, `review-aggregate.tsx`, `review-card.tsx`).
- Free-shipping pill uses an off-palette pastel green (`#EAF3DE`/`#3B6D11`, `price-box.tsx:58`) instead of the system's own Trust Green tokens.
- Six instances hardcode literal `#2D3277` instead of the already-defined `var(--color-brand-dark)` (`globals.css:14`).

**Deterministic scan**: `detect.mjs` found 3 hits, all `design-system-font-size` (arbitrary font sizes outside the documented ramp):
- `product-gallery.tsx:107` — `text-[120px]` on a placeholder icon glyph
- `product-info-cards.tsx:47` — `text-[11px]`
- `product-info.tsx:76` — `text-[11px]`

Assessment B flagged all three as likely false positives on inspection: the 120px hit sizes an `aria-hidden` icon-font glyph, not readable text, which the type ramp doesn't govern; the two 11px hits sit exactly at the documented Label tier's upper bound (10–11px) — the *value* is on-ramp, the detector is just penalizing arbitrary-bracket syntax instead of a named utility. Net: the detector's literal hits are minor/tooling-gap territory, but they point at the same underlying habit the LLM review found independently at a more consequential level — arbitrary one-off values instead of reaching for the system's own tokens. The detector caught the small version (font sizes); the LLM review caught the version that actually breaks the brand spec (OFERTA color).

**Visual overlays**: Not available this run — no browser automation tool was exposed in this session, so no live `[Human]`-tab overlay could be injected. This is a fallback-signal limitation, not a skipped check; treat the CLI scan + manual code review above as the evidence trail for this run.

## Overall Impression

The page's bones are good — dense, scannable, server-rendered, with a genuinely well-crafted loading skeleton and a smart deep-linkable review-filter pattern. But two structural gaps sit directly in the purchase path: "Comprar agora" has no click handler at all, and there's no way to actually select which variation you're buying even though the specs table displays several at different prices. Those aren't polish issues — they're the core task not working. Layered on top is a design-system-drift problem: several colors (OFERTA badge, star ratings, shipping pill) contradict or reinvent what DESIGN.md already specifies, which is exactly the kind of thing that's invisible today but erodes the "faithful, disciplined clone" positioning this project is going for. The single biggest opportunity: wire the purchase path end-to-end (buy-now action + variation selection feeding the price box) before investing further in surface polish.

## What's Working

1. **`loading.tsx`** is a genuinely well-crafted skeleton — mirrors the actual `7fr_5fr` grid, the price-box shape, and the 3-card info grid rather than a generic shimmer block. Exactly the "craft is the point" instinct the product brief asks for.
2. **Deep-linkable, server-rendered review filtering** — `product-reviews-section.tsx` reads `rating`/`sort` straight from `searchParams`, and `review-filters.tsx` pushes query params with `scroll: false`. Bookmarkable, shareable, SSR-friendly, no unnecessary client-state store.
3. **Theme-token discipline where it's followed** — `product-specs.tsx`, `product-info-cards.tsx`, and `review-card.tsx` consistently use the six `--color-*` custom properties for every neutral surface/text/border. When followed, it's followed correctly and survives the dark-mode toggle cleanly.

## Priority Issues

**[P0] "Comprar agora" button is non-functional**
**Why it matters**: `price-box.tsx:73-78` renders a fully-styled, hover-responsive buy button with no `onClick` handler. Users taking the higher-intent path — skip cart, buy directly, the default mental model on real Mercado Livre — get silent failure at the exact moment they've decided to purchase.
**Fix**: Wire it to a buy-now server action (add to cart + redirect to checkout), or if not yet implemented, visually demote/disable it with a clear "em breve" state rather than shipping a convincing dead button.
**Suggested command**: `/impeccable harden` (production-readiness / dead-affordance fix)

**[P0] No way to select a product variation before purchase**
**Why it matters**: `page.tsx:117` passes only `product.variations[0]?.id` to `PriceBox`, while `product-specs.tsx` displays the full variations list — different prices, different stock — as inert, unselectable rows. A user reading one price in the box and wanting a differently-priced variation in the table has no UI path to buy the one they actually want.
**Fix**: Make `ProductSpecs` rows selectable (radio/button group), lift selection state to a client boundary, and feed the selected `variationId`/price into `PriceBox` reactively.
**Suggested command**: `/impeccable harden`

**[P1] OFERTA badge renders the wrong color per the project's own design system**
**Why it matters**: `product-info.tsx:14` hardcodes light blue (`bg-[#E6F1FB] text-[#378ADD]`) while DESIGN.md's `badge-oferta` spec is explicit: Market Yellow bg, Signage Ink text. On a page whose whole premise is a disciplined design system, the one badge most tied to urgency/conversion is in the wrong semantic color.
**Fix**: Replace with `bg-[var(--color-brand)] text-[var(--color-brand-black)]` (or a shared `Badge` component), and audit `NOVO`'s `emerald-950`/`emerald-300` against the actual Deep Trust Green / Trust Green tokens.
**Suggested command**: `/impeccable colorize`

**[P1] Off-palette one-off colors scattered across review/price UI**
**Why it matters**: `#EF9F27` (stars, 3 files), `#EAF3DE`/`#3B6D11` (shipping pill), and 6 hardcoded `#2D3277` instances instead of `var(--color-brand-dark)` mean this feature area is quietly drifting off the documented system — invisible in light mode today, but a dark-mode-correctness and maintenance risk, and a direct violation of DESIGN.md's narrow-palette and token rules.
**Fix**: Introduce a `--color-rating` token for star gold (or reuse Default Amber if the "don't reuse" rule is relaxed for stars), route the shipping pill through Trust Green tokens, and find/replace literal `#2D3277` with `var(--color-brand-dark)`.
**Suggested command**: `/impeccable colorize`

**[P2] Generic error handling collapses distinct failure states into one 404**
**Why it matters**: `page.tsx:73-78` treats any thrown error from `getProductDetail` (network blip, 500, bad id, deleted product) identically via a bare `try { } catch { notFound() }`. A transient API failure looks exactly like "this product was removed," undermining trust in links that were valid moments earlier.
**Fix**: Distinguish a real 404 from other failures before calling `notFound()`; route genuine server errors to an error boundary with a retry affordance.
**Suggested command**: `/impeccable harden`

## Persona Red Flags

**Riley (stress-tester)**: Clicks "Comprar agora" repeatedly expecting *something* — gets nothing, no error, no signal (`price-box.tsx:73-78`). Picks a variation from `ProductSpecs` expecting the price box to update — it never does, no wiring exists between the two components. Kills network mid-`loadMore` in `review-list.tsx:29-45` — no `try/catch` around the fetch, so a failed request likely throws unhandled inside the client component.

**Jordan (first-timer)**: Sees a "Variações disponíveis" table with prices that may differ from the price shown above and has no signal (no radio, no "selecione" label, no hover state) that rows are meant to be — or aren't — interactive choices; would reasonably assume clicking a row changes what they're buying, and be wrong. The free-shipping pill's off-brand pastel green doesn't match the trust-green vocabulary used elsewhere (e.g., the NOVO badge), so a first-timer pattern-matching "green = trusted" across the app gets a subtly different green right before paying.

**Sam (accessibility)**: The review-photo lightbox has `role="dialog"`/`aria-modal="true"` but no focus trap, no initial focus move, and no Escape-to-close — a keyboard/screen-reader user can open it but has a materially harder time closing it than a mouse user. `ReviewFilters` selects rely solely on `aria-label` with no visible `<label>`, breaking from the rest of the app's `FormField`/`SelectField` pattern which always pairs a visible label with the input.

## Minor Observations

- Dead code in `price-box.tsx:81-112`: an entire commented-out "Receber em casa / Retirar na loja" delivery-option block, plus unused `delivery`/`setDelivery` state. Finish it or remove it — commented-out feature blocks read as unfinished in a portfolio piece.
- `ProductGallery`'s placeholder icon is hardcoded to a phone icon (`ti-device-mobile`) regardless of product category — a couch or t-shirt with no images shows a phone icon.
- `StarRating` markup is duplicated verbatim across three files — visually consistent today, but the off-palette gold fix (above) has to land in three places, and future drift is likely without extraction.
- The gallery's zoom-lens interaction is `mousemove`-only with no touch equivalent — mobile users get no zoom affordance at all.
- `ProductInfoCards` and its skeleton hardcode `grid-cols-3` with no responsive override; at narrow phone widths three ~100px cards carrying icon + title + description text is tight.

## Questions to Consider

- If "Comprar agora" isn't wired up yet, why does it ship at full visual fidelity (hover states, brand colors) rather than being visibly marked unavailable — oversight, or staged ahead of a backend capability that doesn't exist yet?
- Given `ProductSpecs` clearly models multiple purchasable variations, was selection ever wired into `PriceBox`, or are "variations" currently pure display metadata with no purchase implication anywhere in the app?
- DESIGN.md is unusually rigorous (six-token neutral rule, explicit badge specs, named anti-patterns) — is there any lint/component-level enforcement against arbitrary `bg-[#hex]` classes, or is adherence purely manual? The drift found here suggests the latter isn't holding.
