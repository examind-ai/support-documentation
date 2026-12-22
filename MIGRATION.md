# EXAMIND support documentation migration

Move the public help center from GitBook to a static Astro Starlight site on Cloudflare Workers Static Assets. Keep Git as the source of truth. The target is $0 incremental hosting within free allowances, with preview builds on pull requests and automatic production deployment after successful builds of main.

## Start here in every session

1. Work in the support-documentation repository on `migration/astro-starlight`. Fetch first, check status and resume the latest branch tip. Preserve unrelated work. Read this file and the handoff log below.
2. Run the next named session only. Keep GitBook serving main through review. Do not merge, change live routing, disconnect GitBook or cancel billing during Sessions 1–3.
3. Record tests, preview links, unresolved issues and the next action in the log. Commit the work. Use one shared branch and one draft PR against main when authorized to publish. Keep the PR current across sessions.
4. If main advances, record the last reconciled main SHA. Review changes since that SHA and port both edits and deletions into native content before resolving conflicts. Preserve new assets and the latest sync state. Never silently restore stale GitBook files.

## Session 0 baseline · 2026-12-22

At main `51ddf6f`, all 106 entries in SUMMARY.md matched the titles and order in the [live index](https://examind.gitbook.io/v1/llms.txt). [routes.csv](migration/routes.csv) records source files, GitBook URLs and proposed destinations. This checks inventory, not body or anchor equivalence. Treat the CSV as a migration test fixture, never a build dependency.

- 254 local assets, about 28 MB total. The largest is about 3.2 MB. Publish referenced media only.
- 167 hints, 20 steppers with 93 steps, 3 tab groups with 7 tabs, 1 embed, 192 figures and 21 card tables. Check captions, links, escaped characters and nested markup.
- Two remote images in deliver/offline-behavior.md returned homepage HTML with HTTP 200. Recover from history or original assets, or replace with verified current screenshots. Flag any remaining gaps for review.
- The instructor app and marketing site use https://instructor-help.examind.io/ which currently returns a permanent redirect to GitBook. Feedback Machines links directly to GitBook in frontend/src/utils/excludedImageNotice.js. Recheck consumers at cutover.
- Assume public docs and Git-based editing. Hosted visual editing, AI answers, MCP and analytics are outside the initial scope. Check for dependencies before retiring GitBook.

## 1 · Native site and content

- Set up a static Starlight project, pin dependencies with a lockfile and document the Node version, install, dev, build and local preview commands. Keep the output portable. No runtime server or database.
- Use src/content/docs, index pages, native sidebar configuration and local assets. Preserve navigation order, landing pages and hierarchy. Default to .md for prose, screenshots, tables, code and asides. Use .mdx only for components such as Steps, Tabs, LinkCard and CardGrid. Test literal braces and angle brackets in Dynamic Engine examples.
- Convert once. Replace GitBook tags, card HTML and relative .md links. Remove obsolete inputs from the final site tree after verification. No permanent converter, SUMMARY.md parser or dual authoring workflow. Keep the original revision accessible in Git for reconciliation.
- Preserve /v1 and every path in the CSV, including nested paths that differ from disk layout. Use explicit slugs where needed. Serve / or redirect it locally to /v1. Check trailing slashes and heading fragments. Keep internal links on the current preview host.
- Validate media types, migrate screenshots and GIFs locally, preserve animation, alt text and captions. Keep external video embeds functional. Exclude STYLE.md, migration notes, CSV and .docs-sync-state.json from publication and search.
- Update STYLE.md with native examples. Preserve release-only rules and .docs-sync-state.json. Locate any external sync instructions that assume GitBook paths, document required changes and test a sample update without advancing sync cursors.

**Exit** — A clean install and static build succeed. Every baseline route resolves to its intended article. Report internal link, anchor and image failures, with known exceptions listed separately. Hand off local commands and representative pages to Session 2.

## 2 · Design and usability

- Use existing EXAMIND brand assets, typography and colors. Design a homepage for instructors and IT staff with direct paths to setup, building, delivery, grading, Feedback Machines and administration.
- Refine sidebar navigation, search, cards, steps, tabs, callouts and screenshot zoom. Keep text readable in both themes. Preserve accessible keyboard focus and responsive tables.
- Compare with GitBook on mobile and desktop. Check the homepage, a screenshot-heavy tutorial, an LMS guide, a Dynamic Engine reference, Feedback Machines and an IT setup page. Test keyboard navigation, zoom dismissal, search and narrow layouts.

**Exit** — Record pages and viewport sizes checked, visual evidence and any open design decisions. Rebuild and rerun Session 1 checks.

## 3 · Staging, deployment and QA

- Configure Workers Static Assets for the generated dist directory and a temporary workers.dev hostname. Keep live domains detached. Confirm account, repository access, free build allowances and preview visibility before publishing.
- Connect Workers Builds with main as the production branch and preview builds enabled. While main still contains GitBook content, skip production builds or defer connecting main until cutover. Deploy the migration branch as a preview. Verify a real PR gets an updated preview link after another push.
- Add repeatable build checks for broken routes, anchors, missing images, invalid content types and leftover GitBook markup. Crawl the built site against the CSV and review page content for conversion losses. Test real 404 responses, search, root routing and nested links.
- Generate sitemap, llms.txt and readable Markdown endpoints at build time. Preserve /v1/llms.txt and /v1/readme.md. Strip component syntax from exports and test links. Use production canonicals and keep staging out of search indexes.
- Document deployment, preview settings, current redirect configuration and rollback. Record the staging URL and test results.

**Exit** — A reviewer can browse the full staging site. All routes and assets pass or have explicitly accepted exceptions. Confirm visual approval and cutover authorization before Session 4.

## 4 · Production cutover and retirement

1. Coordinate a short editing pause. Confirm GitBook sync is current, snapshot main and the existing redirect/DNS settings, reconcile outstanding edits and rerun the complete checks. Verify the previous site can stay accessible during rollback.
2. Check options for old gitbook.io bookmarks with GitBook. Cloudflare cannot redirect a hostname EXAMIND does not control. Record residual risk and communicate the new canonical address.
3. Disable GitBook sync before merging native content. Enable production builds from main, merge the reviewed PR and verify the successful deployment on the temporary host before changing live traffic.
4. Attach instructor-help.examind.io, remove the conflicting GitBook redirect and verify TLS, /, /v1, deep links, images, search and Markdown exports. Check for cached 301s. Update direct GitBook links in related repositories and support materials through their normal review processes.
5. Resume docs automation. Confirm a normal subsequent docs merge deploys automatically. Monitor broken links and support reports. Keep GitBook available until stability is confirmed and retirement is explicitly authorized.

**Rollback** — If publication fails before routing changes, keep traffic on GitBook. After switching, restore the saved redirect and routing while the old site remains available. For later regressions deploy the last known good static version. Pause automatic deployments during recovery and reconcile main before resuming. Never reconnect GitBook sync to native content.

## Handoff log

- **Session 0 complete** — Created the branch and verified 106 unique proposed routes against local files and the live index. No application, publishing or account changes. Next is Session 1.
- **Session 1 complete · 2026-12-22 · base main `51ddf6f`** — The site builds as native Starlight, and the GitBook files are gone from the branch (read them at `51ddf6f`). Nothing published; no PR opened. Next is Session 2.
- **Session 2 complete · 2026-12-22 · base main `51ddf6f`** — The site has EXAMIND's look, a homepage for instructors and IT, page descriptions, integration logos and screenshot zoom. Nothing published; no PR opened. Next is Session 3, after a visual review of `migration/screenshots/`.
- **Sessions 3–4** — Append date, base main SHA, completed work, commands/results, remaining risks and next action here.

### Session 1 detail

**Shape.** A page's path under `src/content/docs/` is its URL, so there are no slugs to maintain. Navigation is in `src/sidebar.ts`. 69 pages are `.md`; the 37 with steps, tabs or cards are `.mdx`. `starlight-links-validator` fails the build on a broken internal link or anchor. Commands are in README.md.

**Results**, from a clean clone with `npm ci && npm run build`, and from `migration/check.py --live`, which crawls `dist/` and compares it with `51ddf6f` (needs Python with `beautifulsoup4`; rerun it in Session 3, delete it and `migration/screenshots/` at cutover):

- 106 of 106 baseline routes, no extras, each with the wording of its source article. Differences are the deliberate ones below.
- Same counts as the baseline: 167 asides, 20 step lists with 93 steps, 3 tab groups with 7 tabs, 1 video, 9 captions, 20 card grids plus the compatibility matrix.
- No broken internal link, anchor or image; no leftover GitBook markup. All 11 GIFs still animate (served as animated WebP).
- 205 of 260 asset files were referenced. 198 are kept, with page-based names; the logos and cover below account for the other 7.
- Browser check of 13 pages in Chromium at 1280x900 and 390x844, light theme: images, steps, tabs, asides, code, search, sidebar, heading links and 404 all work, with no console errors or page overflow. It found one defect, a squashed video, now fixed. Dark theme, other browsers and external links were not checked.
- Sample docs update in a scratch clone: edited a page, added a page and its sidebar entry, built, then broke a link and saw the build fail. `.docs-sync-state.json` is unchanged.

**Deliberate content changes**

- Offline Behavior lost its two remote images, which were already broken on the live site. They are not in Git history, and the Wayback Machine was offline. Going by the text around them, both showed the browser's "Leave site?" warning, which the page's last screenshot also shows. Decide whether to retake them.
- The Proctorio card had no link; it now opens the Proctorio page. Four LMS setup pages linked to card titles that were never anchors; they now link to the matching Assessment Deeplink page.
- The compatibility matrix says Yes/No instead of checkboxes. Live View's status icons are in small tables. Assessment Deeplink gained a one-line introduction. Filenames used as alt text were replaced or removed.
- Small repairs: literal text in Dynamic Engine Text and Fill-in-the-blank is inline code, "Sorted List" is fixed in Loops, headings lost their redundant bold, the Proctorio checklist uses real checkboxes, and formula images have alt text. Quotes now render curly, Astro's default.
- Excel Integration (Archive) keeps its URL but is not in the sidebar, as on the live site.

**Accepted exceptions**

- 17 of 536 live heading anchors have a different ID, because GitBook writes `&`, `/`, `.` and dashes in headings differently. Old links to them open the right page at the top. The Feedback Machines product link has no anchor, so it is unaffected. Affected: Multiple Choice, Multiple Answer, Dynamic Overview, Essay Assessments, Simulation Assessments, Live View, Feedback Machines (Using Canvas, Build a Feedback Machine, What a Feedback Machine Can See), Understanding Cheating Modes, Blackboard setup and HECVAT.
- 184 of 201 images have no alt text, nearly all inherited from GitBook.
- `npm audit` reports 8 advisories, all from `css-what` through Astro's SVG optimizer. It runs only at build time and there is no compatible fix yet.

### Session 2 detail

**Where the look comes from.** The live product theme, read from GitHub: `AppTheme` in `examind-web` for color (primary `#2449B2`, its dark-mode shades, neutral greys), Roboto and Material icons; its color wordmark, white in dark mode; and the instructor app's favicon. `brand-guidelines` is an unapproved scaffold with no values, and the marketing site is black and white, so neither was used. `examind-v2` on disk is a prototype, not the product.

**Shape.** `src/styles/examind.css` holds nearly everything, as Starlight variables and plain overrides. Three components: `PageTitle` (breadcrumb and description; the homepage band with search), `Footer` (support line) and `PictureCard` (`LinkCard` with a logo or icon). `src/routeData.ts` names the section in previous/next links that read "Overview", and starts the table of contents with the page title. Two dependencies were added: `starlight-image-zoom` and `@fontsource-variable/roboto`, which is self-hosted. Pages are still Markdown, and no URL changed.

**Depends on Starlight's internals; check these when upgrading it**

- Sidebar icons mark the homepage and the four sections only. Starlight takes no icon on a group, so the CSS finds each by a page inside it. If one of those pages moves, the icon disappears.
- On screens under 50rem, CSS replaces the zoom plugin's fit-to-screen with a near full-size image to pan. The plugin closes only when a transition on the image ends, so keep the fade.

**Content changes**

- The homepage leads with cards for instructors and for IT. The original copy follows under About EXAMIND; the three "Where to start" cards were absorbed. "Examind Platform" is now "EXAMIND Platform", with the same anchor.
- New descriptions for the homepage, Honorlock and Proctoring Integrations, which also gained an introduction. Grammar fixes in six descriptions and one typo in Live View.
- Logos are on the four pages that had them in GitBook, on white in both themes.

**Results**

- `npm run build` and `migration/check.py --live`: 106 of 106 routes, 0 problems, component counts as in Session 1 except one more card grid on the homepage, and the same 17 differing anchors. Images rose from 201 to 215 and images without alt text from 184 to 198: the 14 logos are decorative, since each card's title names the integration.
- axe (WCAG 2.1 A and AA) on the homepage, EXAMIND Platform, Short Answer, Live View, Logic, Feedback Machines Get Started, LMS Integrations, Canvas setup, Update Custom Fields and the compatibility matrix, light and dark, at 1440x900 and 390x844: one finding, listed for Session 3. No page overflows.
- A subagent's browser pass covered those pages except EXAMIND Platform, plus Using Canvas, Proctoring Integrations, Grade Management, Excel installation and the 404 page, light and dark, at 1440x900, 768x1024, 390x844 and 320x640. It tested search, keyboard use, tabs, zoom, the mobile menu, theme and print. It found no blockers. The header at 320, print from dark mode, card focus rings, breadcrumb wrapping and icon tiles were fixed and rechecked, except that print was rechecked on screen, not as a PDF.
- Compared with GitBook on the homepage, Short Answer and LMS Integrations at 1440x900, and the first two at 390x844: same navigation order, descriptions, breadcrumbs and logos. Different on purpose: no cover photo, icons on sections rather than every page, and no Copy menu.
- Known limits of the zoom plugin: scrolling the mouse wheel closes a zoomed image, even in a narrow window where it could pan, and a caption shown under a screenshot is not repeated when zoomed.
- Print was checked on Short Answer and the homepage only.
- Not checked: Firefox, Safari, real phones and screen readers.

**Open design decisions**

- The homepage has no photo. GitBook's was stock, and STYLE.md section 5 allows only screenshots and integration logos.
- Many descriptions read "This article shows you how to…", which is weak now that readers see them. Rewriting the 62 that open with "This article" or "This section" is an editorial pass, not done here.

### Still to do

**For Session 3**

- URLs have no trailing slash. `astro preview` returns 404 for `/v1/`; set Workers `html_handling` to `drop-trailing-slash` so those redirect, and replace the HTML redirect at `/` with a real one.
- On mobile the compatibility matrix scrolls sideways but can't be reached by keyboard (axe `scrollable-region-focusable`). Any other table wide enough to scroll has the same gap.
- Alt text for the 184 screenshots. The zoom plugin also uses it as the caption and in the button's name, so today most buttons just say "Zoom image".
- `/v1/llms.txt` and the Markdown endpoints do not exist yet. `exa-internal-docs-manager` reads both from the GitBook site: the index, then each page with `.md` appended.

**Before cutover**

- PR #48 (docs sync through 2026-12-21) is open against main. Once merged, port its `essay-assessments.md` edit and take its `.docs-sync-state.json`.
- The `exa-support-docs-manager` skill in `exa-skills` assumes GitBook. Not edited. It needs: `src/sidebar.ts` in place of `SUMMARY.md`; `src/content/docs/v1/index.mdx` as the homepage in place of `README.md`; `npm ci && npm run build` in place of the hand link sweep; the Workers preview link in place of the GitBook check; and "GitBook" dropped from its description. `exa-internal-docs-manager` and `exa-tech-support` also read the published GitBook site, and `exa-internal-docs-manager`'s description names it.
- `examind-v2` (site header) and `examind-www` (support page, footer) also link to the help center; recheck them with the consumers listed in the baseline.

## Reference links

[Starlight authoring](https://starlight.astro.build/guides/authoring-content/) · [Components](https://starlight.astro.build/components/using-components/) · [Sidebar](https://starlight.astro.build/guides/sidebar/) · [Cloudflare build branches](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) · [Static asset billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)
