# Development

The lab website is an [Astro](https://astro.build/) static site. It is bilingual, with Chinese at `/` and English at `/en/`, and is deployed to Cloudflare Pages (`urbanvis`) at https://urbanvis.org/ by GitHub Actions when a release tag is pushed.

This page is for people changing the site itself: layout, components, styles, schema. To add content (people, papers, news), see [TUTORIAL.md](TUTORIAL.md) and [CONTRIBUTING.md](../CONTRIBUTING.md).

## Setup

Requires Node.js 22 or later.

```bash
npm install
npm run dev      # http://localhost:4321 (zh) and http://localhost:4321/en/
npm run check    # type check + content rules (scripts/check-content.mjs)
npm run build    # output in dist/
npm run preview  # serve dist/ locally
```

Run `npm run check && npm run build` before every commit; CI runs the same checks on pull requests.

## Structure

```
src/content/            all site content: people, projects, themes, news
src/content.config.ts   content schemas; invalid content fails the build
src/i18n/index.ts       UI strings for both languages and locale helpers
src/pages/[...lang]/    pages, generated once per language
src/layouts/Base.astro  page shell: header (PKU and lab logos), nav, footer
src/components/         shared components (ProjectRow, PersonCard, Avatar, HeroSkyline, Sheet, MemberSheet)
src/assets/             images used by layouts and components
src/styles/global.css   design tokens (light only)
scripts/                extra content checks run by npm run check
.github/workflows/      check.yml (pull requests), deploy.yml (main)
.agents/skills/         agent skills, shared by Codex and Claude Code
```

## Conventions

- **Bilingual text.** Every user-facing text field in content is `{ en, zh }` with `en` required; `zh` falls back to `en`. UI strings live in `src/i18n/index.ts` for both languages and are never hard-coded in components.
- **Design tokens.** Colors and fonts come only from the CSS custom properties in `src/styles/global.css`, The site has a light theme only; there is no dark mode.
- **Text wrapping.** Text wraps only where it runs out of room. Do not cap text blocks with `max-width` in `em`/`ch` or use `text-wrap: balance`.
- **Schema changes.** When a content field changes, update together: `src/content.config.ts`, `CONTRIBUTING.md`, `docs/TUTORIAL.md` and `.agents/skills/add-lab-content/SKILL.md`.
- **Themes.** `src/content/themes.yaml` is an admin decision. Adding a theme means adding an entry with the next `code` and `order`, and updating the theme id lists in `CONTRIBUTING.md` and `docs/TUTORIAL.md`.

## Pages and components

- **Language** (`src/layouts/Base.astro`): an inline script in `<head>` sends visitors to the language of their browser before the page paints: a first browser language starting with `zh` (any region) gets Chinese, every other language gets English, on the same path with query and hash kept. Clicking the 中文/EN switch stores the choice in `localStorage` (`lang`), and from then on that choice wins over the browser language. Crawlers (user agent matching bot/crawl/spider) are not redirected, so both languages stay indexed. The 404 page passes `autoLang={false}`.
- **Home** (`src/pages/[...lang]/index.astro`): hero with counts, research themes, the project carousel, people, news and the join section. Nav anchors: `#research` is the whole first screen (hero + themes), so the Research link opens the page at the very top; `#publications` and `#team` put their heading at `--anchor-top` (30px below the 61px header, in `global.css`). Projects are `ProjectRow` components with `layout="card"` in a row of columns (`.track`, `#projectList`) that scrolls sideways. Cards run newest first by `date`. The page script packs them into equal-height columns of two or three; since only the year is shown, cards of the same year may swap places to fill a column. The shared column height is chosen between 1.5 × and 1.95 × the screen height left below the filters (when the nav link puts the section heading just under the header) to leave the least empty space. Abstracts start at three lines and take the column's spare height a line at a time; the script cuts each one so "…" and the details link follow its last word. Cards then stretch so every column but the last ends on the same line; the few spare pixels open up above the members row. Covers keep their aspect ratio (set inline, so a card has its final height before its lazy image loads) and cards without a cover have no figure. Cards and columns are rebuilt on filter, resize and font load; touch and trackpads scroll natively, a mouse can drag, and the arrow buttons page by the visible width. The theme and type chips filter cards by their `data-theme` and `data-type` attributes.
- **Loading speed**: styles and page scripts are inlined (`astro.config.mjs`), so the first paint waits only for the HTML. From 641px up the home page's first screen stays hidden until all of it has arrived, so the centred hero does not jump. Images are lazy and come in several widths: lists load small thumbnails (320px on phones), the publication page the full figure. `clampAll()` in the home-page script measures all cards in step, one reflow per round; do not read layout and write text card by card there. `public/_headers` lets browsers keep the hashed files in `/_astro/` for a year.
- **Hero skyline** (`src/components/HeroSkyline.astro`): the text drawing in the hero's bottom-right corner, shown from 1000px up, and at full width under the lede on phones. It is an inline SVG built at build time from content: PKU's West Gate is set in team members' names (`name.en` and `nickname`), never split across rows, the CBD towers and the ground line in publication titles and venue names. The base of the buildings lines up with the stat labels and the ground line hangs below. The page sets `--sky` (the drawing's width) on `.hero`, and the lede's right padding is derived from it so the text stays clear of the tall towers.
- **Phones** (up to 640px, one breakpoint in every component; `.phone-only` and `.wide-only` in `global.css` switch elements): the same HTML with its own layout, designed at 440 × 956.
  - Header (`Base.astro`): logos and language on the first row (`--logo-row`, scrolls away), the five section tabs on the second (`--head-h`, sticky); 111px in all at the top of the page. The home-page script marks the section being read with `aria-current`; News and Join are both marked while both are in view.
  - Publications: the same `ProjectRow` articles as 130px rows, four to a page (`PER_PAGE`), in a track that snaps sideways. `layoutPhone()` builds the pages and only rebuilds them when the set of rows changes. The theme and type buttons under the list open a `Sheet`; one tap picks, closes it and returns to the heading. The filter and page are kept in `sessionStorage` and restored on browser back; the "back" link on publication and person pages uses browser back when the reader came from that page.
  - Team: photo and name only. `data-sheet="member-<id>"` on the card's `.hit` link (stretched over the card; from 641px up the name sits above it as plain text, so it can be selected) opens the `MemberSheet` bottom sheet (a native `<dialog>`), which holds interests, `bioShort` (or `bio`), links and publications. Without the script the link opens the person page.
