## colours

The user's palette is ALREADY applied: Prompify rewrote `src/theme.css` from it (the chosen mode on
`:root`, the other mode in `.light` / `.dark`) and set `THEME_MODE`. Do not edit that file's colour
values and do not add colours anywhere else.

How the palette was mapped (for reference):

| Wizard colour | Theme variables → Tailwind classes | Where it shows on the page |
|---|---|---|
| Primary | `--primary` → `bg-primary` / `text-primary-foreground`, `text-primary`, `ring-ring` | The main buttons (Contact us, Get started, Send message, the popular plan's button), links, the logo mark, focus rings |
| Secondary | `--secondary` → `bg-brand-secondary` / `text-brand-secondary-foreground`; also lightly tints page, cards, muted fills and borders | The side feature card and the first quote card (filled bands of the colour) |
| Accent | `--accent` → `bg-highlight` / `text-highlight-foreground`; `--accent-strong` → `text-highlight-strong`, `fill-highlight-strong` | The second quote card, the "Popular" label; the rating stars and the thank-you tick |
| (from the style) | `--foreground`, `--muted-foreground` → `text-foreground`, `text-muted-foreground` | Headings and body text (the muted second line of every heading) |
| (fixed meaning) | `--destructive` → `text-destructive` | Form errors |

shadcn names keep their meaning: `bg-secondary` is the NEUTRAL button fill and `bg-accent` the subtle
hover — the brand colours are `brand-secondary` and `highlight`.

Rules:
- Balance the three colours: primary for the main action of each section, `brand-secondary` for
  bands and feature cards (a new section's background band, a highlighted card), `highlight` for
  small accents (labels, badges, icons, one standout card). Do not make everything primary.
- Use only theme classes: `bg-background`, `bg-card`, `bg-muted`, `border-border`, `text-foreground`,
  `text-muted-foreground`, the pairs above; opacity works (`bg-primary/10`, `text-brand-secondary-foreground/75`).
  Never raw Tailwind colours (`bg-zinc-900`, `text-emerald-500`, `bg-white`) or hex / rgb values.
- Text on a filled colour uses its pair: `bg-highlight` → `text-highlight-foreground`.
- Photos keep their own colours; put text on photos only with a scrim (`bg-background/60`) or on the
  card colour, never directly on a busy photo.
- If a genuinely new colour role is needed (rare), add a variable to EVERY colour block in
  `src/theme.css` and a `--color-…` line in the `@theme inline` block of `src/globals.css`.
