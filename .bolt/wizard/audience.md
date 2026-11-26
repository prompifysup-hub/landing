## team

The page is for the user's own team or organisation (an internal launch page, a club, a team hub).
It stays a public one-page site — there is no login — so nothing confidential belongs on it.
- Content for members, not buyers: remove `Pricing` (and usually `LogoCloud` and `Stats`) from
  src/App.tsx; the hero's buttons point to what members need (contact, a document link, a sign-up).
- The contact form becomes "Ask the team" / "Join" (CONTACT texts in src/config/site.ts); it still
  saves to `leads` (use `source` to tell forms apart).
- Mention in your reply: anyone with the link can see the page.

## customers

The default: a public page that wins customers.
- Lead with the offer: HERO title = the main benefit, subtitle = who it is for; primary button = the
  action the business wants (contact, book, call — a `tel:` link is fine).
- Keep the contact form as the main conversion; add fields the business needs (recipe A for bookings).
- Social proof only if real or clearly illustrative: testimonials made up but plausible, the rating
  line only if the user gave one (else `rating: null`), partner names only if given (else `names: []`).

## both

A public page for customers that also serves the team (e.g. a studio that wants clients and new
staff).
- Build the customer page as in `customers`.
- Add what the team needs as a section or a footer group (e.g. "Careers" with a mailto link, or a
  second form with `source: 'careers'`), not a separate area.
