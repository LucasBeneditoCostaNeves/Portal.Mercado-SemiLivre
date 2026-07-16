---
target: buscar
total_score: 24
p0_count: 0
p1_count: 3
p2_count: 2
timestamp: 2026-07-15T19-06-34Z
slug: src-app-home-buscar
---
Method: dual-agent (Assessment A: design review · Assessment B: detector scan — run as two isolated, parallel sub-agents with no visibility into each other's output)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3/4 | Skeletons cover route-level and infinite-scroll loads well; a failed load-more fetch gives zero feedback |
| 2 | Match System / Real World | 3/4 | Natural pt-BR copy throughout; docked for icon-only navbar links with no text mapping |
| 3 | User Control and Freedom | 2/4 | "Limpar filtros" works, but no Escape on the mobile drawer and filter state doesn't resync on back/forward nav |
| 4 | Consistency and Standards | 2/4 | `SortSelect` derives state live from the URL; `FiltersPanel` seeds local state once and never resyncs — two patterns, one page |
| 5 | Error Prevention | 2/4 | Price min/max are unconstrained; `min > max` silently produces a 0-result set routed into a misleading empty state |
| 6 | Recognition Rather Than Recall | 3/4 | Active-filter badge and selected-sort label aid recognition; brand checkboxes show no result counts |
| 7 | Flexibility and Efficiency | 3/4 | Genuine strength: every filter/sort combo is URL-encoded and bookmarkable/shareable |
| 8 | Aesthetic and Minimalist Design | 3/4 | Dense, restrained, One Yellow Rule respected; docked for the navbar's duplicate-icon visual noise |
| 9 | Error Recovery | 1/4 | No error is ever surfaced anywhere on this page — silent fetch failures, misdiagnosed empty state |
| 10 | Help and Documentation | 2/4 | None present, but not clearly needed for a self-explanatory filter/search surface |
| **Total** | | **24/40** | **Acceptable — solid architecture undercut by missing error states and one misleading message** |

## Anti-Patterns Verdict

**Not templated AI slop.** This isn't a generic-SaaS-card, purple-gradient build — it uses project-specific tokens, real pt-BR copy, and a genuinely considered URL-as-state architecture. But it does carry the *other* AI tell the product register calls out: **strangeness without purpose** — competent skin, subtly-off logic underneath.

**LLM assessment (Assessment A)**: Three concrete "patched, not designed" tells: (1) the navbar's Favoritos link renders two stacked icon elements (a Tabler icon *and* an `<Image>`) with no label — a leftover-edit artifact, not a composition choice; (2) `page.tsx` hardcodes `availableCategories` to `[]`, so a fully-built category-filter UI in `FiltersPanel` can never render — scaffolding that was never wired up; (3) `activeCount` is computed independently in two places with identical logic, a copy-paste smell.

**Deterministic scan (Assessment B)**: `detect.mjs` flagged 5 issues across the surface and its shared components (2 `gray-on-color` warnings, 3 `design-system-font-size` advisories). Cross-referencing DESIGN.md, **4 of 5 are false positives**: the flagged `text-zinc-900` on yellow buttons is the documented Signage Ink/near-black pairing, not washed-out gray, and two of the three "off-ramp" font sizes are the navbar's explicitly-documented 11px icon-label spec. The one **plausibly real finding**: the cart-count badge in `navbar.tsx` sits at 9px, one step below DESIGN.md's smallest documented type/badge size (10px) — a genuine minor polish item the manual review didn't independently flag, so the detector earned its keep here even amid the false positives.

**Visual overlays**: Not available. No browser-automation tool was exposed in this session and no dev server was running (project starts on port 5000 via `npm run dev`), so no live screenshot or injected-overlay evidence exists for this run — every finding above comes from static code reading, which Assessment A flagged explicitly wherever a claim depends on rendered behavior rather than code structure.

## Overall Impression

The bones are genuinely good — URL-driven filter/sort state, consistent skeleton loading, an accessible custom star-rating control, and correct restraint on the One Yellow Rule. What holds this back from "ships with confidence" is what happens when things go sideways: a failed background fetch, an over-filtered zero-result set, or a screen-reader/keyboard user hitting the navbar or mobile drawer. The single biggest opportunity is fixing the empty-state logic — right now the exact same "check your spelling" message and "go home" exit fires whether the search term was bad or the user's own filters ate all the results, which punishes the one interaction (filtering) this page exists to support.

## What's Working

- **URL-as-state architecture**: `FiltersPanel.buildParams`/`handleApply` and `SortSelect.handleChange` round-trip every filter/sort combination through `router.replace`, making results fully bookmarkable and shareable — a real engineering decision, not boilerplate.
- **Skeleton-first loading, applied consistently**: both the route-level Suspense fallback (`loading.tsx`) and the infinite-scroll continuation (`ProductGridSkeleton` in `search-results-client.tsx`) mirror the actual grid shape instead of a generic spinner, matching the product register's "skeleton states, not spinners" rule exactly.
- **The `StarRating` control**: `role="group"`, per-star `aria-label`, `aria-pressed`, toggle-off-on-reclick — a more accessible hand-rolled star widget than most.

## Priority Issues

**[P1] Misleading zero-results messaging after over-filtering**
- **What**: `page.tsx`'s zero-result branch always renders `EmptySearchState`, whose copy ("Verifique a ortografia ou tente outro termo") only makes sense when the *search term* was the problem — it fires identically when the user's own filters produced the empty set.
- **Why it matters**: a user who narrows price/rating/brand into zero matches is told to check their spelling, then offered only "Voltar para a home" — losing the entire search rather than being offered "Limpar filtros." It actively punishes engaging with the filter UI this page exists to showcase.
- **Fix**: thread whether filters are active into the empty-result branch; when filters caused the zero count, show filter-specific copy with a "Limpar filtros" action that preserves `q`.
- **Suggested command**: `/impeccable clarify`

**[P1] Category filter is permanently dead code**
- **What**: `page.tsx` hardcodes `const availableCategories: string[] = []`, so the fully-built category-checkbox block in `FiltersPanel` (correctly wired to `toggleCategory`/`FilterState.categories`) can never render.
- **Why it matters**: dead code that misleads future maintainers into thinking category filtering works, and removes a high-value facet from a marketplace search page.
- **Fix**: populate `availableCategories` from the result set the same way `availableBrands` already is, or from a dedicated categories endpoint.
- **Suggested command**: `/impeccable harden`

**[P1] Navbar icon-only links have no accessible name; Favoritos renders a duplicate icon**
- **What**: the navbar's action-row links wrap only `aria-hidden` icons/images with no visible label and no `aria-label` on the link itself; the Favoritos link additionally stacks a Tabler icon *and* an `<Image>` with nothing separating them.
- **Why it matters**: this navbar renders above every page in the app, so three of its four action items announce as unlabeled links to screen readers — a systemic gap, not local to this route — and the duplicate icon reads as a visible bug on sight.
- **Fix**: add visible text labels (matching the pattern the account link already uses) or `aria-label`s at minimum, and remove the redundant icon element under Favoritos.
- **Suggested command**: `/impeccable harden`

**[P2] Mobile filter drawer declares `aria-modal` without real modal behavior**
- **What**: the drawer sets `role="dialog" aria-modal="true"` but has no Escape-key handler, no focus trap or initial focus placement, no focus restoration on close, and no scroll lock on the page behind it.
- **Why it matters**: `aria-modal="true"` promises assistive tech that the rest of the page is inert; keyboard and screen-reader behavior doesn't back that up, which is a real trap for exactly the users that attribute is meant to protect.
- **Fix**: add Escape-to-close, trap focus within the drawer while open, move initial focus in and restore it to the trigger on close, and lock body scroll for the duration.
- **Suggested command**: `/impeccable harden`

**[P2] Focus states missing or inconsistent with DESIGN.md's own spec**
- **What**: `SortSelect` sets `outline-none` with no replacement focus style at all; the price-range inputs only swap border color on focus instead of DESIGN.md's documented `ring-2` Market Yellow treatment.
- **Why it matters**: violates the product register's own component-state rule (every interactive component needs default/hover/focus/active/disabled) and leaves keyboard users with zero visual confirmation when tabbing to Sort.
- **Fix**: apply the documented `ring-2` focus ring consistently to the select and both price inputs.
- **Suggested command**: `/impeccable polish`

## Persona Red Flags

**Casey (distracted mobile user)**: the "Filtros" trigger sits near the top of the viewport, outside the thumb zone, so every filter interaction starts with a stretch/regrip (the bottom-sheet content itself is reachable once open). If the infinite-scroll prefetch fails mid-scroll, the skeleton flashes and then vanishes with zero explanation — she'll assume the app broke, not that one request failed.

**Jordan (first-timer)**: the grid, header, and star control are self-explanatory, but the navbar's unlabeled icon links leave her guessing at ambiguous icons, and the duplicated Favoritos icon reads as a glitch that dents first-impression trust. If she filters into zero results, she's told to check her spelling — the wrong diagnosis — with abandoning the search as her only way forward.

**Riley (edge-case stress tester)**: setting `minPrice` above `maxPrice` hits no validation and silently produces a 0-result page routed into the misleading empty state. Using browser Back after applying filters leaves the sidebar showing stale checkbox state, since `FiltersPanel`'s local state is seeded once at mount and never resynced to the URL — a textbook "memory bridge" cognitive-load violation. Pressing Escape in the mobile drawer does nothing, despite `aria-modal="true"` implying it should.

**Marina (project persona — energetic marketplace shopper, per DESIGN.md's "confident/tactile, dense-by-design" positioning)**: the product card's hover lift and badges are the only real carriers of the brand's promised energy on this page; everything else is deliberately restrained per the One Yellow Rule (correct per spec), but that means a query returning badge-less items looks visually indistinguishable from a generic listing page — no other moment (an apply transition, a "best match" cue) signals the vibrant-marketplace identity independent of what happens to be in the result set.

## Minor Observations

- The navbar's cart-count badge sits at 9px — one step below DESIGN.md's smallest documented size (10px) — flagged by the deterministic scan and not independently caught in the manual review; small, real, worth a pass.
- `availableBrands` is computed only from the current page's first-20 result slice, not the full match set, under-representing brand options for popular searches.
- Silent fetch failure on infinite scroll (`if (!res.ok) return`) leaves no error/retry UI and no updated `hasMore` state.
- `text-zinc-900` is hardcoded on yellow-background elements in four files rather than referencing `--color-brand-black` — same color either way per DESIGN.md, but a future ink-color change would silently miss these spots.
- No documented z-index scale exists to check the drawer's `z-50` or the favorite button's `z-10` against — no conflict today, but no system backing the choice either.
- `activeCount` is computed independently (identical logic) in both `FiltersPanel` and its child `FilterContent`.
- The logged-in `UserButton` state renders an empty string instead of a text label, inconsistent with the logged-out state which shows "Entrar."

## Questions to Consider

- What should happen when a user's *own filters* — not their search term — produce zero results? Right now both paths collapse into the same dead end; would a distinct "loosen your filters" state change retry vs. abandon rates?
- Is an explicit "Aplicar filtros" button still right for the always-visible desktop sidebar, or would instant-apply-on-change (common on dense marketplace UIs) cut the extra click without reintroducing layout thrash?
- Should brand/category filters be computed from the full match count server-side (with counts shown per option), turning the static checklist into a narrow-as-you-go facet browser closer to what the real Mercado Livre offers?
