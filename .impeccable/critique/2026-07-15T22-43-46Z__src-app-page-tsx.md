---
target: home
total_score: 28
p0_count: 0
p1_count: 2
timestamp: 2026-07-15T22-43-46Z
slug: src-app-page-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector/evidence sub-agent)

**Re-run** — prior score 18/40 (Poor), after fixing the 2 P0 + 3 P1 issues from that pass.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3/4 | Loading skeletons and favorite-button pending/rollback state exist; no confirmation on hero CTA click |
| 2 | Match System / Real World | 4/4 | Fluent, idiomatic pt-BR marketplace copy and layout throughout |
| 3 | User Control and Freedom | 3/4 | Clear filters and empty-state back-link on category page; no visible "clear search" once a query is typed |
| 4 | Consistency and Standards | 4/4 | `ProductCard` reused byte-for-byte between home and the new category listing — real, held-together system |
| 5 | Error Prevention | 2/4 | Search has a silent length gate; price filter allows `minPrice > maxPrice` with no validation |
| 6 | Recognition Rather Than Recall | 3/4 | Search history, icon+label nav; `UserButton` drops its text label once logged in |
| 7 | Flexibility and Efficiency | 3/4 | Category page has real sort/brand/price/rating/freeShipping filters and infinite scroll |
| 8 | Aesthetic and Minimalist Design | 3/4 | Dense-but-tidy grid; hero banner still hardcodes hex instead of brand tokens |
| 9 | Error Recovery | 2/4 | Cart/favorites fetch failures are silently swallowed — renders as "empty" instead of "failed" |
| 10 | Help and Documentation | 1/4 | `/ajuda` is a placeholder stub with no actual FAQ or contact info |
| **Total** | | **28/40** | **Good** — up from 18/40 (Poor). All 5 previously-shipped P0/P1 fixes verified in place; remaining gaps are lower-severity and mostly pre-existing |

## Anti-Patterns Verdict

**No — this would not read as "AI made this" on a first pass.** The token system is applied consistently (`ProductCard` reused identically between the home grid and the new `/c/[categoryId]` listing), copy is idiomatic pt-BR, and the accent color stays disciplined per DESIGN.md's One Yellow Rule. Two things do read as unfinished: the four footer destinations (Privacidade/Termos/Ajuda/Vender) are the exact same `ComingSoonPage` stub with swapped strings — an honest placeholder, but the most visibly "scaffolding, not content" surface on the site — and the footer copyright literally says **"Mercado Livre"** instead of "Mercado Semilivre," a brand-name leftover sitting right next to the pages that were just built under the correct name.

