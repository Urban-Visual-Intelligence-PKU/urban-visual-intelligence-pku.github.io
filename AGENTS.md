# Working in this repository

This is the website of the Urban Visual Intelligence Lab at Peking University: an Astro static site, bilingual (Chinese at `/`, English at `/en/`), deployed to Cloudflare Pages at https://urbanvis.org/ by `.github/workflows/deploy.yml` when a `v*` release tag is pushed (merging to `main` does not deploy; see Deployment in `docs/DEVELOPMENT.md`). `README.md` faces the public; development notes are in `docs/DEVELOPMENT.md`, contributor rules in `CONTRIBUTING.md` and the member tutorial in `docs/TUTORIAL.md`.

Talk to lab members in the language they use, usually Chinese.

## Two kinds of change

- **Content** (people, projects, news) lives in `src/content/` and is validated by `src/content.config.ts`. When a member asks to add a paper, a dataset, themselves or a news item, use the `add-lab-content` skill in `.agents/skills/add-lab-content/SKILL.md` and follow it; it limits the change to `src/content/`.
- **Site code** (layouts, components, pages, styles, schema) follows `docs/DEVELOPMENT.md`.

## Rules

- **Literal first.** A content field whose values can be listed (role, title, position, honorific, type, theme …) is a literal: a `z.enum` or `reference` in the schema, with the wording of each value in `src/i18n/index.ts`, never free text. When a value is missing, extend the list (`src/lib/positions.ts` for titles and positions) instead of loosening the field. Free text is only for what a person writes themselves (interests, bio, motto, CV entries) or what an official record states (paper titles, authors, venues, institution names).
- Every free-text field in content is `{ en, zh }` with `en` required. UI strings go in `src/i18n/index.ts` for both languages, never hard-coded in components.
- Colors and fonts come only from the tokens in `src/styles/global.css`. The site is light only, with no dark mode. Check new UI at desktop and phone widths.
- Text wraps only where it runs out of room: no `max-width` in `em`/`ch` on text blocks, no `text-wrap: balance`.
- Project titles are exactly as published, without venue prefixes such as `[NeurIPS 2026]`; the venue goes in `venue`.
- Never invent facts about papers or people. Authors, venue, dates and links come from the paper's official record (Crossref, arXiv, publisher page) or from the person; names, years and roles that are not on record are asked, not guessed.
- When a content field changes, update `src/content.config.ts`, `CONTRIBUTING.md`, `docs/TUTORIAL.md` and `.agents/skills/add-lab-content/SKILL.md` together.
- `src/content/themes.yaml` is an admin decision.

## Before committing

Run `npm run check && npm run build`; both must pass. Work on a branch and open a pull request against `main`; do not push to `main` directly and do not merge a pull request unless asked to.

**Pushing a tag publishes; merging a pull request does not.** Merged changes wait on `main` until a release tag `vMAJOR.MINOR.PATCH` (semver, e.g. `v1.0.1`) is pushed. Never push a tag without the site admin's go-ahead. Version rules and commands are under Deployment in `docs/DEVELOPMENT.md`.

## Agent setup

This file is the single source of instructions for every coding agent. `CLAUDE.md` only points here. Skills live once in `.agents/skills/`, which Codex reads; `.claude/skills` is a symlink to it for Claude Code. Edit skills under `.agents/skills/`.
