# Product

## Register

product

## Platform

web

## Users

Primary: buyers browsing and purchasing on the marketplace — searching, filtering by category, favoriting, comparing, and checking out. Their context is a typical online shopping session: comparing options quickly, trusting the price and seller shown, wanting friction-free checkout. Secondary: suppliers (`fornecedor`) managing their own coupons and listings, and admins managing coupons and the platform at large. Both secondary surfaces get real design attention, not just functional scaffolding — they follow the storefront in priority but should never feel like an afterthought.

## Product Purpose

Mercado Semilivre is a portfolio/learning project: a full marketplace clone modeled closely on Mercado Livre, built to demonstrate end-to-end product craft — browsing, cart, checkout, favorites, coupons, authentication, and both supplier and admin dashboards — on Next.js with a clean-architecture backend split. Success is a polished, technically impressive build that could pass for the real thing at every layer, not just the surface.

## Positioning

A faithful, well-crafted marketplace clone: it proves that a real-world, high-traffic e-commerce experience — storefront, checkout, seller tools, admin operations — can be replicated end-to-end with clean architecture and no shortcuts.

## Brand Personality

Playful, vibrant, energetic — leaning into the bold brand yellow (`#FFE600`) against a light, paper-white canvas by default (a dark mode ships as an optional toggle). The voice should feel approachable and high-energy rather than corporate, while still reading as a trustworthy place to hand over a credit card. Even operational surfaces (coupons, admin) should carry that same consumer energy rather than switching registers into generic backoffice tone.

## Anti-references

Generic SaaS/dashboard look. The admin and fornecedor areas manage coupons and listings, but they must not read like enterprise software — no flat gray tables-and-forms backoffice aesthetic. They're part of the same shopping-brand experience as the storefront.

## Design Principles

Faithful to the source, refined in execution: match the dense, trusted marketplace conventions shoppers already know from Mercado Livre, then polish every detail past what the reference actually does.

Buyer-first hierarchy: storefront flows (browse, product, cart, checkout) get first design attention; supplier and admin surfaces follow, but are never allowed to default to bare-bones dashboard treatment.

Consumer energy everywhere: the playful yellow/navy identity should show up in operational tools too, not just marketing surfaces — one brand, not two registers bolted together.

Craft is the point: since this is a portfolio piece, visible attention to detail — spacing, motion, empty/error states — carries as much weight as raw feature completeness.

## Accessibility & Inclusion

No hard requirements set by the user (learning project). Default to good practice — solid color contrast, keyboard navigation, `prefers-reduced-motion` support — without treating a specific WCAG level as a gate.
