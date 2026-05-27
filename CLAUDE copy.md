# CLAUDE.md — Instructions for Claude Code

You are helping a developer implement the **Thiên Nga Store** e-commerce design in their codebase. This folder is the design handoff bundle.

## Read in this order

1. `README.md` — overview, brand, what's in the bundle
2. `IMPLEMENTATION_GUIDE.md` — design tokens, components, content rules
3. `SCREENS.md` — every screen broken down with layout + blocks
4. `source/` — reference HTML/JSX prototypes (DO NOT copy directly into production — see below)

## Rules

1. **The `source/` files are design references, not production code.**
   - They use inline React + Babel + custom design canvas — none of that should ship.
   - Recreate the designs using the codebase's existing patterns (Next.js components, TypeScript, Tailwind/CSS-modules, etc.) — not these JSX files verbatim.
   - The starter components (`design-canvas.jsx`, `tweaks-panel.jsx`) are dev tooling — IGNORE them.

2. **Honor the design tokens exactly.**
   - All hex colors, font sizes, paddings in `IMPLEMENTATION_GUIDE.md` are final.
   - If asked to deviate ("make this blue", "bigger button"), confirm with the user before changing the token system.

3. **Match the typography hierarchy.**
   - Big titles ARE italic Cormorant Garamond — this is intentional editorial fashion style, not a typo.
   - Eyebrow text is ALWAYS uppercase + wide letter-spacing.
   - Buttons text is ALWAYS uppercase + 0.08em letter-spacing.

4. **Sharp corners are correct.**
   - Border radius 2px on buttons/inputs, 0px on cards — this is premium editorial style.
   - Do not add rounded corners "for nicer look" — it breaks the aesthetic.

5. **Vietnamese first.**
   - All UI copy is in Vietnamese. Sample copy in `IMPLEMENTATION_GUIDE.md § 4`.
   - When generating new copy, match the tone: sang trọng, tinh tế, ấm áp. Avoid English when a beautiful Vietnamese word exists.

6. **Mobile is part of the design, not an afterthought.**
   - 5 mobile screens are fully specified in `SCREENS.md` (M01-M05).
   - Sticky bottom CTAs on PDP/Cart/Checkout are critical for mobile commerce.

7. **Image placeholders.**
   - Mocks use Unsplash URLs. These are placeholders only — the real implementation needs real product photography.
   - Until real photos arrive, keep the Unsplash URLs working OR use solid `var(--tn-accent-soft)` blocks. Do NOT generate AI imagery without asking.

## Recommended starting order

1. Set up tokens (colors + fonts + spacing) as Tailwind theme extension or CSS variables
2. Build atoms: Button, Input, Badge, Stars, Icon
3. Build ProductCard (the most-reused component)
4. Build Header + Footer
5. Build pages in order: Homepage → PDP → Category → Cart → Checkout → Account → Wishlist → Search
6. Add mobile-specific overrides
7. Wire up data (cart state, auth, payment)

## Questions to ask the user before coding

If not specified yet:

- "What framework is the codebase using? (Next.js? Hydrogen? Custom?)"
- "Headless commerce backend? (Shopify? Medusa? Saleor? Custom API?)"
- "Payment provider? (Stripe? VNPay? MoMo? ZaloPay?)"
- "Image CDN? (Shopify? Cloudinary? Cloudflare Images?)"
- "Auth provider? (NextAuth? Clerk? Custom?)"

Don't write code until at least the framework + commerce backend are decided — they shape everything else.

## When in doubt

- Re-open `source/Thien Nga Store.html` in a browser to see the exact pixels
- The design canvas there has a Tweaks panel to swap palettes (Champagne / Noir / Rose / Sage) — these are real options the user might pick
- All 4 palettes must work — don't hardcode champagne values
