# DexKor Opt-in Page — React + Tailwind CSS

A faithful React + Tailwind CSS conversion of the original DexKor "Scaling CX Playbook" opt-in landing page and thank-you (post-booking) page.

## Stack

- **React 18** + **Vite** — fast dev server, modern build pipeline
- **Tailwind CSS 3** — utility-first styling with a theme extended to match the original brand tokens (colors, fonts, animations)
- **React Router 6** — `/` for the opt-in page, `/thank-you` for the confirmation page

## Quick start

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # production build → dist/
npm run preview # preview the prod build locally
```

## Project structure

```
dexkor-react/
├── index.html                  # Vite entry HTML (loads Google Fonts)
├── tailwind.config.js          # Brand colors, fonts, custom keyframes
├── postcss.config.js
├── vite.config.js
├── public/
│   ├── favicon.png
│   └── scaling-Playbook.pdf    # Lead magnet (downloaded on form submit)
└── src/
    ├── main.jsx                # Router setup
    ├── index.css               # Tailwind directives + small custom layer
    ├── assets/
    │   └── logo.png
    ├── components/
    │   ├── UrgencyStrip.jsx    # Top animated band (opt-in)
    │   ├── ConfirmBand.jsx     # Top confirmation band (thank-you)
    │   ├── Navbar.jsx          # Sticky nav (both pages, with `variant` prop)
    │   ├── Footer.jsx          # Shared footer
    │   ├── Ticker.jsx          # Social-proof live ticker (auto-rotates)
    │   ├── OptinForm.jsx       # Validated lead-capture form
    │   └── BookCover.jsx       # Faithful PDF cover mockup
    └── pages/
        ├── OptinPage.jsx       # /
        └── ThankYouPage.jsx    # /thank-you
```

## What changed vs the original PHP/HTML

- **Backend (`main.php`)** is replaced with a `fetch('/api/lead', …)` call in `OptinForm.jsx`. Wire this to whatever backend you choose (Node, serverless function, form-handling service like Formspree). The original PHP template — including the HTML email markup — is included in your archive as reference.
- **Routing** uses React Router. The original site had two separate HTML files (`index.html` and `thank-you.html`); they're now two routes that share components.
- **Meta Pixel** (Facebook tracking) is not included by default. Add it back in `index.html` or with a `<script>` injection pattern of your choice if needed.
- **Form behavior**: same real-time validation (name ≥ 2 chars, RFC-ish email, country-aware phone), same progress bar, same disabled/enabled download button states, same shine and shadow effects. On submit, the PDF starts downloading immediately and a success card replaces the form (the original also redirected after 800ms — that's commented out in `OptinForm.jsx` if you want it back).

## Design tokens

All brand colors and fonts are available as Tailwind utilities:

| Token | Value | Class |
|---|---|---|
| ink | `#0F1B3D` | `bg-ink` `text-ink` |
| ink-soft | `#264B85` | `text-ink-soft` |
| accent | `#2C8AE5` | `bg-accent` `text-accent` |
| accent-deep | `#1F6FBF` | `text-accent-deep` |
| accent-light | `#5BA8EC` | `text-accent-light` |
| paper-deep | `#F1F6FC` | `bg-paper-deep` |
| Fraunces (serif) | display headings | `font-serif` |
| Inter (sans) | body | `font-sans` |
| JetBrains Mono | labels/eyebrows | `font-mono` |

Custom keyframe animations (`animate-shine`, `animate-bolt`, `animate-blink`, `animate-ring`, `animate-pop-in`, etc.) are defined in `tailwind.config.js` and used inline as utility classes.

## Notes

- The handful of pseudo-element effects (gradient borders, progress shine, decorative quote marks) live in `src/index.css` under `@layer components` — there's no clean utility-only way to express them.
- The book cover deliberately uses inline `style` for the gradient backgrounds and box shadows, since those values are highly specific and not worth promoting to design tokens.
