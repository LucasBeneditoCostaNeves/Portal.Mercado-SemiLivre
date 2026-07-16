---
name: Mercado Semilivre
description: A faithful, well-crafted marketplace clone — dense, light-first with an optional dark mode, signal-yellow accents.
colors:
  market-yellow: "#FFE600"
  semilivre-navy: "#2D3277"
  paper-white: "#FFFFFF"
  cloud-grey: "#F4F4F5"
  mist-grey: "#E4E4E7"
  hairline-grey: "#D4D4D8"
  carbon-ink: "#18181B"
  slate-zinc: "#52525B"
  faint-zinc: "#71717A"
  pure-white: "#FFFFFF"
  signage-ink: "#18181B"
  trust-green: "#34D399"
  deep-trust-green: "#022C22"
  alert-red: "#EF4444"
  default-amber: "#D97706"
typography:
  headline:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "normal"
  title:
    fontFamily: "Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "normal"
  body:
    fontFamily: "Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "Roboto, sans-serif"
    fontSize: "0.625rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.05em"
rounded:
  sm: "4px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  3xl: "24px"
  full: "9999px"
components:
  button-primary:
    backgroundColor: "{colors.market-yellow}"
    textColor: "{colors.signage-ink}"
    rounded: "{rounded.lg}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "#FACC15"
  button-secondary:
    backgroundColor: "{colors.cloud-grey}"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.xl}"
    padding: "14px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.mist-grey}"
  card-product:
    backgroundColor: "{colors.cloud-grey}"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.xl}"
    padding: "12px"
  input-text:
    backgroundColor: "{colors.cloud-grey}"
    textColor: "{colors.carbon-ink}"
    rounded: "{rounded.xl}"
    padding: "12px 16px"
  badge-oferta:
    backgroundColor: "{colors.market-yellow}"
    textColor: "{colors.signage-ink}"
    rounded: "{rounded.sm}"
    padding: "2px 6px"
  badge-novo:
    backgroundColor: "{colors.deep-trust-green}"
    textColor: "{colors.trust-green}"
    rounded: "{rounded.sm}"
    padding: "2px 6px"
---

# Design System: Mercado Semilivre

## 1. Overview

**Creative North Star: "Mercado Livre, Refined"**

Mercado Semilivre is a dense, product-register marketplace built on a **light, paper-white canvas** with market yellow (`#FFE600`) as its single loud signal color — this is, if anything, more faithful to the real Mercado Livre than a dark canvas ever was, since the reference itself is a light-dominant UI. A full dark mode ships alongside it (toggle in the navbar), reusing the exact same component vocabulary with an inverted neutral ramp, for users who prefer it. The system exists to prove a faithful, well-crafted clone can be built end-to-end: every screen, from storefront to checkout to supplier and admin tools, should read as confidently as the real thing, never like a student exercise or a bolted-together backoffice. Density and scanability win over open whitespace, because the job on every screen is comparing, deciding, and buying, not being persuaded by a pitch.

The system explicitly rejects the generic SaaS/dashboard look: the fornecedor and admin surfaces manage coupons and listings, but they share the same paper-and-yellow vocabulary as the storefront, not a flat gray enterprise-tool palette.

**Key Characteristics:**
- Paper-white canvas, one loud accent — market yellow used deliberately, never diluted into a gradient or paired with a second bright hue.
- Confident and tactile — cards lift on hover, buttons feel solid and clickable, never mushy or flat-only.
- Dense by design — compact padding and a tight type scale built for scanning many products fast, not for slow editorial reading.
- One voice across registers and both themes — storefront, checkout, supplier tools, and admin tools all speak the same visual language, light or dark.

## 2. Colors

The palette is deliberately narrow: one canvas family (light by default, with a dark alternate), one brand accent, one trust accent, and status colors used sparingly and only where they carry real meaning (price, shipping, errors).

### Primary
- **Market Yellow** (`#FFE600`): the single brand signal, identical in both themes. Used on the navbar, primary CTAs (hero "Ver todas as ofertas", cadastro banner), the OFERTA badge, focus rings on inputs, and progress indicators (step dots). Always paired with near-black text for contrast, never with white text.

### Secondary
- **Semilivre Navy** (`#2D3277`): the trust accent, identical in both themes. Used for the desktop cadastro/login marketing panel background, the checkout hero banner background, and selection states on light-surface components (selected address border, edit-icon hover). Reads as "considered and secure" against the yellow's "urgent and energetic."

### Neutral (light — default)
- **Paper White** (`#FFFFFF`): the base canvas (`--color-bg-primary`) for the whole app by default.
- **Cloud Grey** (`#F4F4F5`): card and form-field backgrounds (`--color-bg-secondary` / `--color-surface-card`) — one step off the canvas, where content sits.
- **Mist Grey** (`#E4E4E7`): elevated surfaces (`--color-bg-elevated`) — hover states, unfilled progress dots.
- **Hairline Grey** (`#D4D4D8`): default borders (`--color-border`) — dividers, card edges.
- **Carbon Ink** (`#18181B`): primary text (`--color-text-primary`).
- **Slate Zinc** (`#52525B`): secondary text (`--color-text-secondary`) — labels, subtitles, metadata.
- **Faint Zinc** (`#71717A`): tertiary text (`--color-text-tertiary`) — the dimmest text tier (icons, timestamps, uppercase micro-labels). Identical in both themes.

