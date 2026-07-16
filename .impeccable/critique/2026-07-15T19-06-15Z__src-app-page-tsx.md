---
target: home
total_score: 18
p0_count: 2
p1_count: 3
timestamp: 2026-07-15T19-06-15Z
slug: src-app-page-tsx
---
Method: dual-agent (A: design-review sub-agent · B: detector/evidence sub-agent)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2/4 | No `loading.tsx` for `/` despite `force-dynamic` on 3 network calls; primary CTAs give zero feedback because they have no handler at all |
| 2 | Match System / Real World | 3/4 | Faithful pt-BR marketplace copy; unlabeled "request" navbar icon has no inferable meaning |
| 3 | User Control and Freedom | 2/4 | Dead CTAs and `href="#"` links leave no path forward from actions the UI advertises as primary |
| 4 | Consistency and Standards | 1/4 | DESIGN.md's own documented navbar pattern ("icon + label") is violated by 3 of 4 icon links; Favoritos stacks two icon assets with no label |
| 5 | Error Prevention | 2/4 | `FavoriteButton` guards double-submit and rolls back on failure; no error boundary anywhere in the `(home)` tree |
| 6 | Recognition Rather Than Recall | 2/4 | Product cards are self-explanatory; nav icons force pure guesswork |
| 7 | Flexibility and Efficiency | 2/4 | Recent-search history is a real efficiency win; nothing else notable |
| 8 | Aesthetic and Minimalist Design | 2/4 | Real palette discipline, undercut by an unbounded 100+100 product wall |
| 9 | Error Recovery | 1/4 | No empty-state copy if catalog data returns `[]`; no page-level error boundary |
| 10 | Help and Documentation | 1/4 | Only "Ajuda" in the footer, and it's a dead `href="#"` |
| **Total** | | **18/40** | **Poor** — real UX debt concentrated in unfinished interactions and missing edge-case handling |

## Anti-Patterns Verdict

**Verdict: yes, this would read as AI-assisted/unfinished within seconds** — not from surface aesthetic tropes (the color/typography discipline is actually solid), but from non-functional primary interactions, the strongest "nobody wired this up" tell there is.

**LLM assessment**: 7 dead interactive elements on a single entry-point page: the hero's only CTA (`hero-banner.tsx:27`, no `onClick`/`href`), both promo-row CTAs (`promo-row.tsx:70`), all three "Ver todos/Ver mais" links (`page.tsx:39,46,56`, all `href="#"`), and all four footer links (`home-footer.tsx`, all `href="#"`). Several of these are the page's advertised primary action. Separately, the hero's stat row (`+120k`, `12x`, `48h` in big-number/small-label tiles, `hero-banner.tsx:33-45`) is a direct hit on the impeccable skill's banned **hero-metric template**, regardless of the on-brand copy — the structure itself is the tell. What the page gets right: no gradient text, no side-stripe borders, no glassmorphism, no uppercase-tracked eyebrows, no numbered section markers, and the repeated product-card grid is *not* a violation here — dense uniform grids are the correct convention for a marketplace register.

**Deterministic scan**: `detect.mjs` against `src/app/page.tsx` + `src/app/(home)/_components` exited 2 with 7 findings: 1 `gray-on-color` (`hero-banner.tsx:27`, `text-zinc-900` on the yellow CTA) and 6 `design-system-font-size` (5× 11px, 1× 9px at `navbar.tsx:40`). No gradient-text, banned-pattern, or missing-`alt` findings — confirming the LLM's manual read. Manual grep cross-check found: 4 hardcoded `#FFE600` hex literals bypassing `var(--color-brand)` (`hero-banner.tsx` ×3, `section-header.tsx`), all `next/image` usages correctly have `alt`, and **zero** `focus:`/`focus-visible:` classes anywhere in the entire `(home)/_components` directory across 15+ interactive elements.

**False positives resolved**: the `gray-on-color` hit is a false positive — `text-zinc-900` (`#18181B`) on Market Yellow is DESIGN.md's own documented `button-primary` pairing (Signage Ink on Market Yellow), not undocumented gray text. 5 of the 6 font-size findings are a DESIGN.md documentation gap, not a code bug: the frontmatter only encodes `label: 10px`, but the prose explicitly ranges the Label tier "10–11px" — the 11px hits are within the documented range, just outside the strict machine-readable token. The one **real** outlier is `navbar.tsx:40` at 9px (the cart-badge count), which falls outside even the documented range.

**Browser evidence**: unavailable — no browser automation tool was exposed in this session, so no live overlay/screenshot evidence was collected. All findings above come from source reading and the deterministic CLI scan.

## Overall Impression

