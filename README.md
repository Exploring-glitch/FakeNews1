# KnowIT

**Know Its Truth** — a calm, clean workspace for checking news before you share it.

This first pass contains the themed app shell and navigation only. The analysis
flow (input, verdict, claim breakdown) comes next.

## Stack

- React 19 + Vite
- Material UI 9 (Emotion)
- Roboto, self-hosted through Fontsource
- Oxlint

## Scripts

```bash
npm install      # install dependencies
npm run dev      # start the dev server
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # lint with Oxlint
```

## Design notes

- All colours live in `src/theme/palette.js` as light and dark token sets. The
  interface uses warm neutrals, near-black text, and a single muted gold accent.
- `createAppTheme(mode)` in `src/theme/index.js` adds typography and component
  overrides (flat app bar with a hairline border, small radii, quiet shadows).
- The colour mode is persisted under `knowit-color-mode` in `localStorage` and
  falls back to the operating system preference. `index.html` applies it before
  first paint to avoid a flash.
- `Navbar` renders the desktop bar and a mobile drawer from one nav item list.
  Nav links are placeholders until the page sections and routing are added.