### Neutral (dark — optional, via navbar toggle)
The same six roles invert: canvas becomes `#18181B`, secondary surface `#27272A`, elevated surface `#3F3F46` (which also doubles as the border color in dark mode), primary text `#FFFFFF`, secondary text `#A1A1AA`. Tertiary text stays `#71717A` in both themes — it's the one neutral tuned to work against either canvas.

### Fixed (theme-independent)
- **Pure White** (`#FFFFFF`, `--color-white`): a handful of components render on solid white regardless of active theme — the navbar avatar circle, the checkout address cards, the coupon inputs. Doesn't flip with the toggle; see the Light-Surface Exception Rule.
- **Signage Ink** (`#18181B`, `--color-brand-black`): the ink color used specifically on yellow surfaces (navbar avatar initial, badge text). Shares a hex with Carbon Ink by coincidence, not by reference — it must stay fixed even when Carbon Ink flips to white in dark mode, since the yellow surface it sits on never changes.

### Status
- **Trust Green** (`#34D399`, emerald-400) / **Deep Trust Green** (`#022C22`, emerald-950): free shipping, installment copy, the NOVO badge, and "selected" affordances (radio fill).
- **Alert Red** (`#EF4444`, red-500): form errors and destructive actions (remove item, invalid field ring).
- **Default Amber** (`#D97706`, amber-600): the one "informational badge" color, reserved for "Endereço padrão" — don't reuse for anything else, or it stops meaning "default."

### Named Rules
**The One Yellow Rule.** Market Yellow is a signal, not a background. It fills small, deliberate shapes — buttons, badges, the navbar, progress dots — never a full section background outside the navbar itself. If yellow starts covering more than a UI chrome element or a CTA, it's being used as decoration, not signal.

**The Canvas/Ink Inversion Rule.** Exactly six neutral roles (canvas, surface, elevated surface, border, primary text, secondary text) swap values between light and dark; nothing else in the palette changes. If a new component needs a neutral color, it must be one of these six CSS custom properties, never a literal hex, or it will look correct in one theme and broken in the other.

**The Light-Surface Exception Rule.** Checkout's address cards, coupon inputs, and the navbar avatar circle render on Pure White regardless of the active theme — a deliberate, contained exception (payment-adjacent trust cue), not a pattern to spread elsewhere. In dark mode this reads as a genuine island of white against the near-black canvas; that contrast is intentional, not a bug.

## 3. Typography

**Body & Display Font:** Roboto (weights 400, 500, 700), with `sans-serif` fallback — a single family carries the whole system, no serif or mono pairing.

**Character:** Efficient and neutral. Roboto's geometric regularity keeps dense product grids and forms legible at small sizes without ever reaching for personality through the typeface itself — personality here comes from color and motion, not letterforms.

### Hierarchy
- **Headline** (500, 1.25–1.5rem / 20–24px, leading-snug): hero banner copy, cadastro/login step headings ("Vamos começar"). This system's ceiling — no larger display size exists anywhere in the app.
- **Title** (500, 1rem / 16px, leading-normal): section headers ("Ofertas do dia"), product page titles.
- **Body** (400–500, 0.875rem / 14px, leading-normal to relaxed): product card titles and prices, form labels, nav links — the workhorse size used more than any other.
- **Label** (600, 0.625–0.6875rem / 10–11px, uppercase, tracking-wide): functional micro-labels only — "RESUMO DA COMPRA", table headers in admin/fornecedor coupon lists, badge text. Never used as a decorative section eyebrow.

### Named Rules
**The One Workhorse Rule.** `text-sm` (14px) is the default for nearly everything readable — prices, titles, form inputs, nav. Reach for `text-xs` only for metadata (ratings, timestamps) and `headline` only for the 2-3 largest moments per screen.

## 4. Elevation

Flat at rest, lift on hover, in both themes. The system carries no ambient shadows on static surfaces — cards, buttons, and inputs sit flush against their surface color with only a 1px border for definition. Elevation exists exclusively as **feedback**: it appears when the user's cursor signals intent (hover) or when a component is actively selected, never as decoration on a resting element.

### Shadow Vocabulary
- **Hover lift** (`shadow-lg` + `-translate-y-1`): product cards on hover — the signature "this is clickable" cue.
- **Ambient chrome** (`shadow-md`): the navbar, sitting above scrolled content.
- **Contained** (`shadow-sm`): small circular controls (favorite button) and selected light-surface cards (address card) — a subtler lift for smaller or already-distinguished elements.

### Named Rules
**The Flat-by-Default Rule.** No card, button, or panel carries a shadow at rest. If a shadow is visible before the user does anything, remove it — depth is earned by interaction, not applied by default.