The visual system itself is disciplined and on-brand — palette restraint, consistent card/button shapes, no gradient/eyebrow AI tells. But the page is functionally unfinished: 7 of its calls-to-action go nowhere, three of four navbar icons are invisible to assistive tech, the two product grids render up to 200 cards with no pagination on an uncached route, and cards lose their visual separation from the page in the new light theme. The single biggest opportunity is closing the gap between "looks shippable" and "is shippable" — the craft is there in the components that got finished (see Strengths), it just hasn't reached the CTAs, nav labels, and edge-case states yet.

## What's Working

1. **`favorite-button.tsx`** — optimistic UI update with rollback on failed request, an `isPending` guard against double-submits, and a clean redirect to `/login` for unauthenticated users instead of failing silently. This is the state-coverage bar the rest of the page should be held to.
2. **`product-card.tsx`** — a fixed `h-[18px]` badge slot (present or not) and a fixed 2-line title clamp keep the dense grid visually stable with no layout shift. A real craft detail, not an accident.
3. **Theme token discipline** — near-universal `var(--color-*)` usage across `product-card.tsx`, `departments-grid.tsx`, and `navbar.tsx` correctly routes through the six adaptive custom properties rather than hardcoded grays, matching DESIGN.md's Canvas/Ink Inversion Rule. The surface-card bug below is the exception, not the norm.

## Priority Issues

**[P0] All of the homepage's primary calls-to-action are non-functional**
- **What**: the hero CTA (`hero-banner.tsx:27`, "Ver todas as ofertas") and both promo-row CTAs (`promo-row.tsx:70`) are `<button>` elements with no `onClick` or `href`. All three "Ver todos/Ver mais" section links (`page.tsx:39,46,56`) and all four footer links (`home-footer.tsx`) point to `href="#"`.
- **Why it matters**: the highest-visual-weight element on the page — the big yellow hero button, the first thing a visitor's eye lands on — does nothing when clicked, with zero feedback. For a page whose whole job is building enough trust to "hand over a credit card" (PRODUCT.md), the peak-attention moment is also where trust breaks first.
- **Fix**: wire the hero and promo CTAs to real destinations (deals listing, category filter, Full-shipping filter), or visually demote them until the destination exists. Point "Ver todos/Ver mais" at real filtered listing routes.
- **Suggested command**: `/impeccable harden`

**[P0] Three of four navbar icon links have no accessible name**
- **What**: `navbar.tsx:103-133` — the request-icon link has no text and no `aria-label`; the Favoritos link stacks a `ti-heart` glyph *and* `icon-favorite.png` with no caption on either; the cart link is icon-only. All `<Image>` icons use `alt="" aria-hidden="true"`, so a screen reader announces nothing for any of the three.
- **Why it matters**: this is a verifiable accessible-name failure, not a style nitpick — it also directly contradicts DESIGN.md's own documented navbar pattern ("icon + 11px label"), which the fourth link (`UserButton`) follows correctly. A keyboard/screen-reader user cannot identify what three of the four nav actions do.
- **Fix**: add the same visible text label the account link already has, or an `aria-label` where the icon must stay label-less; remove the duplicate favorite icon so only one renders.
- **Suggested command**: `/impeccable harden`

