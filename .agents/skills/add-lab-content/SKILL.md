---
name: add-lab-content
description: Add or update a lab member, project (paper, dataset, code, demo) or news item on the Urban Visual Intelligence Lab website. Use when a lab member says things like "把我的论文加到主页", "add my paper to the lab website", "添加我自己到成员页", "更新我的头像/简介", "发一条实验室动态", or pastes a paper link and asks to put it on the site.
---

# Add content to the lab website

The site is an Astro static site. Lab members contribute by adding files under `src/content/` and opening a PR. `CONTRIBUTING.md` is the source of truth for every field; read it first and follow it exactly. This skill is the interactive procedure around it.

Talk to the user in the language they use (usually Chinese).

## Ground rules

- Only create or edit files under `src/content/`. Never touch `src/components/`, `src/layouts/`, `src/pages/`, `src/styles/`, `src/i18n/`, `astro.config.mjs` or workflows. If the user wants a layout change, tell them to open an issue for the site admin.
- Never edit another member's person file or project unless the user is a listed member of that project and only adds themselves to `members`.
- Never invent facts. Authors, venue, year, date and links must come from the user or from the paper's official page (DOI, arXiv, publisher page). If you look something up, show it to the user and get confirmation before writing it.
- Do not guess Chinese names, years of study or roles. Ask.
- Do not change `themes.yaml`; it is an admin decision.

## 1. Find out what to add

Ask which of these the user wants (can be several):

- **Themselves as a member** (first contribution): needs a file in `src/content/people/`.
- **A project**: a folder in `src/content/projects/`.
- **A news item**: an entry appended to `src/content/news.yaml`.

Check whether the user already has a person file: `ls src/content/people/`. Every project needs at least one existing member id, so add the person first if missing.

## 2. Collect the information

### Person

Ask for: English name (`name.en` is always pinyin, given name first, e.g. `Ruiqi Wang`; never an English name), Chinese name (optional), an English name they go by (optional `nickname`, e.g. `Riki Wang`; shown after the name on both language pages; English pages show no second name without it), role (`pi | postdoc | phd | master | undergrad | alumni`), start year, research interests in English and Chinese, avatar image path, optional `bio` in English and Chinese, and optional links (GitHub, homepage, Hugging Face, Google Scholar, ORCID) and email. Optional `noindex: true` hides the person's `/team/<id>/` page from search engines (`<meta name="robots" content="noindex">`) and excludes it from the sitemap.

`bio` is a short introduction in Markdown (paragraphs, bold, links, `-` and `1.` lists; raw HTML is shown as text), shown under the interests on the person page and, for the PI, on the home page. Write multi-line bios as YAML block scalars (`en: |`) with a blank line before and after each list. Use only what the person wrote; do not compose a bio for them. Optional `bioShort` (`{ en, zh }`, one or two sentences, about 60 Chinese characters at most) replaces `bio` on phones; without it phones show `bio`. Offer it when the bio is long, and have the person confirm the wording.

Optional person-page extras, added only when the person asks for them and only from what they give you: `portrait` (an upright photo in `src/content/people/avatars/`, shown as a 4:5 portrait on the person page in place of the round avatar; cards keep `avatar`), `motto` (one line under the name; `en` and `zh` need not be translations of each other) and `cv` (sections `education`, `experience`, `projects`, `awards`, `teaching`, `service`, shown after the publications in that order, with a section bar under the profile). Each `cv` entry has `title` (required, `{ en, zh }`), and optional `period` (free text such as `2023 – 2026`; `{ en, zh }` when the languages differ, e.g. `2026 – present` / `2026 – 至今`), `role`, `detail` (one or two plain-text sentences) and `url`. Keep entries to one or two lines; never fill in dates, titles or employers the person did not state.

On the fixed-size member card, research interests take line 1 and links line 2; interests that run long spill onto line 2 and push the links out (links are cut first). The card shows no project chips; projects are listed on the person page. Write English interests in title case (every word capitalized except small words such as `and`, `for`, `of`; keep names like `GeoAI` and `LLMs` as they are) and separate different interests with semicolons, never commas: `GeoAI; Urban Data Science; Urban Perception and Spatial Reasoning`. In Chinese, separate them with `；`, never `、`. Always fill in both languages (without `zh` the Chinese page shows the English text), and translate English terms in `zh`: Agent → 智能体, LLM → 大语言模型, GeoAI → 地理空间人工智能; only established abbreviations such as GIS stay. Put the user's wording into this format without asking. Keep interests to keywords; if the user gives a long sentence, propose a keyword version and put the full sentence in `bio`. See "成员卡片规范" in CONTRIBUTING.md.

For past members (`role: alumni`, headed 过往成员 / Past members), set `honorific` (`dr` or `prof`; shown as 博士 / 教授 after the Chinese name and Dr. / Prof. before the English one) and `now` (`position`, one of `professor` / `associate-professor` / `assistant-professor` / `research-fellow` / `postdoc` / `phd`, plus `org` as `{ en, zh }`, e.g. `position: research-fellow` with `National University of Singapore` / `新加坡国立大学`; shown under the name in place of `title`). Take `now` from the person or their own homepage; if it is not known, leave it out and never write 已毕业.

Fields with a fixed list of values (`role`, `title`, `honorific`, `now.position`, `type`, `theme`) take only those values; never write free text there. If none fits, tell the user that a new option has to be added to `src/lib/positions.ts` and `src/i18n/index.ts` as a site-code change.

Id = lowercase `given-family`, e.g. `ruizhe-ou`. Confirm it with the user: it appears in URLs and cannot change later.

