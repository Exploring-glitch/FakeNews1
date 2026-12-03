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

## Home page

- The intro shows the real date (`Thursday 03 December 2026` style) and a
  time-of-day greeting. `useNow` refreshes every minute so both stay correct if
  the page is left open across midnight.
- `AnalyzerPanel` offers five input modes — Text, Link, Image, Video and Audio.
  Text and Link use fields; media modes use a drag-and-drop picker that shows the
  selected file and allows replacing or removing it.
- Submitting is intentionally a preview: the button validates that something was
  entered and then shows "analysis is not connected yet". The future API plugs in
  there.

## Design notes

- All colours live in `src/theme/palette.js` as light and dark token sets. The
  interface uses warm neutrals, near-black text, and a single muted terracotta
  accent (#AE7454) shared by the logo, links, indicators and buttons.
- `createAppTheme(mode)` in `src/theme/index.js` adds typography and component
  overrides (flat app bar with a hairline border, small radii, quiet shadows).
- The colour mode is persisted under `knowit-color-mode` in `localStorage` and
  falls back to the operating system preference. `index.html` applies it before
  first paint to avoid a flash.
- `Navbar` renders the desktop bar and a mobile drawer from one nav item list.
  Nav links are placeholders until the page sections and routing are added.