- **Publication page** (`publications/[slug].astro`, URL `/publications/<id>/`): cover, summary, links, lab members and other projects in the same theme.
- **Person page** (`team/[id].astro`, URL `/team/<id>/`): profile (a person's `portrait` photo, or failing that the PI's avatar, uses the home page's 4:5 portrait crop, everyone else the round avatar; an optional `motto` sits under the name; the `bio` under the interests is Markdown, rendered by `src/lib/markdown.ts` into a `.prose` block styled in `global.css`; the home page's PI block uses the same) and the person's projects as `ProjectRow` list items (`layout="row"`): meta, venue, title, then the author line as the paper prints it (the `authors` field; for a Chinese-language paper the `(English name)` after each Chinese name is dropped), the full abstract and links. With any `cv` section filled in (`education`, `experience`, `projects`, `awards`, `teaching`, `service`; entries of `period`, `title`, `role`, `detail`, `url`), the sections follow the publications and a section bar (`.secnav`) sits under the profile: it sticks below the site header (61px, `--head-h` on phones), scrolls sideways when it runs out of room, and a small script marks the section being read with `aria-current`. On phones the photo floats to the left of the name on every person page (96px portrait, 88px avatar) and everything from the motto down runs the full width.
- **Old URLs** (`people/[id].astro`, `projects/[slug].astro`): redirect pages from the pre-rename `/people/` and `/projects/` URLs; they are left out of the sitemap. Old home anchors `#people` and `#projects` are mapped to `#team` and `#publications` by the home-page script.

## Deployment

Work on a branch and open a pull request; `check.yml` runs `npm run check` and `npm run build` on it. Merging to `main` does **not** publish anything: `main` collects merged changes until the next release.

To release, tag the commit on `main` and push the tag; `deploy.yml` runs on any `v*` tag, builds that commit and publishes it a few minutes later. A release happens only when the site admin asks for it.

Tags are semantic versions `vMAJOR.MINOR.PATCH`, counting up from the last tag (`git tag --sort=-v:refname | head -1`); `v1.0.0` (December 2026) is the first:

| Bump | When | Example |
| --- | --- | --- |
| PATCH | content only (members, projects, news) and small fixes | `v1.0.0` → `v1.0.1` |
| MINOR | new features or visible layout/style changes | `v1.0.1` → `v1.1.0` |
| MAJOR | redesign, or URL / content-schema changes that break old links or files | `v1.4.2` → `v2.0.0` |

```bash
git switch main && git pull
git tag v1.0.1
git push origin v1.0.1
```

`gh release create v1.0.1 --target main --generate-notes` does the same and also writes a GitHub Release listing the merged PRs. To roll back, re-run the workflow for an older tag (Actions → Deploy site → Run workflow, pick the tag) or roll back in the Cloudflare Pages dashboard. Deployment uses repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

The site is served at **https://urbanvis.org/** (custom domain since December 2026) via Cloudflare Pages (`urbanvis.pages.dev`). No `CNAME` file is needed in `public/`. `site` in `astro.config.mjs` is `https://urbanvis.org`, so the sitemap and absolute URLs use the domain; change it together with the Cloudflare Pages custom domain setting if the domain ever moves.
