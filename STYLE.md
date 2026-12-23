# EXAMIND Documentation — Authoring & Structure Guide

> **Internal guide.** It sits outside `src/content/docs/`, so it is not published to the help center. It defines the conventions for authoring and structuring EXAMIND's customer-facing documentation — for both manual edits and automated/continuous updates.

## 1. Document only released capabilities

Only document behavior that is live in the **released** product. Do not document unreleased plans or in-progress work until it ships. When in doubt, the product **source code is the source of truth** for what has shipped (`feedback-machines`, `examind-web`).

## 2. Landing / menu pages

Every section landing page (an `index.md` or `index.mdx` with child pages) must orient the reader — **never a bare list of links.**

**Structure:**

1. **Title** — the `title` in the frontmatter, never a `#` heading in the body
2. **Orientation** — 1–3 sentences: what this section is and who it's for. For concept-light sections, this doubles as the "what-is."
3. **Child links, each with a one-line description, kept high and scannable** — as cards for a few items, or a described list when there are many (see §7).
4. **Deeper context (only if needed)** — a short "How it works" block *below* the cards, or a dedicated **Overview** child page (first card) when the concept is substantial.

**Rules:**

- No page is only links.
- Every link carries a one-line description.
- Brief orientation goes **above** the links; deeper concept goes **below** them (or on a linked page) — never bury navigation under a wall of prose.

## 3. Diátaxis — keep the four modes distinct

Documentation serves four distinct needs (the [Diátaxis](https://diataxis.fr) framework). A page should do **one** of these well, not blur several:

- **Explanation** (*understanding-oriented*) — what something is and why it matters; our conceptual "Overview" / "what-is" pages. This is the layer EXAMIND docs have historically lacked, so it's usually where a gap is.
- **How-to guide** (*task-oriented*) — numbered steps to accomplish a specific goal; most existing pages. Keep them focused on the task; don't pad them with concept.
- **Reference** (*information-oriented*) — dry, factual lookup (e.g., the LMS Compatibility Matrix, a question type's options). Complete and accurate over narrative.
- **Tutorial** (*learning-oriented*) — a guided first experience for a newcomer. Rare in our docs; don't force one.

**Applying it:**

- Separate **what / why** (explanation) from **how** (how-to). A small concept → inline orientation on the landing page; a substantial concept → a dedicated **Overview** (explanation) page.
- Keep each page in a single mode. When a how-to needs concept, **link to the explanation** rather than repeating it (see §4).
- When catching docs up to a product change, ask which mode the gap is in — a new capability usually needs **explanation first** (what it is), then how-to coverage.

## 4. Cross-link, don't duplicate

When a capability surfaces in two places (e.g., Feedback Machines is also the engine behind EXAMIND's Essay/Simulation assessment types), give it **one canonical home** and **cross-link** to it from the other. Never copy content between pages.

## 5. Images

- **Allowed:** product screenshots and integration logos (LMS / proctoring).
- **Not allowed:** license-restricted third-party decorative art (e.g., stock illustrations under a personal-use-only license).
- Prefer screenshots accurate to the current released UI — they double as automatable artifacts for ongoing updates.

## 6. Pages and navigation

A page's path under `src/content/docs/` is its URL. Published URLs are permanent: the product, the marketing site and customers link to them.

- **Add a page** at the path its URL should have, then add it to `src/sidebar.ts` where the reader would look for it. A page with children is that folder's `index.md`.
- **Name it** with `title` and `description` in the frontmatter. The description appears under the title, as well as in search results and link previews, so write it for the reader: one sentence that says what the page helps them do, in specifics that set it apart from its siblings, without "This article" or a repeat of the first paragraph. Add `sidebar.label` when the navigation needs a shorter name.
- **Link** with the full path and no extension: `[Schedule](/v1/examind-platform/deliver/schedule#attempts)`. The build fails on a broken link or anchor.

## 7. Markdown and components

Write pages in Markdown (`.md`): prose, lists, tables, code, images and asides all work there. Use MDX (`.mdx`) only for a page that needs one of the components below. A component not listed here also needs a rule in `src/markdown.ts`, which writes the plain Markdown copy of each page; the build fails without one.

**Images** live in `src/assets/`, named for the page they illustrate. Readers can click one to enlarge it, so keep screenshots at full resolution. Every screenshot needs alt text: a short phrase for what it shows that matters at that point, with labels as they appear on screen and no personal data. Wrap an image in a figure only when it needs a visible caption.

```md
![Schedule with the Time Extensions table open](@assets/schedule-01.png)

<figure>

![Your Answer box outlined in red, with 105/100 words in red below the text](@assets/short-answer-05.png)

<figcaption>Example of a student response going over the word limit</figcaption>
</figure>
```

**Asides** are `note` (context), `tip` (a better way), `caution` (a likely mistake) and `danger` (lost work or access).

```md
:::caution
Progress is lost if a student closes the browser while offline.
:::
```

**Literal braces and angle brackets**, such as Dynamic Engine variables, go in inline code: `` `{{variable name}}` ``. MDX reads bare ones as code and the build fails.

**Steps** are for procedures whose steps carry headings, screenshots or asides. A plain numbered list suits short ones. Indent everything in a step to line up with its text.

```mdx
import { Steps } from '@astrojs/starlight/components';

<Steps>

1. #### Write your question stem

   ![Question stem in the editor](@assets/short-answer-01.png)

2. #### Add a short answer block

</Steps>
```

**Tabs** are for alternatives where a reader needs only one.

```mdx
import { TabItem, Tabs } from '@astrojs/starlight/components';

<Tabs>
<TabItem label="Canvas">

Open the course in Canvas.

</TabItem>
<TabItem label="Direct login">

Sign in at feedbackmachines.com.

</TabItem>
</Tabs>
```

**Cards** make the links on a landing page scannable. Choose by count and content; these are defaults, not rules. The test is the reader's: can they find the right link fast and tell what each one is?

- **A few items (~2–4) with descriptions → cards.**
- **Many items (~6+) → a described list** — a link plus a one-line description per row, optionally grouped under subheadings. It stays scannable and doesn't push the rest of the page far down.
- **In between → whichever reads better** on that page.

```mdx
import { CardGrid, LinkCard } from '@astrojs/starlight/components';

<CardGrid>
  <LinkCard
    title="Installation"
    description="Set up the EXAMIND Excel add-in."
    href="/v1/examind-platform/deliver/excel-assignments/installation"
  />
</CardGrid>
```

When the cards are integrations a reader knows by sight, show their logos with `PictureCard`. It takes a `logo` (a file in `src/assets/logos/`) or an `icon` (a file in `src/icons/`), and otherwise works like `LinkCard`. Icon cards are for the homepage.

```mdx
import PictureCard from '@components/PictureCard.astro';

<PictureCard
  logo="canvas"
  title="Canvas"
  description="Set up the LTI integration for Canvas."
  href="/v1/it-administration/lms-integrations/canvas"
/>
```
