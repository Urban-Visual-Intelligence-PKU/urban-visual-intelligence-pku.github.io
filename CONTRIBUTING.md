# 贡献指南：给实验室主页添加内容

这份文档写给实验室的每一位成员。你只需要新增或修改**自己的**几个文件，然后提交 Pull Request（PR）。PR 通过自动检查、经管理员合并后，会在下一次发布时上线。

> 第一次操作可以先看 [docs/TUTORIAL.md](docs/TUTORIAL.md) 的分步教程（含 GitHub 网页操作）。
>
> 用 Claude Code 或 Codex 的同学可以直接说「帮我把这篇论文加到实验室主页」，项目自带的 `add-lab-content` skill 会按本文档一步步带你完成。

## 网站是怎么组织的

页面顺序是 **研究方向 → 项目与成果 → 成员**。每个项目属于一个研究方向，并列出参与的实验室成员；每个成员的页面会自动列出他参与的全部项目。所以你只需要：

1. 有一个自己的成员文件（第一次贡献时创建）；
2. 每个成果（论文、数据集、代码、演示）建一个项目文件夹。

```
src/content/
  themes.yaml                   研究方向（由管理员维护，不要随意修改）
  news.yaml                     动态（可以追加一条，不要改别人的）
  people/
    <你的-id>.yaml              你的成员信息
    avatars/<你的-id>.jpg       你的头像
  projects/
    <项目-id>/
      index.md                  项目信息
      cover.jpg                 封面图（论文主图或效果图）
```

网站是中英双语的：中文在 `/`，英文在 `/en/`。所有展示给读者的文字都写成 `{ en, zh }` 两种语言：**`en` 必填，`zh` 选填**，缺 `zh` 时中文页面会显示英文。

## 第一次：添加你自己

文件名就是你的 id，用「名-姓」的小写拼音并用连字符连接，例如 `ruizhe-ou.yaml`。这个 id 会出现在网址里（`/team/ruizhe-ou/`），项目也用它来引用你，**创建后不要再改**。

```yaml
# src/content/people/ruizhe-ou.yaml
name:
  en: Ruizhe Ou
  zh: 区睿哲            # 选填
# nickname: Riki Wang  # 选填，平时用的英文名（name.en 一律写拼音「名 姓」）；显示在中英文页面姓名后面
role: phd               # pi | postdoc | phd | master | undergrad | alumni
since: 2024             # 入学或入组年份，选填
# until: 2028           # 毕业年份，毕业后再填，同时把 role 改成 alumni
interests:               # 显示在成员卡片上，写法和长度要求见下方「成员卡片规范」
  en: Multimodal LLMs for Remote Sensing
  zh: 面向遥感的多模态大模型
# bio:                  # 个人简介，选填，同样是 en/zh；支持 Markdown（见下方「个人简介」）
# bioShort:             # 手机端简介，选填，同样是 en/zh；填了以后手机上用它代替 bio（见下方「个人简介」）
# portrait / motto / cv # 个人页的竖版照片、座右铭和履历栏目，选填（见下方「个人页的更多内容」）
# honorific: dr         # 过往成员的称谓，选填，dr | prof；中文显示为姓名后的「博士 / 教授」，英文显示为姓名前的 Dr. / Prof.
# title: direct-phd     # 比 role 更具体的称呼，选填，只能选 pku-assistant-professor | boya-postdoc | direct-phd
# now:                  # 过往成员（role: alumni）目前的职位和单位，选填；显示在姓名下方，代替 title
#   position: postdoc   # 只能选 professor | associate-professor | assistant-professor | research-fellow | postdoc | phd
#   org: { en: University of Vienna, zh: 维也纳大学 }
avatar: ./avatars/ruizhe-ou.jpg   # 选填；不填会显示姓名首字母
# email: name@pku.edu.cn         # 选填，正常写 @
# noindex: true                   # 选填，设为 true 时个人页不进搜索引擎和 sitemap
links:                  # 都是选填
  github: https://github.com/Norman-Ou
  # homepage: https://...
  # huggingface: https://huggingface.co/...
  # scholar: https://scholar.google.com/citations?user=...
  # orcid: https://orcid.org/...
```

### 个人简介（bio）

`bio` 显示在个人页上研究领域的下面（课题组负责人的简介也显示在主页上）。它按 **Markdown** 显示，可以写段落、**加粗**、链接、无序列表（`-`）和有序列表（`1.`）。多行内容在 `en:` / `zh:` 后面写 `|`，下面的行统一缩进；列表前后各空一行。不支持 HTML 标签。