**[P1] Unbounded, unpaginated product grid on an uncached route**
- **What**: `page.tsx` fetches `getBestsellers(100)` and `getRecommended(100)`; `products-section.tsx:23-24` maps the *entire* array with no `.slice()` or pagination. The route is `export const dynamic = 'force-dynamic'` (`page.tsx:1`), so there's no caching on any of it.
- **Why it matters**: up to 200 product cards render flat with zero chunking or progressive disclosure — deep into cognitive-overload territory (the working-memory checklist's "8+ = overloaded" zone) — and every visit re-fetches and re-renders all of it from scratch. It also makes the dead "Ver todos" links doubly confusing: there's nothing left to reveal.
- **Fix**: cap each section to a curated preview (8-10 cards), wire "Ver todos" to a real filtered listing route, replace `force-dynamic` with `revalidate`/`unstable_cache` on the catalog reads.
- **Suggested command**: `/impeccable distill`

**[P1] Product cards lose visual separation from the page in light mode**
- **What**: `globals.css` — `.light { --color-bg-primary: #ffffff; --color-surface-card: #ffffff; }` are identical values, even though DESIGN.md documents Cloud Grey (`#F4F4F5`) for card backgrounds, and the dark theme gets this right (`#18181b` canvas vs `#27272a` card, correctly distinct).
- **Why it matters**: every product card and department tile now relies on a single 1px `#D4D4D8` border as its *only* separation from the page — this was a latent bug in the light-theme tokens (present even before the recent dark→light default switch) that only became consequential once light became the active theme. It undercuts the exact fast-scan-and-compare task a dense marketplace grid exists for.
- **Fix**: set `.light { --color-surface-card: #f4f4f5; }` to match `--color-bg-secondary` and the documented Cloud Grey token.
- **Suggested command**: `/impeccable audit`

**[P1] No intentional focus styling anywhere on the home page**
- **What**: a grep across every file in `src/app/(home)/_components` found zero `focus:`/`focus-visible:` Tailwind classes on any of the 15+ interactive elements (buttons, links, the favorite toggle). Two search inputs even set `outline-none` with only one of the two compensated by a `focus-within:` ring on its wrapper.
- **Why it matters**: keyboard and screen-reader users are left with whatever the browser's unstyled default focus ring looks like — inconsistent across elements, not brand-matched, and actively suppressed on the `outline-none` inputs with no replacement on the navbar's search fallback. This is the kind of gap that shows up immediately for a keyboard-only user and never for a mouse user, which is exactly why it goes unnoticed.
- **Fix**: add a consistent `focus-visible:ring-2 focus-visible:ring-[var(--color-brand)]`-style treatment across nav links, CTAs, and the favorite toggle; add a `focus-within:` ring to the search fallback's wrapper to match the live search form.
- **Suggested command**: `/impeccable audit`

## Persona Red Flags

**Jordan (First-Timer)**
- Clicks the big yellow "Ver todas as ofertas" hero button expecting the promised 60%-off deals — nothing happens, no navigation, no error.
- Hovers/taps the unlabeled request icon in the navbar — nothing on the page tells her what it is.
- Looks at the Favoritos nav item and sees two overlapping heart icons with no caption — reads like a rendering bug, not a feature.

**Riley (Stress Tester)**
- If `getDepartments()`/`getBestsellers()` return `[]` (empty category, deploy hiccup), the sections render *only* their header over blank space — no "nothing here yet" messaging, despite the product register's own convention of taught empty states.
- No `try/catch` around the homepage's `Promise.all([...])` and no `error.tsx` under `(home)` — any single service failure crashes the whole homepage to Next's default, off-brand error page.
- Clicks "Ver todos" on Mais vendidos expecting more than what's shown — everything (up to 100 items) is already rendered flat, and the link goes to `#` anyway.

**Casey (Mobile)**
- Every primary action (account, cart, favorites) sits in the top navbar row — out of thumb reach on a one-handed phone session.
- `force-dynamic` with no `loading.tsx` means a slow-connection visit gets a blank flash while three uncached network calls resolve, with no skeleton in between.
- Scrolling up to 200 unpaginated cards with images on a slow connection is exactly the kind of session Casey abandons.

**Sam (Accessibility-Dependent)** — *elevated by the zero-focus-style finding above*
- Tabbing through the homepage produces no consistent, brand-matched focus indicator on any of the 15+ interactive elements — whatever appears depends entirely on unstyled browser defaults.
- The three unlabeled navbar icons (request, favorites, cart) announce nothing meaningful to a screen reader.

**Marina — the Comparison-Shopping Buyer** *(project-specific, derived from PRODUCT.md: "buyers... comparing options quickly, trusting the price and seller shown")*
- **Profile**: opens the homepage to scan many similar products fast and compare price/rating/shipping before clicking in.
- **Red flags**: the surface-card/bg-primary color collision means her scan-and-compare grid has almost no visual separation between cards and page, undermining the exact fast-scanning task the grid exists for; neither product grid offers sort/filter from the entry point, and the "see more" links that should deepen her comparison go nowhere.

## Minor Observations

- `#FFE600` is hardcoded as a literal hex in `hero-banner.tsx` (×3) and `section-header.tsx` instead of `var(--color-brand)` — works today only because the values happen to coincide.
- `favorite-button.tsx` uses the raw CSS keyword `red` (`#FF0000`) for the heart icon instead of the palette's Alert Red (`#EF4444`) or a token — off-palette and not in DESIGN.md's swatch list.
- `hero-banner.tsx` hardcodes a mid-headline `<br/>` — brittle across breakpoints and any future copy change.
- `departments-grid.tsx` hover only changes border color; `product-card.tsx` hover gets the full shadow-lift treatment. Two similarly-clickable card types on the same page get different-strength affordances.
- `Subnav` is fully built and imported but commented out at `page.tsx:33` — dead code sitting in the composition; wire it back in or remove it.
- DESIGN.md's frontmatter (`label: 10px`) and prose ("10–11px") disagree with each other — worth reconciling so the detector's tolerance matches the documented range.
- Footer institutional links (Privacidade/Termos/Ajuda/Vender) are all `href="#"` — lower severity than the hero/promo CTAs since these pages plausibly don't exist yet, but still worth tracking.

## Questions to Consider

- "Ver todos"/"Ver mais" appears four times on this page and none of them go anywhere — what's a buyer supposed to do when they want more than what's already on screen?
- If the homepage already renders up to 200 product cards unpaginated, what is "Ver todos" even promising?
- Given PRODUCT.md's goal of feeling "trustworthy enough to hand over a credit card," does a hero button and two promo CTAs that do literally nothing on click undermine that more than any color or spacing choice could?
