# Wizard mapping files

How each wizard answer changes this template. One file per question. Prompify reads them while it
imports the template (they are never copied into the user's project) and adds only the parts that
match the user's answers to the AI's instructions:

| File | Sent to the AI | Covers |
|---|---|---|
| `description.md` | always | The backbone: how the user's description becomes the content in `src/config/site.ts`, which sections to keep, what must never change, and recipes for common requests (booking request, newsletter, opening hours, menu / services, team, gallery). |
| `colours.md` | when the user picked colours or a style | What Prompify already set in `src/theme.css` and where each colour shows. |
| `style.md` | `## all-styles` plus the section of each style picked (`## apple`, `## airbnb`…) | What Prompify already set (mode, type, spacing, shapes) and how to restyle the sections for that style. A style without a section here falls back to the full design file in Prompify. |
| `audience.md` | the section for the answer (`## team`, `## customers`, `## both`) | A landing page is public; what changes for an internal page or for customers. |

Section headings (`## <id>`) are how Prompify finds the parts to send, so keep them exactly.

What Prompify applies by itself, with no AI tokens: `src/theme.css` (colours for both modes, font,
base size, heading weight, letter spacing, card and control padding, radius, button and badge shape,
shadows) and `THEME_MODE` in `src/prompify-settings.ts` (the site shows the style's light or dark
mode).
