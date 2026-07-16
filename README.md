# Crown & Fade — Concept Barber Website

> **Concept portfolio project.** Crown & Fade is a fictional premium barber
> brand created for this portfolio. It is not a real business — all prices,
> reviews, contact details and addresses are demonstration content.

**Sharp cuts. Clean confidence.** A dark, polished one-page website for a
fictional barbershop in Birmingham, UK, aimed at students and young
professionals aged 16–35.

## The business problem

Barbers sell visual proof. Clients want to see the work, scan prices in
seconds and book without friction. This site is built around those three
jobs:

1. **Show the cuts** — a nine-image gallery with a lightbox is the visual
   centrepiece.
2. **Display prices** — a scannable six-service menu with clear pricing and
   a student offer.
3. **Make booking easy** — the "Book Now" button is visible without
   scrolling on every screen size, and the booking form guides the user
   through service, barber, date and time.

## Features

- Fully responsive layout (mobile-first breakpoints at 420 / 760 / 900px)
- Sticky navigation with scroll-spy section highlighting
- Mobile hamburger menu with a permanently visible **Book Now** button
- Smooth scrolling with `scroll-padding` compensation for the sticky header
- Gallery lightbox with previous/next controls, keyboard navigation
  (arrow keys, Escape) and a focus trap
- Simulated booking form:
  - Service, barber, date, time, name, phone, email and notes
  - Time slots generated from opening hours (Mon–Fri 9–19, Sat 9–17,
    closed Sunday), past slots removed for same-day bookings, and a few
    slots marked unavailable to simulate a real booking sheet
  - Inline validation with per-field error messages and `aria-live` regions
  - Loading state on submit, then a clear "demonstration only" confirmation
- Accessible throughout: skip link, semantic landmarks, labelled controls,
  visible focus states, `prefers-reduced-motion` support
- SEO metadata and Open Graph / Twitter social-sharing preview tags

## Design decisions

- **Charcoal base, warm cream text, muted gold used sparingly** — premium
  and masculine without the generic "AI luxury" look (no gold gradients,
  glowing borders or glass effects).
- **Sora** for large, confident headings; **Inter** for clean body text.
- Gentle rounded corners, generous spacing, subtle hover lift on cards.
- All imagery is labelled SVG placeholder art. A live build would use the
  shop's own optimised WebP photography (`images/hero.webp`,
  `images/barber.webp`, `images/gallery/*.webp`) — the layout is already
  sized for 5:6 portrait gallery images.

## Structure

```
├── index.html        One-page site: nav, hero, services, gallery,
│                     about, reviews, booking, contact, footer
├── css/styles.css    Design system + responsive layout
├── js/main.js        Menu, scroll-spy, lightbox, booking form logic
└── images/           Labelled SVG placeholders (swap for WebP photos)
```

## Running it

No build step — open `index.html` in a browser, or serve it locally:

```
npx serve .
```

Deploys as a static site on Netlify, Vercel or GitHub Pages.

## Going live for a real client

- Replace placeholder art with real photography (optimised WebP)
- Swap the simulated form for Booksy, Fresha, Square Appointments or
  Calendly, depending on what the client already uses
- Replace fictional reviews with genuine Google reviews (with permission)
- Add the real address, phone number, Instagram and an embedded map
