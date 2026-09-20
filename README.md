# EvoTrack — Landing Page

Self-contained mirror of the `EvoTrack` AI & Smart Tech landing page
(`evotrack.framer.website`, a Framer template). Reorganized into a
maintainable static site with all assets local. No design or behavior has been
changed.

## Structure

```
.
├── index.html                 EvoTrack landing page (entry point).
├── editor.html                Preserved Framer editor shell.
├── assets/
│   ├── css/
│   │   ├── fonts.css          All @font-face declarations.
│   │   └── site.css           Breakpoint rules, component styles, base resets.
│   ├── js/
│   │   ├── site/              Site runtime modules (main.mjs + dependencies).
│   │   ├── vendor/framer/     Editor shell bootstrap and editor bar module.
│   │   └── framer/site-analytics.js   Legacy analytics snippet (unused).
│   ├── fonts/                 DM Sans, Host Grotesk, and Inter woff2 subsets.
│   ├── images/                Site imagery (hero, features, testimonials, app).
│   └── icons/                 Logo and carousel arrow icons.
└── README.md
```

## Running the site

Static content and styles are self-contained: double-clicking `index.html`
renders the page. For full interactivity (module scripts, forms, animations),
serve the folder over HTTP because some browsers block ES module imports over
`file://`:

```sh
npx serve .
# or
npx http-server .
# or the VS Code "Live Server" extension
```

## Notes

- The page is a single-page site; the only navigation is in-page anchors in
  `index.html`.
- Analytics loads from `https://events.framer.com/script?v=2` exactly as in the
  published site, so it is skipped when opened offline.
- Social-sharing metadata (`og:image`, search index JSON) keeps its original
  absolute URLs by design, since crawlers require absolute addresses.
- `editor.html` is the original Framer editor shell, kept unmodified apart from
  formatting.