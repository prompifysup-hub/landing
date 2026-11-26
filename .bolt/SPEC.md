# Landing template — function spec

The reference for what this template does, section by section, link by link. Every change to the
template must keep this spec true, and the test checklist at the end must pass before a change is
pushed. Kept in `.bolt/`, which Prompify does not import into the user's project (no token cost).

How each wizard answer changes the template is in `.bolt/wizard/` — see its README.

Based on Tailark "Dusk" blocks (MIT, see `LICENSE.md`), moved from Next.js to Vite. React 19 + Vite +
TypeScript + Tailwind 4 + shadcn/ui (button, card, accordion) + lucide icons + next-themes. No other
UI library.

---

## 1. Who uses it

| Role | Where | Signs in? |
|---|---|---|
| **Visitor** | The one page | No. Reads, scrolls, sends the contact form. |
| **Business owner** | Reads the enquiries in the `leads` table (Prompify's data view) | There is no admin screen in the site. |

The wizard's "Who uses it?" has no effect on the structure: a landing page is always public.

---

## 2. Sections (top to bottom, `src/App.tsx`)

Each section has an id; the menu, buttons and footer link to these ids and the page scrolls smoothly
(`scroll-mt-24` keeps headings clear of the fixed header).

| # | Section | File | id | What it shows / does |
|---|---|---|---|---|
| 1 | Header | sections/header.tsx | — | Fixed bar: logo (→ `#top`), menu Features / Pricing / Reviews / FAQ, **Contact us** button (→ `#contact`). Below 1024px: a menu button opens a full-screen menu; tapping a link or the logo closes it. |
| 2 | Hero | sections/hero.tsx | `top` (the `<main>`) | The page's only `h1` (headline + muted second line), **Contact us** (→ `#contact`) and **See what we offer** (→ `#features`), a large photo, a five-star rating line ("4.9 out of 5 from over 200 reviews"). |
| 3 | Partner strip | sections/logo-cloud.tsx | — | "Trusted by …" and partner names as text. |
| 4 | Photo features | sections/photo-features.tsx | `features` | Heading + two cards: a wide photo card with a short text, and a light card with a text and a photo. |
| 5 | Intro | sections/content.tsx | `about` | Heading on the left; a paragraph and two short points with icons on the right. |
| 6 | Stats | sections/stats.tsx | — | A large statement and three figures with labels. |
| 7 | Pricing | sections/pricing.tsx | `pricing` | Heading + three plans (name, who it is for, price per month, **Get Started** → `#contact`, a feature list); the middle plan is marked "Popular". |
| 8 | Testimonials | sections/testimonials.tsx | `testimonials` | Heading + two quotes (made-up customers: initials, name, role; the first card has a photo). |
| 9 | FAQs | sections/faqs.tsx | `faq` | Heading on the left; five questions in an accordion (one open at a time, click again to close); "Can't find what you're looking for? Contact our customer support team" (→ `#contact`). |
| 10 | Call to action | sections/call-to-action.tsx | — | A large line and **Get Started** (→ `#contact`). |
| 11 | Contact | sections/contact.tsx | `contact` | See 2.1. |
| 12 | Footer | sections/footer.tsx | — | Logo (→ `#top`), link groups Explore (#features, #pricing, #testimonials, #faq), Company (#about, #contact), Get in touch (mailto, tel), "© <year> <SITE_NAME>. All rights reserved." |

### 2.1 Contact form (sections/contact.tsx)
- Left: heading, the email (mailto link) and phone (tel link) from `CONTACT`.
- Right: Name (required), Email (required, must look like an email), Phone (optional), Message
  (required).
- **Send message**: checks the fields and shows a message under each wrong one ("Please enter your
  name.", "Please enter a valid email address.", "Please write a short message."); when all are valid
  the button reads "Sending…" and the form calls `saveLead({ name, email, phone, message, source:
  "contact form" })`.
- Saved: "Thank you! Your message is on its way." with **Send another message** (empty form again).
- Failed: "Sorry, your message could not be sent. Please try again or email us directly." under the
  form; the typed values stay.

### 2.2 Site identity
- `SITE_NAME` and the mark in `components/ui/logo.tsx` (used by header and footer).
- `index.html`: `<title>` and meta description.

---

## 3. Data

One table, only written by the contact form, through `src/lib/leads.ts` (POST to Prompify's data proxy,
configured by `/env-config.js`). Every row also has `id`, `created_at`, `updated_at`.

| leads | Type | Meaning |
|---|---|---|
| name | text | Visitor's name |
| email | text, required | Visitor's email |
| phone | text | Optional |
| company | text | Not asked by the default form (for forms that need it) |
| message | text | What they wrote |
| source | text | Which form sent it ("contact form"; e.g. "newsletter" for other forms) |

Outside Prompify (no `/env-config.js`) `saveLead` logs the lead to the console and reports success.

---

## 4. Rules

1. Every link goes somewhere: a section id that exists, `mailto:`, `tel:` or a full URL. No `#`.
2. Every call to action leads to the contact form unless the business gives another real target
   (booking link, phone).
3. No other companies' logos and no real people's names or photos (testimonials are made up or the
   business's own, with permission).
4. One `h1` (the hero); every other section heading is `h2`.
5. The form never loses what the visitor typed when sending fails.

---

## 5. Files that make up the look and the wording

| File | Holds |
|---|---|
| src/theme.css | The look placeholders, rewritten by Prompify: colours ("R G B") for the default mode (`:root, .dark`) and `.light`, font, `--font-size-base`, `--heading-weight`, `--letter-spacing`, `--card-padding` (cards use ×2), `--control-padding-x/y`, `--radius`, `--radius-button`, `--radius-badge`, shadows. Default = Dusk's dark look. |
| src/globals.css | Tailwind 4 mapping (`@theme inline`): shadcn names (`secondary` = neutral fill, `accent` = hover), `brand-secondary` (the brand's second colour: the side feature card, the first quote card), `highlight` / `highlight-strong` (the accent: the second quote card, "Popular", the stars, the thank-you tick), `font-heading`, radius scale; base styles. |
| src/prompify-settings.ts | `THEME_MODE` (light / dark) — the site always shows this mode (set by Prompify from the style). |
| src/components/ui/* | button (radius and size from the theme), card, accordion, logo. |
| src/config/site.ts | All content: SITE, NAV / NAV_BUTTON, HERO (rating can be null), PARTNERS (empty = hidden), FEATURES, ABOUT (icon names), STATS, PRICING (any number of plans, one popular), TESTIMONIALS, FAQ, CTA, CONTACT (form labels and messages), FOOTER. |

There is no light / dark switch. The photo testimonial keeps its photo; every interface colour comes
from the theme.

---

## 6. Known limitations

1. **No spam protection** on the contact form, and **no email notification**: enquiries are only
   stored in the `leads` table.
2. **No admin page** in the site to read or answer enquiries (use Prompify's data view).
3. **One page only**: no blog, no extra pages, no language switch.
4. **Placeholder content** (text, photos, prices, testimonials, partner names) must be replaced for
   the business; the stars line is a claim the business must be able to back.
5. **Photos load from Unsplash** (external URLs).
6. **One mode** (the style's); there is no light / dark switch.

---

## 7. Test checklist

Automated in `.bolt/test/flow-full.cjs` (18 checks): start the app with `npx vite --port 5196`, then
with `puppeteer-core` available run `node .bolt/test/flow-full.cjs http://localhost:5196 <prefix>`; it
ends with "all passed".

- [ ] No removed brand or real-person names visible; the map / uptime section is gone.
- [ ] Every link resolves (section id, mailto, tel or http).
- [ ] Menu Pricing / FAQ / Contact us and the hero's Contact us scroll to their sections.
- [ ] Contact: empty form shows three errors; a bad email is refused; a valid form shows the thank-you
      and calls saveLead; "Send another message" empties the form.
- [ ] An FAQ question opens; the page has exactly one `h1`.
- [ ] When saving fails, the error message shows and the typed values stay.
- [ ] Phone width: the menu opens and closes when a link is tapped.

**By hand:** with a generated light theme (e.g. Apple) the page reads well.

**Build:** `npx tsc -p tsconfig.json --noEmit` and `npx vite build` pass.