```yaml
bio:
  en: |
    PhD student working on **remote sensing multimodal LLMs**. Current focus:

    1. Unified generative learning for perception
    2. UAV video understanding

    - Homepage: [example.com](https://example.com)
  zh: |
    博士生，研究**遥感多模态大模型**。目前关注：

    1. 统一生成式感知学习
    2. 无人机视频理解
```

只有一段话时也可以直接写在一行里：`en: I study urban visual representation.`

`bio` 比较长时，可以再写一份 `bioShort`（手机端简介，一两句话，中文 60 字以内为宜）。宽度 640px 以内的手机屏幕上用它代替 `bio`，电脑上仍显示 `bio`；没写时手机上也显示 `bio`。

```yaml
bioShort:
  en: PhD student working on remote sensing multimodal LLMs.
  zh: 博士生，研究遥感多模态大模型。
```

更多例子和容易写错的地方见 [TUTORIAL.md 的「写个人简介」](docs/TUTORIAL.md#写个人简介bio)。

### 个人页的更多内容（portrait、motto、cv）

这三项都是选填，只影响个人页（`/team/<你的 id>/`），首页卡片不变。

- `portrait`：竖版照片。填了以后个人页用它代替圆形头像，按 4:5 裁切显示。建议至少 640×800 像素，人在画面中间，放在 `src/content/people/avatars/`。
- `motto`：一句座右铭，显示在姓名下面。`en` 和 `zh` 不必互为翻译。
- `cv`：履历栏目，显示在「学术成果」后面。可以填 `education`（教育经历）、`experience`（工作经历）、`projects`（项目经历）、`awards`（荣誉奖项）、`teaching`（教学与指导）、`service`（社会实践），只填需要的。填了任意一个，简介下面会出现一条栏目导航。

每个栏目是一个列表，按你写的顺序显示。每一条有 `title`（学校、单位、项目或奖项，必填）、`period`（时间，自由书写）、`role`（学位、职位或角色，显示在 title 后面）、`detail`（一两句说明，纯文字）、`url`（给 title 加链接）。

```yaml
portrait: ./avatars/ruizhe-ou-portrait.jpg
motto:
  en: Build the thing right.
  zh: 把事情做对。
cv:
  education:
    - period: { en: 2026 – present, zh: 2026 – 至今 }   # 中英文不同时分开写
      title: { en: Peking University, zh: 北京大学 }
      role: { en: PhD student, zh: 博士研究生 }
      detail:
        en: Institute of Remote Sensing and GIS
        zh: 遥感与地理信息系统研究所
  awards:
    - period: 2024                                      # 中英文相同时直接写
      title: { en: Some Award, zh: 某某奖 }
```

头像要求：正方形或接近正方形，至少 400×400 像素，小于 2 MB，放在 `src/content/people/avatars/`。

### 成员卡片规范

首页「团队成员」里每个人一张卡片，所有卡片**尺寸固定、完全一样大**，放不下的内容会被省略号截掉。卡片的每一部分来自这些字段：

```
┌──────────────────────────────────────────┐
│ ┌──────┐                                 │
│ │ 头像 │  区睿哲  Ruizhe Ou               │  ← avatar；name，后面是 nickname（中文页没填时为英文名）
│ └──────┘  2024–                          │  ← since / until（没填就不显示）
│ 面向遥感的多模态大模型；文生图与视频生成   │  ← 第 1 行：interests
│ GitHub ↗                                 │  ← 第 2 行：links
└──────────────────────────────────────────┘
```

interests 一行放得下时，links 单独放在第 2 行；interests 太长会接着占用第 2 行，links 跟在后面，超出的部分被截掉（links 先被截掉）。整张卡片点击后进入个人页，个人页列出你参与的全部成果。

手机上（宽度 640px 以内）卡片只显示头像和姓名，点开后从底部弹出研究领域、简介、外链和全部成果。

| 部分 | 来自 | 规则 |
| --- | --- | --- |
| 头像 | 成员文件的 `avatar` | 显示为圆角方形，裁成正方形，人脸放在画面中上部 |
| 姓名 | `name.en` / `name.zh` / `nickname` | 中文页：`name.zh` 后面跟 `nickname`（没填就跟 `name.en`）；英文页：`name.en` 后面跟 `nickname`（没填就只显示 `name.en`）；过往成员填了 `honorific` 会带上称谓（康雨豪 教授 / Prof. Yuhao Kang）；只有一行 |
| 年份 | `since` / `until` | 显示为 `2024–` 或 `2020–2024`；过往成员在这一行显示 `now`（目前的单位和职位） |
| 研究领域 + 外链 | `interests` + `links` | 第 1 行研究领域，第 2 行外链；研究领域太长会占用第 2 行，排在最后的外链最先被挤掉 |

**研究领域和外链合起来最多 2 行**，超出的部分会被截掉。研究领域中英文都要填，中文里不夹英文词（Agent 写「智能体」，GeoAI 写「地理空间人工智能」；GIS 这类通用缩写可以保留）。研究领域写关键词即可，完整介绍写在 `bio` 里（显示在个人页）。

**研究领域的英文写法**：每个单词首字母大写（and、for、of 等虚词小写，GeoAI、LLMs 等专名保持原样），不同领域之间用分号 `; ` 隔开，不用逗号。例如 `GeoAI; Urban Data Science; Urban Perception and Spatial Reasoning`。中文同样用分号 `；` 隔开，不用顿号。

| | 例子 | 结果 |
| --- | --- | --- |
| ✅ | `zh: 面向遥感的多模态大模型；文生图与视频生成` | 研究领域一行，「GitHub ↗」在第二行 |
| ✅ | `en: MLLMs for RS; T2I and T2V Generation` | 一行放下，外链在第二行完整显示 |
| ❌ | `en: Multimodal Large Language Models for Remote Sensing; Text-to-Image and Video Generation` | 独占两行，GitHub 链接被截掉 |

写完后用 `npm run dev` 打开首页看一下自己的卡片，确认外链没有被截掉。

## 添加一个项目

项目文件夹名就是项目 id，用小写英文单词加连字符，例如 `geopix`、`street-view-safety`。它会出现在网址里（`/publications/geopix/`），**创建后不要再改**。

```md
---
# src/content/projects/geopix/index.md
title:
  en: "GeoPix: A Multimodal Large Language Model for Pixel-level Image Understanding in Remote Sensing"
  # 标题按论文原样，不要加 "[NeurIPS 2026]" 这类发表处前缀，发表处写在 venue
  # zh: 中文标题，选填。论文一般只写英文标题
short: GeoPix            # 简称（方法名或数据集名）；选填，最多 24 个字符
theme: foundation        # 必须是 themes.yaml 里的某个 id：foundation | geoagent | sensing | perception | mobility | climate
type: model              # model | method | empirical | dataset | review：按主要贡献选，见下方「成果类型」
year: 2025
date: 2025-05            # 发表或发布日期，用于排序；YYYY-MM 或 YYYY-MM-DD
venue: IEEE Geoscience and Remote Sensing Magazine   # 选填
authors: Ruizhe Ou, Yuan Hu, Fan Zhang, Jiaxin Chen, Yu Liu   # 完整作者列表，按论文原样，包括外单位作者
members: [ruizhe-ou, fan-zhang]   # 参与的实验室成员 id，必须在 people/ 下存在
summary:
  en: >-
    两到三句话，说清楚做了什么、为什么重要。不要直接粘贴整段摘要。
  zh: >-
    中文版本。
cover: ./cover.jpg
coverAlt:                # 选填，图片说明，会显示在项目页的图下方
  en: ...
  zh: ...
links:                   # 都是选填，有哪个填哪个
  paper: https://doi.org/...
  arxiv: https://arxiv.org/abs/...
  code: https://github.com/...
  # dataset / demo / project / video
---

（正文选填。可以用 Markdown 写更详细的介绍，会显示在项目页的摘要下方。）
```

### 成果类型

`type` 按论文的**主要贡献**选一个：

| type | 中文 | 什么时候选 |
| --- | --- | --- |
| `model` | 模型 | 提出新的 AI/机器学习模型、架构、训练或对齐方法、智能体或优化算法 |
| `method` | 方法 | 针对某个城市任务、可复用的测度、制图、感知、规划或可视化流程、指标或系统 |
| `empirical` | 实证 | 在真实城市中发现规律、机制或社会环境效应，或实证评测城市数据与 AI 模型的偏差 |
| `dataset` | 数据 | 主要成果是公开的数据集、大尺度数据产品或评测基准（benchmark） |
| `review` | 综述 | 综述、观点、评论、社论、专著、章节或百科词条 |

提出模型同时发布数据集的论文，按模型算 `model`（或 `method`）；只有数据本身就是主要成果时才选 `dataset`。为回答科学问题而做的全国或全球制图算 `empirical`。

封面图要求：

- 用论文的主图（teaser / framework 图）或效果图，横向，宽高比接近 16:10；
- 宽度 1200 到 2000 像素，**小于 2 MB**（网站会自动压缩成 webp，但仓库里也不要放大文件）；
- 格式 jpg、png 或 webp。

## 添加一条动态

在 `src/content/news.yaml` 末尾追加，`id` 用「日期-关键词」保证唯一：

```yaml
- id: 2026-11-geopix-accepted
  date: 2026-11-02
  text:
    en: GeoPix was accepted by IEEE GRSM.
    zh: GeoPix 被 IEEE GRSM 接收。
  link: /publications/geopix/   # 选填
```

## 本地预览（可选）

需要 Node.js 22 或更高版本：

```bash
npm install
npm run dev        # 打开 http://localhost:4321 预览，改文件会自动刷新
npm run check      # 提交前运行：检查字段、成员 id、图片大小
npm run build      # 完整构建一次，确认没有报错
```

不想装 Node 也可以：直接提交 PR，GitHub 会自动运行检查，失败时在 PR 页面的 Checks 里能看到具体原因。

## 提交流程

1. 从 `main` 新建分支，例如 `add/ruizhe-ou-geopix`；
2. 只新增或修改你自己的文件；
3. 提交 PR，标题写清楚，例如「添加项目：GeoPix」；
4. 等待自动检查通过，管理员审核后合并；管理员发布新版本（打 tag）后网站更新。

## 规则

- **不要修改** `src/components/`、`src/layouts/`、`src/pages/`、`src/styles/` 和 `src/i18n/`。页面外观需要调整时请提 issue，由管理员统一修改。
- **不要修改别人的** 成员文件和项目文件。项目有多位实验室作者时，由一位同学建项目，其他人的 id 写进 `members` 即可。
- 内容要真实：作者、期刊会议、年份以正式发表的版本为准；未公开的工作不要放。
- 不要提交大文件。单张图片小于 2 MB；数据集、视频、模型权重放在外部（GitHub Release、HuggingFace、B 站等），在 `links` 里给链接。

## 二期：项目可视化（草案）

二期会在每个项目页留出位置，放作者自己开发的交互可视化。规范还在讨论中，当前的方向是：

- 可视化放在项目自己的目录 `src/content/projects/<项目-id>/viz/` 里，作为一个 Astro 岛组件嵌入项目页，不允许修改公共代码；
- 推荐的技术栈：原生 JS / Canvas、D3、MapLibre GL、deck.gl、Three.js；
- 颜色和字体使用站点的 CSS 变量（`--ink`、`--muted`、`--accent`、`--line` 等），并同时适配浅色和深色模式；
- 页面加载时先显示静态的结果图，交互内容在滚动到可见时才加载；
- 单个项目的代码和数据合计控制在 5 MB 以内，更大的数据（瓦片、GeoJSON、视频）放到外部存储并按需加载。

正式规范定稿后会更新本节。


## 固定选项与自由填写

能列举的字段只能从固定选项里选，中英文由网站统一显示：`role`、`title`、`honorific`、`now.position`、`type`、`theme`。没有合适的选项时，在 `src/lib/positions.ts` 加一项，并在 `src/i18n/index.ts` 写好中英文，不要改成自由文本。只有本人自己写的内容（研究领域、简介、座右铭、履历）和正式记录里的内容（论文标题、作者、期刊会议、单位名称）可以自由填写。

## Basic member roster and entry year

`interests` is optional for basic member records. Use `enrollmentYear` for the displayed entry year (入学年份); omit unknown years. Entry years display as a labeled year, without a date range. `since` / `until` remain legacy metadata. The `assistant` role is for research assistants. Use `title` for specific distinctions; it takes only `pku-assistant-professor`, `boya-postdoc` or `direct-phd`. Existing profiles and links should be preserved when updating the roster.

## 成果收录与展示

仅当 `members` 包含 `fan-zhang`、`lei-wang` 或 `yong-li` 时，成果才进入首页、统计、相关推荐和独立成果页。其他成果只在参与者的 `/team/<id>/` 展示。核实实际署名后再关联成员，不能只凭同名判断。

`cover` 可选。用 `summary.en`、`summary.zh` 撰写忠实的双语学术摘要。用英文逗号分隔完整的 `authors`，按原文排序。`venue` 只填正式刊会或 arXiv，不写接收日期。正式论文链接放在 `links.paper`，预印本放在 `links.arxiv`。可选的 `links.code`、`links.dataset`、`links.model` 分别指向代码、数据集和已发布的模型。没有资源时省略对应字段。

成员的 `links.homepage` 只填自建个人网站（含 GitHub Pages）。学校介绍页用 `links.profile`，GitHub 账号用 `links.github`，Google Scholar 用 `links.scholar`。仅有出版年份时，`date` 写带引号的年份，如 `"2023"`。