**Deterministic scan**: exit code 2, 10 findings — 1 `gray-on-color`, 9 `design-system-font-size`. Both categories are the same false positives already resolved in the first pass (Signage Ink on yellow; 10–11px labels within DESIGN.md's documented prose range) plus the same pattern extended to the newly-labeled nav items and the category filter panel. No new deterministic issues from the fixes themselves.

**Browser evidence**: unavailable — no browser automation tool exposed this session.

## Overall Impression

The five targeted fixes verified clean: all dead CTAs are gone (only `Subnav`'s stale `href="#"` remains, and it isn't even rendered), navbar icons are accessible, the product grid is capped and cached, light-mode cards are visually distinct from the canvas, and focus rings are present everywhere checked. What's left is lower-stakes but still real: the footer/help surfaces are the least-finished part of the page now that everything else has caught up, and a leftover wrong-brand string sits in the one place (the copyright line) a trust-conscious buyer is likely to notice it.

## What's Working

1. **Component reuse held across the new route.** `ProductCard` is used identically in the home grid and the new `/c/[categoryId]` category listing — same badges, price formatting, hover lift. The system wasn't just documented, it was actually enforced when new surface area got built.
2. **The category destination is a real feature, not a stub.** Server-rendered first page, client-side infinite scroll, working sort/brand/price/rating/freeShipping filters, and distinct empty-state copy for "no results from filters" vs. "no results in category."
3. **Focus-visible styling landed consistently.** Every interactive element checked — nav links, footer links, product cards, favorite button, department tiles, hero CTA — carries the same ring treatment, not a one-off patch.

## Priority Issues

**[P1] Footer copyright reads "Mercado Livre" instead of "Mercado Semilivre"**
- **What**: `home-footer.tsx:14` — `© 2026 Mercado Livre — projeto de estudo`.
- **Why it matters**: this is the exact kind of inconsistency a trust-conscious first-time buyer (comparing this site against the real Mercado Livre) would notice and read as a legitimacy red flag — worse here than elsewhere because it sits in the footer's one piece of "is this a real business" copy, right next to the Privacidade/Termos links a cautious buyer checks before entering payment info.
- **Fix**: one-line copy change to "Mercado Semilivre."
- **Suggested command**: `/impeccable clarify`

**[P1] Footer destination pages are identical placeholder stubs**
- **What**: `/privacidade`, `/termos`, `/ajuda`, `/vender` all render the same `ComingSoonPage` component with only title/description swapped.
- **Why it matters**: PRODUCT.md's positioning is "could pass for the real thing at every layer." `/ajuda` in particular is the one link a user clicks with real urgency (mid-purchase question, dispute) — finding "we're preparing this page" there is the opposite of reassurance, and it's a plausible high-stakes moment per the emotional-journey framework.
- **Fix**: give `/ajuda` real content (even 5-6 static FAQ entries); differentiate the other three enough that they don't read as the same template with swapped strings.
- **Suggested command**: `/impeccable clarify`

**[P2] Cart/favorites fetch failures are silently swallowed**
- **What**: `navbar.tsx`'s `CartBadge` and the home page's `getFavoritesMap` call both catch errors and render as if the user has nothing — no distinction between "empty" and "failed to load."
- **Why it matters**: a user who does have cart items sees an empty badge and reasonably concludes their cart was cleared — a trust-breaking false signal, worse than a visible error.
- **Suggested command**: `/impeccable harden`

**[P2] Search has a silent minimum-length gate**
- **What**: `search-form.tsx:48-49` — `if (term.length < 2) return`, no feedback.
- **Why it matters**: a first-timer typing a short brand guess clicks search and nothing happens, with no explanation.
- **Suggested command**: `/impeccable clarify`

**[P3] `UserButton` hides its "Minha conta" text label once a user is logged in**
- **What**: `navbar.tsx` — `{name ? '' : 'Minha conta'}` leaves only an avatar-initial circle for returning users.
- **Suggested command**: `/impeccable clarify`

## Persona Red Flags

**Jordan (First-Timer)**: a 1-character search submit does nothing with no explanation; the one help link he'd click for reassurance is a stub with no FAQ.
**Riley (Stress Tester)**: price filter accepts `minPrice > maxPrice` with no validation; cart/favorites silent-failure paths are exactly what this persona hunts for. Category empty states, by contrast, hold up well under scrutiny.
**Casey (Mobile)**: filter drawer is a proper bottom sheet, not a top-anchored modal — good pattern. Filter/search state lives in URL params, so backgrounding the browser should survive fine.
**Marcos (project-specific, trust-conscious first-time buyer)**: the footer's wrong brand name and the stub Termos/Privacidade pages are exactly the signals this persona actively scans for before trusting a marketplace with payment info — more damaging to him specifically than to the other personas.

## Minor Observations

- No `prefers-reduced-motion` media query anywhere in `globals.css`, despite PRODUCT.md's Accessibility section naming it as an expectation.
- Category filter drawer's overlay is click-to-dismiss but has no visible Escape-key handler — a minor keyboard-trap risk.
- `hero-banner.tsx` still hardcodes `#FFE600`/`zinc-900` instead of the brand tokens used everywhere else in the file's sibling components (same pre-existing note as the first pass).
- `promo-row.tsx`'s inline comment explaining why the Mercado Pago card has no CTA is good engineering hygiene — the content gap it documents is real, but the honesty about it is a strength.

## Questions to Consider

- Is a bare placeholder the right call for all four footer destinations, or does `/ajuda` specifically deserve to be treated as its own small feature, the way the category page was?
- The category listing (filters, infinite scroll, empty states) is more thoughtfully built than the footer/legal surfaces linked from the same page — worth checking for other spots where the "demo-able" flow got more investment than the "boring" trust infrastructure?
