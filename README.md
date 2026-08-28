# Noor Dental — clinic landing page

A demo landing page for a family dental clinic, built as a template for local
service businesses. Single page, mobile-first, WhatsApp-driven booking.

**Noor Dental is not a real clinic.** Every name, price, review and phone number
on this page is placeholder content written for demonstration.

## Stack

- React 19 + Vite
- Tailwind CSS v4 (configured in `src/index.css`, no config file)
- [Motion](https://motion.dev) for animation

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
```

## Reskinning this for a real client

Almost everything a client changes lives in two files.

**`src/lib/clinic.js`** — name, WhatsApp number, phone, email, address, Maps
link and opening hours. The WhatsApp number must be in international format with
no `+` or spaces (e.g. `923001234567`).

**`src/index.css`** — the `@theme` block holds the entire palette. Change
`--color-deep-*` for the brand and `--color-coral-*` for the booking action, and
the whole page follows.

Section copy (treatments, fees, dentists, reviews, FAQ) sits at the top of each
file in `src/sections/` as a plain array. Replace the placeholder illustrations
in `Hero.jsx` and `Team.jsx` with real photographs before launch.

## Structure

```
src/
  lib/clinic.js         all client-specific values
  lib/motion.js         shared spring + stagger variants
  components/Reveal.jsx scroll-reveal wrapper used by every section
  components/StickyCta   mobile booking bar
  sections/             one file per page section, composed in App.jsx
```

## Notes

- Every animation respects `prefers-reduced-motion`.
- No horizontal scroll at 360px.
- No analytics, no cookies, no form backend — the contact path is a WhatsApp
  deep link, so nothing is stored.
