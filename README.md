# EXAMIND support documentation

The source of EXAMIND's public help center: a static [Astro Starlight](https://starlight.astro.build) site. Read [STYLE.md](STYLE.md) before writing or restructuring pages.

## Run it locally

Requires Node.js 24 (see `.nvmrc`).

```bash
npm ci            # install the locked dependencies
npm run dev       # edit with live reload at http://localhost:4321/
npm run build     # build to dist/ and check internal links and anchors
npm run preview   # serve the built site, including search
```

Search works only in the built site, so use `preview` to try it.

## Where things live

- `src/content/docs/`: the pages. A file's path is its URL, so moving or renaming one breaks existing links.
- `src/sidebar.ts`: navigation order and grouping.
- `src/assets/`: images, referenced as `@assets/<file>`.
- `src/styles/examind.css`: colors, type and component styling, taken from the product's theme.
- `src/components/`: the few pieces Starlight doesn't provide (page descriptions and breadcrumbs, the support line, cards with logos, keyboard scrolling for wide tables).
- `src/routeData.ts`: labels for previous/next links and the table of contents.
- `src/markdown.ts` and `src/pages/`: `/llms.txt` and the Markdown copy of each page, at its URL plus `.md` (homepage at `/readme.md`). Both are for AI tools and update with the pages.
- `astro.config.ts`: site configuration.
- `.docs-sync-state.json`: the last product commits the docs were synced to.

`npm run build` writes a self-contained static site to `dist/`, which any static host can serve.

## Publishing

Cloudflare Workers Builds deploys every push to `main` to [instructor-help.examind.io](https://instructor-help.examind.io), running `npm ci && npm run build` and then `npx wrangler deploy --assets=./dist`. A failed build leaves the last good version live. `wrangler.jsonc` drops trailing slashes and serves `404.html` for missing pages. `public/_headers` serves the Markdown copies as UTF-8 and keeps them, and the `workers.dev` host, out of search engines. To roll back, redeploy an earlier version from the Worker's Deployments tab in Cloudflare.
