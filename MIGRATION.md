# EXAMIND support documentation migration

Move the public help center from GitBook to a static Astro Starlight site on Cloudflare Workers Static Assets. Keep Git as the source of truth. The target is $0 incremental hosting within free allowances, with preview builds on pull requests and automatic production deployment after successful builds of main.

## Start here in every session

1. Work in the support-documentation repository on `migration/astro-starlight`. Fetch first, check status and resume the latest branch tip. Preserve unrelated work. Read this file and the handoff log below.
2. Run the next named session only. Keep GitBook serving main through review. Do not merge, change live routing, disconnect GitBook or cancel billing before Session 5.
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

## 3 · Content polish and QA

Repository and local verification only. Hosting is Session 4.

- Rewrite the generic page descriptions, describe the screenshots, and let keyboard users scroll wide tables.
- Generate the sitemap, llms.txt and a Markdown copy of every page at build time, with production URLs. Preserve /v1/llms.txt and /v1/readme.md.
- Review security advisories. Check every route, link, anchor and image, search, and Chromium, Firefox and WebKit.
- List what the docs automation needs to change, and give Session 4 its build settings.

**Exit** — Checks pass or have explicitly accepted exceptions, recorded below.

## 4 · Cloudflare staging

Handled separately from Session 3. Start from "Build settings for Cloudflare" below.

- Configure Workers Static Assets for `dist` and a temporary workers.dev hostname. Keep live domains detached. Confirm account, repository access, free build allowances and preview visibility before publishing.
- Connect Workers Builds with main as the production branch and preview builds enabled. While main still contains GitBook content, skip production builds or defer connecting main until cutover. Deploy the migration branch as a preview. Verify a real PR gets an updated preview link after another push.
- Test what only real hosting shows: 404 responses, trailing slashes, the root redirect, content types and headers. Keep staging out of search indexes.
- Document deployment, preview settings, current redirect configuration and rollback. Record the staging URL and test results.

**Exit** — A reviewer can browse the full staging site. Confirm visual approval and cutover authorization before Session 5.

## 5 · Production cutover and retirement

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
- **Session 3 complete · 2026-12-22 · base main `19aaa9b`** — Descriptions, alt text, table scrolling, llms.txt and Markdown pages are done, and the site passes in three browser engines. Pushed; nothing deployed and no PR opened. Next is Session 4, on Cloudflare.
- **Sessions 4–5** — Append date, base main SHA, completed work, commands/results, remaining risks and next action here.

### Session 1 detail

**Shape.** A page's path under `src/content/docs/` is its URL, so there are no slugs to maintain. Navigation is in `src/sidebar.ts`. 69 pages are `.md`; the 37 with steps, tabs or cards are `.mdx`. `starlight-links-validator` fails the build on a broken internal link or anchor. Commands are in README.md.

**Results**, from a clean clone with `npm ci && npm run build`, and from `migration/check.py --live`, which crawls `dist/` and compares it with `51ddf6f` (needs Python with `beautifulsoup4`; rerun it after content changes, delete it and `migration/screenshots/` at cutover):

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

- 17 of 536 live heading anchors have a different ID. **Decided in Session 3: keep Starlight's anchors and add nothing for the old ones.** They differ because GitBook writes `&`, `/`, `.` and dashes in headings differently. Old links to them open the right page at the top. The Feedback Machines product link has no anchor, so it is unaffected. Affected: Multiple Choice, Multiple Answer, Dynamic Overview, Essay Assessments, Simulation Assessments, Live View, Feedback Machines (Using Canvas, Build a Feedback Machine, What a Feedback Machine Can See), Understanding Cheating Modes, Blackboard setup and HECVAT.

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

### Session 3 detail

**Shape.** Two small additions and no new dependency. Starlight 0.43 has a sitemap but no llms.txt or Markdown export, so those are plain Astro endpoints rather than another plugin.

- `src/markdown.ts` turns a page's source into plain Markdown: steps, tabs, cards, figures and asides become lists, bold labels and quotes, and links and images become full production URLs. `src/pages/[...page].md.ts` serves each page at its URL plus `.md` (the homepage at `/v1/readme.md`, as on GitBook), and `src/pages/v1/llms.txt.ts` lists them in sidebar order, with pages left out of the sidebar under Optional. The build fails if a page uses a component `src/markdown.ts` has no rule for.
- `src/components/ScrollableTables.astro` makes a table a tab stop only while it is wider than its space, so the fix covers every table. Don't override Starlight's `MarkdownContent` for this or anything else: the zoom plugin needs that slot, and zoom silently stops working. `migration/check.py` now catches that.
- The sitemap is Starlight's own. It lists the 106 pages.