### Project

Ask for a paper link (DOI, arXiv, IEEE, GitHub) first. If one is given, fetch the official metadata (title, full author list, venue, date). For arXiv use `https://arxiv.org/abs/<id>` and read the `citation_*` meta tags; for a DOI use `https://api.crossref.org/works/<doi>`. Show what you found and ask the user to confirm.

Then collect:

- `theme`: show the options from `src/content/themes.yaml` (id + Chinese name) and let the user pick one.
- `type`, by the paper's main contribution (see 「成果类型」 in CONTRIBUTING.md):
  - `model`: a new AI/ML model, architecture, training or alignment method, agent, or optimization algorithm.
  - `method`: a reusable applied method for an urban task (measurement, mapping, sensing, planning or visualization pipeline, index or system).
  - `empirical`: urban-science findings in real cities, or an empirical audit of urban data or AI models.
  - `dataset`: the main deliverable is an open dataset, data product or benchmark. A model paper that also releases data stays `model`/`method`.
  - `review`: review, survey, perspective, commentary, editorial, book, chapter or encyclopedia entry.
  Suggest one and confirm with the user.
- `short`: a short name, at most 24 characters, usually the method or dataset name (`GeoPix`). Suggest one and confirm; omit it if the user has none.
- `members`: lab members among the authors, as person ids. Every id must exist in `src/content/people/`. If a co-author from the lab has no person file yet, list them in `authors` only and tell the user that person can add themselves later.
- `summary` in English and Chinese: 2–3 sentences, plain language, not the full abstract. Offer to draft both from the abstract, then let the user edit.
- Cover image: the paper's teaser or framework figure, landscape, ideally about 16:10.
- Links: paper, arxiv, code, dataset, demo, project, video (only those that exist).

Project id = short lowercase hyphenated name, usually the method name (`geopix`) or a few keywords (`street-view-safety`). Confirm with the user.

### News

Collect date, English and Chinese text (one sentence each), optional link. Id = `YYYY-MM-keyword`, unique in the file.

## 3. Prepare images

Images must be under 2 MB and at most about 2000 px wide. Check size with `ls -la`. If too large, resize with whatever is available (`sips -Z 2000` on macOS, `magick input -resize 2000x2000\> output`, or `ffmpeg -i in.png -vf scale='min(2000,iw)':-1 out.jpg`). If no tool is available, ask the user to export a smaller version.

Copy images into place:

- Avatar: `src/content/people/avatars/<person-id>.jpg`
- Cover: `src/content/projects/<project-id>/cover.<ext>`

## 4. Write the files

Use the exact templates in `CONTRIBUTING.md`. Requirements:

- Every user-facing text field is `{ en, zh }`; `en` is required, `zh` optional.
- Quote titles that contain a colon.
- Use the title exactly as published; no venue prefix such as `[NeurIPS 2026]` (the venue goes in `venue`).
- `date` is `YYYY-MM` or `YYYY-MM-DD`.
- Write emails normally with `@`.
- Look at an existing project such as `src/content/projects/geopix/index.md` as a reference for formatting.

## 5. Validate

If Node.js 22+ is available:

```bash
npm install        # first time only
npm run check      # schema, member ids, image sizes, file names
npm run build      # must finish without errors
```

Fix every error and rerun until both pass. Then offer `npm run dev` so the user can look at `http://localhost:4321/` (zh) and `http://localhost:4321/en/` (en), including the new project page `/publications/<id>/` and their person page `/team/<id>/`.

If Node is not available, say so; CI runs the same checks on the PR.

## 6. Open the PR

Only after the user confirms the content:

1. Create a branch from `main`: `add/<person-id>-<project-id>` (or `update/<person-id>-profile`, `news/<id>`).
2. Stage only the files you created or changed under `src/content/`. Run `git status` and make sure nothing else is included.
3. Commit with a message such as `Add project: GeoPix` or `Add member: Ruizhe Ou`.
4. Push and open a PR with `gh pr create`. In the description list what was added and the pages to look at. Do not merge it yourself.

Tell the user the PR link and that, once an admin merges it, the change goes live with the next release (an admin pushes a `v*` tag).


## Basic member roster and entry year

`interests` is optional for basic member records. Use `enrollmentYear` for the displayed entry year (入学年份); omit unknown years. Entry years display as a labeled year, without a date range. `since` / `until` remain legacy metadata. The `assistant` role is for research assistants. Use `title` for specific distinctions; it takes only `pku-assistant-professor`, `boya-postdoc` or `direct-phd`. Existing profiles and links should be preserved when updating the roster.

## 成果收录与展示

仅当 `members` 包含 `fan-zhang`、`lei-wang` 或 `yong-li` 时，成果才进入首页、统计、相关推荐和独立成果页。其他成果只在参与者的 `/team/<id>/` 展示。核实实际署名后再关联成员，不能只凭同名判断。

`cover` 可选。用 `summary.en`、`summary.zh` 撰写忠实的双语学术摘要。用英文逗号分隔完整的 `authors`，按原文排序。`venue` 只填正式刊会或 arXiv，不写接收日期。正式论文链接放在 `links.paper`，预印本放在 `links.arxiv`。可选的 `links.code`、`links.dataset`、`links.model` 分别指向代码、数据集和已发布的模型。没有资源时省略对应字段。

成员的 `links.homepage` 只填自建个人网站（含 GitHub Pages）。学校介绍页用 `links.profile`，GitHub 账号用 `links.github`，Google Scholar 用 `links.scholar`。仅有出版年份时，`date` 写带引号的年份，如 `"2023"`。
