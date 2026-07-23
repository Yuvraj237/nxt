# Lorem Ipsum — Hotel Website (Next.js + Bootstrap + SCSS)

A 4-page marketing site for a fictional boutique heritage hotel, built with:

- **Next.js** (Pages Router)
- **Bootstrap 5** as the CSS framework, customized via **Sass/SCSS**
  (theme colors, fonts, and border-radius are overridden in
  `styles/_variables.scss` *before* Bootstrap is imported, so every
  Bootstrap component — buttons, navbar, cards, forms — inherits the
  hotel's brand)
- **Bootstrap Icons**

All room names, prices, staff, and copy are placeholder/dummy content.

## Pages

| Route        | File                  | Description                          |
|--------------|-----------------------|---------------------------------------|
| `/`          | `pages/index.js`      | Home — hero, highlights, stats, CTA   |
| `/about`     | `pages/about.js`      | About Us — story, timeline, team      |
| `/services`  | `pages/services.js`   | Services — rooms, dining, spa, events |
| `/contact`   | `pages/contact.js`    | Contact Us — form, hours, map slot    |

## Project structure

```
haveli-noor/
├── components/
│   ├── Layout.js       # <Head> + Navbar + Footer wrapper
│   ├── Navbar.js
│   ├── Footer.js
│   └── JaaliBand.js     # repeating lattice divider (signature motif)
├── pages/
│   ├── _app.js          # imports styles/globals.scss
│   ├── _document.js
│   ├── index.js
│   ├── about.js
│   ├── services.js
│   └── contact.js
├── styles/
│   ├── _variables.scss  # Bootstrap variable overrides (theme tokens)
│   └── globals.scss     # fonts + Bootstrap import + custom styles
├── next.config.js
└── package.json
```

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Notes

- Images are placeholder photos from **Picsum** (`picsum.photos`), loaded
  at runtime — swap the URLs in each page for real hotel photography
  whenever you have it. `next.config.js` already whitelists the domain
  for `next/image`.
- The contact form is UI-only (no backend). `handleSubmit` in
  `pages/contact.js` is the place to wire up an API route or a form
  service.
- The map on the Contact page is a placeholder block — drop in a Google
  Maps `<iframe>` embed (or a React map library) once you have a real
  address/API key.
- Theme colors, fonts, and radii live in one place:
  `styles/_variables.scss`. Change them there and every Bootstrap
  component updates automatically.