**Content changes**

- 62 descriptions rewritten and 184 screenshots described, each from the page and the image itself. A second reader checked all 62 descriptions against their pages, and 11 were corrected. The zoom plugin shows alt text as a caption over the enlarged image, where it hid the bottom of 16 to 21 tall screenshots, so captions are turned off (`showCaptions` in `astro.config.ts`). The 14 partner logos keep empty alt text, because the card title beside each names it.
- About 30 typos fixed, plus one wrong figure in Dynamic Overview ($724,000 is $724,200, as its image and formula show). The compatibility matrix's first column is now headed "Feature". No heading or anchor changed.

**Security.** `npm audit` reports 9 advisories (7 moderate, 2 high), in `css-what` and `domutils`, which only `svgo` uses. No safe upgrade exists: every direct dependency is at its latest release, `npm audit fix --force` would downgrade Astro from 7 to 5, and an override would force versions `svgo` doesn't support. Accepted, because Astro loads `svgo` only when a config calls `svgoOptimizer`, which this one doesn't, and nothing from it reaches the published site. Upgrade when `svgo` does.

**Results**

- A clean clone builds with `npm ci && npm run build` in under 15 seconds: 582 files, 16 MB, none over 5 MB.
- `migration/check.py`: 106 routes, 0 problems, component counts as in Session 2, and no wording changed beyond the fixes above. It now also checks the sitemap, llms.txt and the links, images and anchors in the Markdown pages.
- 41 external URLs: none broken. Example hostnames don't resolve, three sites refuse scripts, and the LTI addresses answer only a launch.
- Playwright's Chromium, Firefox and WebKit, final build: all 106 pages load with no script errors, broken images or sideways overflow (Chromium and Firefox at 1280 wide, WebKit at 390). Screenshot zoom opens and closes by mouse and keyboard on four pages, light and dark, at both sizes. The compatibility matrix scrolls by keyboard.
- A subagent's pass in the same engines, on the build before the last fix, also covered search (opened three ways), tabs, the mobile menu, theme, heading links, the 404 page, the root redirect and previous/next links. All worked. It found that zoom had stopped working, which was this session's own table fix and is now corrected.
- axe (WCAG 2.1 A and AA): no findings on five pages at 390 wide, light and dark, on the final build. The subagent's run on 13 pages found only Starlight's own header search button at desktop width, whose label "Search" leaves out the visible "Ctrl K", and issues inside the YouTube player. Both accepted.
- Known limit: search can match the alt text of a page's first screenshot, with an excerpt that doesn't show why.
- Not checked: Safari itself, real phones, screen readers, and print since Session 2.

### Build settings for Cloudflare

| Setting | Value |
| --- | --- |
| Build command | `npm ci && npm run build` |
| Output directory | `dist` |
| Node.js | 24, from `.nvmrc`; `engines` requires 24 or later. Confirm the build image honors `.nvmrc`, or set the version there |
| Environment variables | None |

The output is static files only, with no Worker script. The build needs no Python and no browser. If the host already runs `npm ci`, the build command is `npm run build`. The lockfile includes the Linux binaries. Nothing for Cloudflare is in the repository yet. It needs:

- **Trailing slashes.** URLs have none. Set `html_handling` to `drop-trailing-slash` so `/v1/` redirects to `/v1`; `astro preview` returns 404 for it.
- **Root.** `/` is an HTML page that redirects to `/v1`. Replace it with a real redirect.
- **404.** Serve `dist/404.html` with a 404 status (`not_found_handling` set to `404-page`).
- **Markdown headers.** Send `charset=utf-8` with `.md` and `.txt`. Without it, browsers garble the quotes and dashes, as `astro preview` shows. GitBook sends `X-Robots-Tag: noindex` on `.md` pages, so search engines don't list each page twice. Do the same.
- **Staging.** Keep it out of search indexes. Canonicals, the sitemap and llms.txt always name `https://instructor-help.examind.io`, also on a preview.
- **Sitemap.** There is no `robots.txt`. Submit `/sitemap-index.xml` to Search Console at cutover, or add one.

### Docs automation

The scheduled docs sync writes to this repository through the `exa-support-docs-manager` skill, and other skills read the published site. Nothing was edited. Read at `exa-skills` `3aa5c63`, `examind-web` `02526ce`, `feedback-machines` `9b8cd3e`, `claude-workspace` `7467688` and `examind-io` `8295b1d`.

