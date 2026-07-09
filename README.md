# Codemotion Robotics — One Page Website

A one-page marketing site for **Codemotion Robotics** (industrial robot
programming, PLC & HMI integration, and robot commissioning & testing),
built by adapting the MediCloud one-page template (Bootstrap 5 + Vite + SCSS)
to the company's own content, colors, and imagery.

## What's inside

- **Hero** — tagline, WhatsApp CTA, and an original SVG illustration of a
  robot arm welding a car-body panel.
- **Trusted By** — text-wordmark strip naming the OEMs referenced in the
  Major Projects section (Audi, Mahindra, Škoda, Ford, FIAT, TATA Motors).
- **Services** — Industrial Robot Programming, PLC & HMI Integration, Robot
  Commissioning & Testing.
- **Why Choose Us** — Proven Experience, Dedicated Resources, Cost-Effective
  Solutions, Quality & Reliability.
- **About** — company description with an original SVG illustration of an
  HMI/robot-status dashboard.
- **Major Projects** — 8 project case cards (client, scope, cell, duration).
- **Contact** — form (opens the visitor's email client — see note below) plus
  address, emails, phone, and a WhatsApp link.

## Getting started

```bash
npm install
npm run dev      # local dev server with hot reload
npm run build     # production build to ./dist
npm run preview   # preview the production build locally
```

## Editing content

| What | Where |
|---|---|
| Text, links, section order | `src/index.html` |
| Colors (primary orange / secondary navy) | `src/assets/scss/_variables.scss` |
| Logo mark, hero & about illustrations | `src/assets/images/*.svg` (hand-authored, edit directly) |
| Favicons | `src/assets/images/favicon_io/` (regenerate from `logo-mark.svg` if you change the logo) |
| Scroll animations | `src/assets/js/gsap.js` |
| Contact form behavior | `src/assets/js/contact-form.js` |

## About the contact form

This is a static template with no backend, so the form currently builds a
`mailto:` link from whatever the visitor typed and opens their email client.
For a normal "submit and we receive it" experience, wire `contact-form.js`
up to a form backend instead (e.g. Formspree, Netlify Forms, EmailJS, or a
custom API endpoint) and `POST` the `FormData` there.

## Content notes

A couple of things worth double-checking against your own records before
publishing:

- The **TATA Motors** project duration read "May 2028 – September 2019" on
  the source site; the start year has been corrected here to **2018**
  (2028 is in the future and after the listed end date), but please confirm
  the intended year.
- The **Ford Motor, South Africa** (door/hood line) and **FIAT, Ranjangaon**
  project entries had identical descriptions on the source site. Both are
  carried over as-is — worth checking whether one should have its own text.

## Credits & license

- Built by adapting **MediCloud**, design and code copyright
  [Codescandy](https://codescandy.com), distributed by
  [ThemeWagon](https://themewagon.com), licensed under MIT.
- Icons: [Tabler Icons](https://tabler.io/icons) (MIT).
