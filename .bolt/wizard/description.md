## description

The user's description is the main spec. This one-page site already works end to end (menu, buttons,
contact form saving to `leads`); make it about the user's business in the order below. Almost
everything is content in `src/config/site.ts` — change code only for a section the template does not
have.

### 1. Read the description for these signals

| The user says… | Change |
|---|---|
| The business name, what it does, for whom | `SITE` (name, title, description) and `HERO` (title = the main benefit, subtitle = for whom); index.html `<title>` / description = SITE.title / SITE.description |
| Email, phone, address | `SITE.email`, `SITE.phone` (used by contact and footer); an address → recipe C |
| What they offer (3–6 things) | `FEATURES` (two cards: the main offer + one more) and `ABOUT` (a paragraph + two points; icons from the list in site.ts) |
| Prices / packages | `PRICING.plans` (any number; one `popular`; `period` e.g. "/mo", "/session", "" for one-off) |
| No prices online ("on request", a restaurant, a shop) | Remove `<Pricing />` from src/App.tsx and its NAV link |
| Numbers they are proud of (years, clients, ratings) | `STATS.items`; none given → remove `<Stats />` |
| A rating ("4.8 on Google") | `HERO.rating`; none given → `rating: null` |
| Partners / clients to name | `PARTNERS.names`; none → `names: []` (the strip hides) |
| Customer quotes | `TESTIMONIALS.items` (made-up but plausible if none given; never real people) |
| Questions customers ask | `FAQ.items` (4–6, answered from the description) |
| Bookings, appointments, reservations, quotes | Recipe A |
| Newsletter / waitlist | Recipe B |
| Opening hours, location | Recipe C |
| A menu, services list or price list | Recipe D |
| The team | Recipe E |
| A gallery / portfolio | Recipe F |
| Social media | Recipe G |

Photos: Unsplash URLs that fit the business (hero, the two feature cards, the first quote card); keep
the `?q=80&w=…&auto=format&fit=crop` parameters and write a real `alt`.

### 2. Order of work
1. `src/config/site.ts` — every block, top to bottom; links only to ids that exist, `mailto:`, `tel:`
   or `https://`.
2. `src/App.tsx` — remove sections the business does not need (and their NAV / footer links); keep
   Hero, Contact and Footer.
3. index.html title and description; the logo mark if the user has one.
4. The data action: the `leads` table (see the template instructions) with 3–5 sample rows.
5. Only then code, for missing sections, following the recipes.

### 3. Never change (the stable core)
- `src/lib/leads.ts` as the only way to save visitor details; the contact form's validation, states
  and `#contact` id.
- One `h1` (the hero); every new section heading is an `h2` with `font-heading`.
- Section ids used by links (`#features`, `#about`, `#pricing`, `#testimonials`, `#faq`, `#contact`);
  a new section gets its own id, `scroll-mt-24`, and a NAV link only if it matters.
- `src/theme.css` values and `src/prompify-settings.ts` (Prompify set them); no raw colours
  (colours.md); no wording in sections (src/config/site.ts).
- No login, sign-up, payments, other pages, other UI / animation libraries, other companies' logos.

### 4. Recipes for missing sections

New sections follow the house pattern: `<section id="…" className="scroll-mt-24 py-16 md:py-20">`
→ `<div className="mx-auto max-w-7xl px-6">` → `<h2 className="font-heading text-4xl tracking-tight
text-muted-foreground"><span className="text-foreground">Title.</span> Muted second line.</h2>`;
content in a new block in site.ts; add it to App.tsx.

**A. Booking / reservation / quote request**
- Extend the contact form rather than adding a second one: add fields to `Fields`, `EMPTY`, the form
  and `CONTACT.form` (e.g. preferred date `<input type="date">`, time, number of people, service as a
  `<select>` from a list in site.ts). `lib/leads.ts` is read-only and saves only name, email, phone,
  company, message and source, so write the extra answers at the start of `message`
  (e.g. "Date: 12 May · Time: 19:00 · People: 4 — <their message>").
- Retitle: CONTACT.title "Book a table", submit "Request booking", thanks "We will confirm by email".
- Mention in your reply: requests are not confirmed automatically; the business confirms by hand.

**B. Newsletter / waitlist**
- A small form (email only) in the CTA section or the footer, calling
  `saveLead({ email, source: 'newsletter' })`, with the same validation / thank-you pattern as
  contact.tsx; texts in a `NEWSLETTER` block in site.ts.

**C. Opening hours and location**
- An `HOURS` block (`{ day, time }[]`, e.g. "Mon–Fri", "8:00–18:00"; "Closed") and an `ADDRESS`
  (lines + a Google Maps search link `https://www.google.com/maps/search/?api=1&query=…`).
- Show them in the contact section's left column (under email / phone) or as their own section
  (`id="visit"`). No embedded map iframe.

**D. Menu / services / price list**
- A `MENU` block: groups `{ name, items: { name, description, price }[] }[]`; a section
  `id="menu"` with groups in columns, item name + price on one line (`flex justify-between`),
  description muted. Replace Pricing with it when the business sells items, not plans.

**E. Team**
- A `TEAM` block `{ name, role, image }[]` (made-up names and Unsplash portraits unless the user
  gave real ones); a section `id="team"` with a grid of `rounded-xl` photos, name and role.

**F. Gallery / portfolio**
- A `GALLERY` block `{ src, alt }[]`; a section `id="work"` with a responsive grid
  (`grid gap-3 sm:grid-cols-2 lg:grid-cols-3`, images `aspect-[4/3] rounded-xl object-cover`).

**G. Social links**
- A `SOCIAL` list `{ label, href }[]` (full https URLs) as a footer group "Follow us" — text links,
  no brand logos.

### 5. Before finishing
- Every link goes somewhere (no `#`); every button leads to an action.
- No leftover Nestwise / family-budget wording, no placeholder prices or partners the user did not
  give (remove the section instead).
- The contact form still validates, saves (source set) and thanks; the `leads` table exists.
- Mention the limitations that apply: enquiries are stored in the leads table only (no email
  notification), no spam protection.