**Timing.** Recent syncs landed on Mondays around 10:10 UTC, so the next is likely 2026-12-28. A sync that runs before the skill changes writes GitBook files, and one that runs after the skill changes but before the merge finds none of the new paths. Pause the routine for the cutover, then land the merge and the skill changes together. The routine itself is not in any repository. Look for it at claude.ai/code/routines and check its prompt, its repositories, how it loads the skill, and that its environment has Node 24 and npm access.

**Writer: `exa-support-docs-manager`**

- `SKILL.md`: drop GitBook from the description (line 5) and the hosting note (22), and add the build to the workflow (52). Lines 34 and `workflow.md:11` describe a copy of the skill in this repository that was not found.
- `references/conventions.md:89`: navigation is `src/sidebar.ts`, not `SUMMARY.md`. A new page needs an entry there.
- `references/workflow.md`: the homepage is `src/content/docs/v1/index.mdx`, not `README.md` (26). `npm ci && npm run build` replaces the link sweep, which would miss `.mdx` files and `@assets/` images (32). The Workers preview link replaces GitBook's (37, 39).
- `references/catch-up-flow.md:36`: a run with no doc changes pushes `.docs-sync-state.json` straight to main, which will trigger a production build. Accept that or exclude the file from builds.
- New rules to state, or to leave to STYLE.md: a page's path is its URL, `.mdx` is only for pages with components, and every image gets alt text.

**Readers of the published site.** Change these at cutover, not before: today every `instructor-help.examind.io` path redirects to GitBook's homepage.

- `exa-internal-docs-manager/SKILL.md` (16, 29, 30, 36, 55, 68): read `https://instructor-help.examind.io/v1/llms.txt` and fetch the URLs it lists, which already end in `.md`. A local checkout is searched at `src/content/docs/v1/`.
- `exa-tech-support/references/investigation.md:374-376`, the same text in `examind-web` `.claude/skills/examind-troubleshooting/SKILL.md:320-322`, and `claude-workspace` `.claude/skills/support-replies/SKILL.md:68`: new host, with the index at `/v1/llms.txt`.
- Notion's Internal Support Docs root page and its "Excel add-in support" page name GitBook. Only search excerpts were read.

**Product and routing**

- `examind-io` `src/config.ts:4` and `wrangler.toml:4` hold the redirect to remove at cutover. It is a 301, so browsers may have it cached.
- `feedback-machines` `frontend/src/utils/excludedImageNotice.js:14` links straight to GitBook: change the host, keep the path.
- `examind-web`, `examind-v2` and `examind-www` link to the root of `instructor-help.examind.io`, which will redirect to `/v1`. No change needed.

### Still to do

**Before cutover**

- PR #48 (docs sync through 2026-12-21) is open against main in the GitBook layout, and the next sync builds on it. Once it is merged, port it to `src/content/docs/v1/examind-platform/build/assessments/assessment-types/essay-assessments.mdx`: "AI system message" becomes "AI system prompt" in two places, "Hide Chat" becomes the "Turn off AI Assistant" switch, and the mention of choosing the AI model goes. Take its `.docs-sync-state.json` as it is.
- Review `migration/screenshots/`, which is from Session 2.

**Content for an editor**, all inherited from GitBook

- Screenshots to replace: `deeplink-brightspace-06` shows a staff email address, `deeplink-moodle-09` a developer's tunnel address, `troubleshooting-02` a weakly blurred name and email, and `canvas-developer-key-client-id` an unblurred Client ID.
- Nearly every question-type screenshot shows an older editor, with a [SETTINGS] popup where the text and Builder Overview describe a side panel. Journal Entry, Matching, Multiple Choice and Multiple Answer name buttons the images don't have.
- Excel Troubleshooting has an empty section, "Uninstall the EXAMIND Add-in".
- Brightspace setup has two headings numbered Step 3. Journal Entry has a step called "Add Matching Block". Renaming a heading changes its anchor.
- The compatibility matrix says Blackboard supports Dynamic Registration, but its setup page covers only registering with a Client ID.
- Canvas setup: the screenshot's registration address starts with `http://`, the text with `https://`.
- Dynamic Engine examples whose text and images disagree: Dynamic Overview (second example's names and direction), Text (variable names; "David" in the answer choices), Logic and Loops (order of checks, repeat count), and Math ("Random Fraction" is listed but not covered).
- Offline Behavior lost two broken images; decide whether to retake them (see Session 1).

## Reference links

[Starlight authoring](https://starlight.astro.build/guides/authoring-content/) · [Components](https://starlight.astro.build/components/using-components/) · [Sidebar](https://starlight.astro.build/guides/sidebar/) · [Cloudflare build branches](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) · [Static asset billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)
