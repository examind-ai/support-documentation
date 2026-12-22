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
- **Session 1–4** — Append date, base main SHA, completed work, commands/results, remaining risks and next action here.

## Reference links

[Starlight authoring](https://starlight.astro.build/guides/authoring-content/) · [Components](https://starlight.astro.build/components/using-components/) · [Sidebar](https://starlight.astro.build/guides/sidebar/) · [Cloudflare build branches](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) · [Static asset billing](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)
