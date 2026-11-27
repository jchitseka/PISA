# Dalie Finance Landing Page

A pixel-faithful React recreation of the reference fintech landing page, built with Vite, TypeScript, and plain CSS.

## Getting started

```bash
npm install
npm run dev
```

Build the production bundle:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project structure

```text
src/
  components/
    layout/    Header and Footer
    sections/  Hero, Features, Card, FAQ
    ui/        Reusable buttons, icons, and reveal helper
  data/site.ts All page copy and content collections
  styles/index.css Design tokens, layout, components, responsive rules
  App.tsx      Section composition
public/
  fonts/       Self-hosted Rethink Sans
  images/      Locally hosted assets from the reference site
scripts/
  download-assets.ps1 Asset download helper
```

## Notes

- Desktop layout is tuned to a 1440px viewport with a 1265px content container.
- Responsive breakpoints are defined at 1200px, 900px, and 560px.