## 5. Components

### Buttons
- **Shape:** `rounded-lg` (8px) on brand CTAs, `rounded-xl` (12px) on full-width form buttons.
- **Primary (brand CTA):** Market Yellow background, Signage Ink text, medium weight, `hover:bg-yellow-400` — used for the single most important action on marketing-adjacent surfaces (hero, cadastro banner).
- **Secondary (form submit):** Cloud Grey background, Carbon Ink text (inverts to Charcoal Surface / white in dark mode), bold, full-width, `hover:bg-[Mist Grey]` — the default for form submissions where yellow would be too loud.
- **Disabled:** `opacity-50`, cursor disabled — applied to the secondary variant during pending form state.

### Badges
- **Shape:** `rounded` (4px), tight padding (`px-1.5 py-0.5`), `text-[10px]` medium weight.
- **OFERTA:** Market Yellow background, `zinc-900` text.
- **NOVO:** Deep Trust Green background, Trust Green text.
- **Endereço padrão:** outline-only, Default Amber border and text, `rounded-full` pill — the one badge that's a pill instead of a tight rectangle, reinforcing it's informational rather than a status flag.

### Cards / Containers
- **Corner Style:** `rounded-xl` (12px) — the dominant card radius across product cards, panels, and modals.
- **Background:** Cloud Grey, with a Hairline Grey border (1px) — inverts to Charcoal Surface / Raised Charcoal in dark mode.
- **Shadow Strategy:** flat at rest; `shadow-lg` + upward lift on hover (see Elevation).
- **Internal Padding:** `p-3` (12px) for dense grids (product cards), `p-5`–`p-8` for standalone panels (address cards, marketing panels).

### Inputs / Fields
- **Style:** Cloud Grey background, Hairline Grey border, `rounded-xl` (12px), `px-4 py-3` padding, Carbon Ink text with Slate Zinc placeholder.
- **Focus:** `ring-2` in Market Yellow with the border turned transparent — the accent's only recurring non-CTA use.
- **Error:** border and ring switch to Alert Red; helper text in a lighter red (`red-400`) below the field.
- **Light-surface variant:** a few checkout components (coupon field, cart summary coupon input) always render on Pure White with a Semilivre Navy focus ring, in both themes — the fixed exception noted in Colors.

### Navigation
- **Style:** Market Yellow header bar (`shadow-md`), max-width 1200px content, Semilivre Navy link text (`--color-brand-dark`), pill hover state (`hover:bg-black/10`). Identical in both themes — the navbar never changes with the toggle.
- **Icon links:** compact vertical stack (icon + 11px label), consistent `navLinkClass` across cart/favorites/account.
- **Theme toggle:** a compact pill switch in the navbar's action row — sun/moon icon, Market Yellow / Semilivre Navy track depending on state.
- **Mobile:** logo shrinks below 395px via a dedicated breakpoint; search bar wraps to its own row.

### Step Indicator (signature component)
A row of `h-1 w-10 rounded-full` segments — Market Yellow for completed/current steps, Mist Grey (Raised Charcoal in dark mode) for upcoming ones. Used across the cadastro wizard and checkout stepper as the one recurring "where am I" cue; keep it to this dot-segment form rather than introducing numbered badges elsewhere (see the numbered-eyebrow ban).

## 6. Do's and Don'ts

### Do:
- **Do** keep Market Yellow to small, deliberate shapes (buttons, badges, chrome, progress) — never a full-section background outside the navbar.
- **Do** treat `shadow-lg` + lift as the universal "this is interactive" cue on hover; keep every resting surface flat, in both themes.
- **Do** carry the paper-and-yellow vocabulary into fornecedor and admin screens exactly as used in the storefront — same card, button, and badge components, not a separate "backoffice" style.
- **Do** reserve uppercase tracked labels (`text-[10px] font-semibold tracking-wide uppercase`) for functional micro-copy (table headers, "RESUMO DA COMPRA") only.
- **Do** use the six theme-adaptive CSS custom properties (`--color-bg-primary`, `--color-bg-secondary`, `--color-bg-elevated`, `--color-border`, `--color-text-primary`, `--color-text-secondary`) for any new neutral surface or text, never a literal gray hex, so it stays correct in both themes.

### Don't:
- **Don't** ship a "generic SaaS/dashboard look" in admin or fornecedor areas — no flat gray tables-and-forms enterprise aesthetic (direct PRODUCT.md anti-reference).
- **Don't** add a tiny uppercase tracked eyebrow above every new section — the label style exists for functional micro-copy, not decorative section kickers.
- **Don't** introduce a second bright accent color alongside Market Yellow; Semilivre Navy is the only sanctioned second color, and it reads as "trust," not "urgency."
- **Don't** add ambient shadows to resting cards, buttons, or panels — depth is earned on hover/selection only, per the Flat-by-Default Rule.
- **Don't** hardcode a light-theme-only or dark-theme-only gray value on a new component; use the theme-adaptive tokens so it survives the toggle.
