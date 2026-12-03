# Bonmotic website

The public website at bonmotic.com: the homepage and other marketing pages, plus Help and Guides. Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build). The Builder app is a separate project at app.bonmotic.com.

## Where things are

| What | Where |
| --- | --- |
| Homepage | `src/pages/index.astro` |
| Header, footer, page titles and link previews | `src/layouts/Site.astro` |
| Colors and fonts (same scales as the app) | `src/styles/tokens.css` |
| Homepage look | `src/styles/site.css` |
| Help and Guides look | `src/styles/starlight.css` |
| Help pages (Markdown) | `src/content/docs/help/` |
| Guides (Markdown) | `src/content/docs/guides/` |
| Logo and browser-tab icon (placeholders until the redraw) | `src/assets/logo.svg`, `public/favicon.svg` |
| robots.txt, llms.txt | `public/` |

A new Help page is a new `.md` file in `src/content/docs/help/`. It appears in the sidebar and the sitemap on its own. A page with `draft: true` at the top is left out of the published site.

## Run it on your computer

```
pnpm install
pnpm dev
```

Then open http://localhost:4321. `pnpm build` makes the finished site in `dist/` and is what Vercel runs.

## Deploy

Its own Vercel project, importing this repository. Vercel detects Astro and needs no settings.
