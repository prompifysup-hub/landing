## all-styles

The chosen style's numbers are ALREADY applied by Prompify: `THEME_MODE` (light or dark) and, in
`src/theme.css`, the font, base text size (every rem size scales with it), heading weight
(`font-heading` on every section heading), letter spacing, card padding (cards use twice it), button
and field padding / height, corner radius (`rounded-lg / xl / 2xl` follow `--radius`), button shape
(`--radius-button`), badge shape and shadows. Do not edit those values.

Your job is what variables cannot express: the character of the style. Work in this order and stop
when the page clearly feels like the style:
1. Shared pieces: `src/components/ui/button.tsx` (variants: default, outline, ghost, link),
   `card.tsx` (ring, shadow), and the form fields' `inputClass` in `src/sections/contact.tsx`.
2. The frame: `src/sections/header.tsx` (bar background, blur, border, menu links),
   `src/sections/footer.tsx`.
3. The hero `src/sections/hero.tsx`: heading size / tracking / alignment, the photo's shape and mask,
   spacing.
4. The sections (`photo-features`, `content`, `stats`, `pricing`, `testimonials`, `faqs`,
   `call-to-action`, `contact`): vertical spacing (`py-16 md:py-20`), heading sizes, card shapes,
   borders and dividers.

Keep: every section's content and links (src/config/site.ts), the order in App.tsx, the contact
form's behaviour, the one-`h1` rule, Tailwind + shadcn (no other UI or animation library). Use only
theme classes for colour (see colours.md). Read-only, do not edit: `components/ui/accordion.tsx`,
`components/link.tsx`, `components/image.tsx`, `components/theme-provider.tsx`, `lib/leads.ts`,
`lib/utils.ts`.

Current look (for orientation):
- Header: fixed, `bg-background`, `py-5`, menu `text-sm text-muted-foreground`, a small pill button.
- Headings: `font-heading text-4xl tracking-tight` (stats / about / pricing `lg:text-5xl`, CTA
  `text-5xl xl:text-6xl`), a `text-muted-foreground` second line.
- Sections: `max-w-7xl px-6`, `py-16 md:py-20`; hero `pt-40 md:pt-56`.
- Cards: `rounded-xl ring ring-foreground/6.5 shadow`; quote cards `rounded-xl` filled with
  brand-secondary / highlight.
- Buttons: pill, default filled primary, outline `bg-foreground/5 ring-1 ring-foreground/10`.
- Pricing: one bordered grid, the popular plan on `bg-card shadow-xl`.
- FAQ: dashed dividers. Contact: form on a `bg-card border rounded-xl` card.

## apple

Calm, airy, premium.
- Header: `bg-background/80 backdrop-blur-xl` with a hairline bottom border.
- Hero: heading `text-5xl md:text-6xl tracking-tight`, more space above and below (`pt-48 md:pt-64`);
  the photo `rounded-3xl` without the side masks.
- Sections: `py-24 md:py-32`; headings `text-5xl tracking-tight`.
- Cards: no ring, `shadow-card`, `rounded-3xl`; quote cards `rounded-3xl`.
- Buttons: pill (already); outline → `bg-muted text-primary ring-0`.
- Fields: `bg-muted border-transparent rounded-xl`, focus `ring-4 ring-primary/20`.
- Pricing: separate cards with gaps (`gap-6`, each `rounded-3xl bg-card shadow-card`) instead of one grid.

## airbnb

Warm, friendly, rounded.
- Cards and quote cards: `rounded-2xl shadow-card` (layered shadow already set); hover lift
  `transition hover:-translate-y-0.5`.
- Buttons: default `font-semibold`; outline → `bg-transparent ring-1 ring-foreground/20 hover:ring-foreground`.
- Hero photo `rounded-2xl`; headings `font-heading` (already semibold) without the muted second line
  being too faint (`text-foreground/60`).
- Pricing: separate `rounded-2xl` cards; the popular one with a `ring-2 ring-primary`.
- Fields: visible border, focus `border-foreground ring-1 ring-foreground`.

## stripe

Precise, refined, trustworthy.
- Header: `border-b` hairline, compact `py-4`.
- Cards: `rounded-lg border shadow-card`, no ring.
- Buttons: default adds `shadow-sm`; outline `bg-card border`.
- Headings `tracking-tight`; stats and prices `tabular-nums`.
- Pricing: one bordered grid (keep), dividers hairline.
- Fields: `bg-card border`, focus `border-primary ring-2 ring-primary/20`.

## notion

Quiet, document-like.
- No shadows: cards `border` only; quote cards keep their colour but no ring.
- Hero: left-aligned heading (`text-left`, `max-w-3xl`), photo below with `rounded-lg border`.
- Buttons: default small and solid (`size="default"` everywhere); outline → ghost with a border.
- Sections `py-20`, generous line height in paragraphs (`leading-relaxed`).
- Pricing and FAQ: plain dividers (`border-t`), no card backgrounds.

## linear

Dense, precise, dark.
- Header: `bg-background/70 backdrop-blur border-b border-border`, `py-4`.
- Hero: heading `text-5xl tracking-tight` with a subtle gradient text (`bg-gradient-to-b
  from-foreground to-foreground/60 bg-clip-text text-transparent`).
- Cards: `rounded-xl border border-border bg-card`, inner highlight `ring-1 ring-foreground/5`.
- Sections `py-20`; paragraphs `text-base`.
- Buttons: smaller (`size="sm"` in the header and cards); outline `bg-foreground/[0.04]`.
- Pricing: separate bordered cards; FAQ dividers `border-border`.

## figma

Playful and bold.
- Headings bigger and bolder (`text-5xl md:text-6xl`); the muted second line in `text-highlight-strong`.
- Cards `rounded-3xl`; quote cards `rounded-3xl` with a 2px border in their text colour at 20%.
- Buttons: pill (already); outline `ring-2 ring-foreground`.
- Stats: each figure in its own `rounded-3xl bg-brand-secondary text-brand-secondary-foreground p-6` tile.

## spotify

Bold, dense, dark.
- Headings `font-bold` (override `font-heading`) and large (`text-5xl`).
- Cards: no ring, `bg-card rounded-lg`, hover `hover:bg-muted`.
- Buttons: pill (already), default `font-bold`, a touch larger (`size="lg"` for main actions).
- Pricing: separate cards; the popular one `bg-brand-secondary text-brand-secondary-foreground`.

## framer

Cinematic, dark, motion-forward.
- Hero heading `text-6xl tracking-tighter`; sections `py-28`.
- Cards and quote cards `rounded-2xl border border-border`.
- Buttons: pill (already); outline frosted `bg-foreground/10 ring-0 backdrop-blur`.
- Motion: cards and buttons `transition-transform duration-300 hover:scale-[1.02]` (CSS only, no
  animation library).

## raycast

A precision instrument.
- Cards: `rounded-xl border border-border` with the inset highlight shadow (already set).
- Buttons: hover `hover:opacity-90`; outline `bg-foreground/[0.03] border`.
- Small labels (the "Popular" badge, plan names) as keyboard keys: `border border-border bg-muted
  px-2 py-0.5 rounded-md font-medium`.
- Compact sections `py-16`.

## supabase

A developer tool.
- Cards `rounded-md border`, no shadow.
- Buttons: default pill (already); outline pill `ring-1 ring-border hover:ring-foreground/40`.
- Prices, stats and the contact details in `font-mono`.
- The "Popular" label: `border border-primary/40 bg-primary/10 text-primary`.
