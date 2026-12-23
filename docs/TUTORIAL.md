# 修改教程：添加个人和项目

这份教程一步步演示怎么把自己和自己的成果加到实验室主页。字段的完整说明和规则见 [CONTRIBUTING.md](../CONTRIBUTING.md)，本教程只讲操作流程。

改完提交一个 Pull Request（PR）。PR 通过自动检查、管理员合并后，在下一次发布时更新到 [网站](https://urbanvis.org/)。

有三种做法，任选一种：

| 做法 | 需要准备 | 适合 |
| --- | --- | --- |
| A. 让 Claude Code 或 Codex 帮你做 | Claude Code 或 Codex、本地 clone | 推荐，最省事 |
| B. 在 GitHub 网页上直接改 | 只要一个 GitHub 账号 | 不想装环境 |
| C. 本地手动改 | Git、Node.js 22+ | 想先在本地预览 |

## A. 让 Claude Code 或 Codex 帮你做

```bash
git clone git@github.com:Urban-Visual-Intelligence-PKU/urban-visual-intelligence-pku.github.io.git
cd urban-visual-intelligence-pku.github.io
claude   # 或 codex
```

然后直接说需求，例如：

- 「把我加到实验室主页，我叫 Ruizhe Ou，博士生，2024 年入组，GitHub 是 https://github.com/Norman-Ou」
- 「把这篇论文加到实验室主页：https://arxiv.org/abs/xxxx.xxxxx」

仓库自带的 `add-lab-content` skill 会问你缺的信息，建好文件、跑检查、帮你提 PR。头像和封面图请提前准备好文件路径。

## B. 在 GitHub 网页上直接改

不用装任何东西。没有仓库写权限也可以，GitHub 会自动帮你 Fork 并提 PR。

### B1. 添加个人

1. 打开仓库，进入 `src/content/people/` 目录，点右上角 **Add file → Create new file**。
2. 文件名填 `<名-姓>.yaml`，全小写拼音，例如 `ruizhe-ou.yaml`。这就是你的 id，以后不要改。
3. 粘贴下面的模板，按自己的情况修改（`#` 后面是注释，不需要的行可以删掉）：

    ```yaml
    name:
      en: Ruizhe Ou
      zh: 区睿哲
    # nickname: Riki Wang   # 选填，平时用的英文名（name.en 一律写拼音），会显示在姓名后面
    role: phd               # pi | postdoc | phd | master | undergrad | alumni
    since: 2024             # 入组年份
    interests:
      en: Multimodal LLMs for Remote Sensing
      zh: 面向遥感的多模态大模型
    # bio:                  # 选填，个人简介，显示在个人页；支持 Markdown 列表，写法见下方「写个人简介」
    #   en: |
    #     PhD student working on remote sensing multimodal LLMs. Current focus:
    #
    #     1. Unified generative learning for perception
    #     2. UAV video understanding
    #   zh: |
    #     博士生，研究遥感多模态大模型。目前关注：
    #
    #     1. 统一生成式感知学习
    #     2. 无人机视频理解
    # bioShort:             # 选填，手机端简介，同样是 en/zh；填了以后手机上用它代替 bio
    # portrait / motto / cv # 选填，个人页的竖版照片、座右铭和履历栏目，见下方「写个人简介」
    # honorific / now       # 选填，离开课题组后（role: alumni）用：称谓 dr | prof，以及目前的职位（固定选项）和单位（en/zh），写法见 CONTRIBUTING.md
    # noindex: true         # 选填，设为 true 时个人页不进搜索引擎和 sitemap
    avatar: ./avatars/ruizhe-ou.jpg   # 没有头像就删掉这一行
    links:
      github: https://github.com/Norman-Ou
      # homepage / huggingface / scholar / orcid 也可以填，会显示在成员卡片上
    ```

4. 点 **Commit changes…**，选择 **Create a new branch**（分支名例如 `add/ruizhe-ou`），然后点 **Propose changes**。
5. 上传头像：切换到刚建的分支，进入 `src/content/people/avatars/`，点 **Add file → Upload files**，上传 `ruizhe-ou.jpg`，提交到同一个分支。头像要求：接近正方形，至少 400×400 像素，小于 2 MB，文件名与 `avatar` 一致。
6. 点 **Create pull request**，标题写「添加成员：Ruizhe Ou」。

研究领域的英文每个单词首字母大写（and、for、of 等虚词小写），不同领域之间用分号 `; ` 隔开，例如 `GeoAI; Urban Data Science`；中文用 `；` 隔开，不用顿号。中英文都要填，中文不夹英文词：Agent 写「智能体」，LLM 写「大语言模型」，GeoAI 写「地理空间人工智能」；GIS 这类通用缩写可以保留。

成员卡片上，研究领域和外链合起来最多两行，成果标签最多两行，超出的部分会被截掉。卡片每一部分对应哪个字段、好坏例子，见 [CONTRIBUTING.md 的「成员卡片规范」](../CONTRIBUTING.md#成员卡片规范)。

### B2. 添加项目

1. 进入 `src/content/projects/`，点 **Add file → Create new file**。
2. 文件名填 `<项目-id>/index.md`，例如 `geopix/index.md`。输入 `/` 时 GitHub 会自动建出文件夹。项目 id 用小写英文加连字符，以后不要改。
3. 粘贴模板并修改：

    ```md
    ---
    title:
      en: "GeoPix: A Multimodal Large Language Model for Pixel-level Image Understanding in Remote Sensing"   # 按论文原样，不加 [会议 年份] 前缀
    short: GeoPix            # 简称，显示在成员卡片上，最多 24 个字符
    theme: foundation        # foundation | geoagent | sensing | perception | mobility | climate
    type: model              # model 模型 | method 方法 | empirical 实证 | dataset 数据 | review 综述
    year: 2025
    date: 2025-05            # 发表日期，用于排序
    venue: IEEE Geoscience and Remote Sensing Magazine
    authors: Ruizhe Ou, Yuan Hu, Fan Zhang, Jiaxin Chen, Yu Liu
    members: [ruizhe-ou, fan-zhang]   # 实验室成员的 id，必须已经在 people/ 里
    summary:
      en: >-
        Two or three sentences on what the work does and why it matters.
      zh: >-
        两三句话说明做了什么、为什么重要。
    cover: ./cover.jpg
    links:
      paper: https://ieeexplore.ieee.org/document/10994415
      code: https://github.com/Norman-Ou/GeoPix
    ---

    （正文选填，可以用 Markdown 写更详细的介绍。）
    ```

4. 提交到新分支（例如 `add/geopix`）。
5. 在同一分支进入 `src/content/projects/geopix/`，**Upload files** 上传 `cover.jpg`。封面用论文主图或效果图，横向，宽 1200 到 2000 像素，小于 2 MB。
6. 创建 PR，标题写「添加项目：GeoPix」。

如果你还不在成员列表里，先完成 B1，或者把 B1 和 B2 的文件提交到同一个分支、同一个 PR。

## C. 本地手动改

```bash
git clone git@github.com:Urban-Visual-Intelligence-PKU/urban-visual-intelligence-pku.github.io.git
cd urban-visual-intelligence-pku.github.io
npm ci
git checkout -b add/ruizhe-ou-geopix
npm run dev        # 打开 http://localhost:4321 预览，改文件会自动刷新
```

### C1. 添加个人

1. 新建 `src/content/people/ruizhe-ou.yaml`，内容同 B1 的模板。
2. 把头像放到 `src/content/people/avatars/ruizhe-ou.jpg`。
3. 在预览里打开 `http://localhost:4321/team/ruizhe-ou/` 检查。

### C2. 添加项目

1. 新建文件夹 `src/content/projects/geopix/`。
2. 在里面新建 `index.md`，内容同 B2 的模板；封面图放成同目录的 `cover.jpg`。
3. 在预览里打开 `http://localhost:4321/publications/geopix/` 检查，英文页是 `/en/publications/geopix/`。

### C3. 检查并提交

```bash
npm run check && npm run build     # 两个都通过再提交
git add src/content
git commit -m "Add Ruizhe Ou and GeoPix"
git push -u origin add/ruizhe-ou-geopix
```

然后在 GitHub 上打开 PR。

## 写个人简介（bio）

`bio` 是选填的个人简介，显示在个人页（`/team/<你的 id>/`）上研究领域的下面、邮箱和外链的上面；课题组负责人的简介还会显示在主页上。和其他文字字段一样，分 `en` 和 `zh` 两份，`en` 必填。

简介按 **Markdown** 显示，支持：

| 想要的效果 | 写法 |
| --- | --- |
| 分段 | 段落之间空一行 |
| 加粗 / 斜体 | `**加粗**` / `*斜体*` |
| 链接 | `[显示的文字](https://...)` |
| 无序列表 | 每行以 `- ` 开头 |
| 有序列表 | 每行以 `1. `、`2. ` 开头 |
| 列表里再分一层 | 子项比上一级多缩进 2 个空格 |

不支持 HTML 标签（写了会原样显示成文字）。标题（`#`）和图片不要用。

### 写法

只有一句话时，直接写在一行：

```yaml
bio:
  en: I study urban visual representation under the supervision of Prof. Fan Zhang.
  zh: 在张帆老师指导下研究城市视觉表征。
```

有多行、有列表时，在 `en:` / `zh:` 后面写 `|`，下面每行都比 `en:` 多缩进 2 个空格：

```yaml
bio:
  en: |
    PhD student working on **remote sensing multimodal LLMs**. Current focus:

    1. Unified generative learning for perception
    2. UAV video understanding

    Other interests:

    - Urban agents
    - Open-source tools, see [GitHub](https://github.com/Norman-Ou)
  zh: |
    博士生，研究**遥感多模态大模型**。目前关注：

    1. 统一生成式感知学习
    2. 无人机视频理解

    其他兴趣：

    - 城市智能体
    - 开源工具，见 [GitHub](https://github.com/Norman-Ou)
```

### 手机端简介（bioShort）

`bio` 在手机上会占很长一段。可以另写一份一两句话的 `bioShort`（中文 60 字以内为宜），手机上（首页点开成员、个人页）用它代替 `bio`，电脑上仍显示 `bio`。没写时手机上也显示 `bio`。

```yaml
bioShort:
  en: PhD student working on remote sensing multimodal LLMs.
  zh: 博士生，研究遥感多模态大模型。
```

### 竖版照片、座右铭和履历（portrait、motto、cv）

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

### 容易写错的地方

- **列表前后没空行**：列表前一行如果紧挨着正文，列表会和那段话连在一起显示。列表前后都空一行。
- **缩进不一致**：`|` 下面的行缩进必须一样多，用空格，不要用 Tab。缩进乱了会报 `failed to parse`（见下方「常见报错」）。
- **一行写法里有冒号**：不用 `|`、直接写在一行时，如果内容里有英文冒号加空格（`: `），整句要加引号，例如 `en: "Focus: urban agents"`；用 `|` 的多行写法不用加。
- **只写一种语言**：没写 `zh` 时中文页显示英文简介；`en` 不能省。

改完后可以本地运行 `npm run dev` 打开自己的个人页看效果，或者直接提 PR，管理员会帮你检查。

## 提交之后

- PR 页面会自动运行检查（Checks）。显示红叉时点 **Details** 看原因，按提示修改后再提交到同一个分支即可，不用新开 PR。
- 管理员审核合并后，在下一次发布（打 tag）时上线。

## 常见报错

| 报错里出现 | 原因 | 怎么改 |
| --- | --- | --- |
| `Project "xxx" lists members [yyy], but there is no src/content/people/<id>.yaml for them` | `members` 里的 id 写错了，或那位成员还没建文件 | 对照 `src/content/people/` 下的文件名修改 |
| `Invalid content reference ... (field: theme)`，后面通常还跟着 `Cannot read properties of undefined` | `theme` 不是 themes.yaml 里的方向 id 之一 | 改成 `foundation`、`geoagent`、`sensing`、`perception`、`mobility`、`climate` 之一 |
| `images must be under 2 MB` | 图片太大 | 把宽度缩到 2000 像素以内再上传 |
| `folder names must be lowercase words joined by hyphens` | 文件夹或文件名有大写、空格、下划线 | 改成 `street-view-safety` 这样的形式 |
| `title.en: Required`（或其他字段的 `.en`） | 该文字字段缺英文 | 每个文字字段都要有 `en` |
| `people/xxx.yaml failed to parse` | YAML 格式不对，常见于多行 `bio` 缩进不一致，或一行写法里有 `: ` 却没加引号 | 按报错里的行号检查，见「写个人简介」的「容易写错的地方」 |
| `Could not find requested image` | `avatar` 或 `cover` 的路径和实际文件名不一致 | 检查大小写和扩展名（`.jpg` 和 `.jpeg` 不同） |

## 注意

- 只改自己的文件。多位实验室成员合作的项目，由一个人建项目，其他人的 id 写进 `members`。
- 不要改 `src/components/`、`src/layouts/`、`src/pages/`、`src/styles/`、`src/i18n/`。页面外观有意见请提 issue。
- 内容以正式发表版本为准，未公开的工作不要放。


## Basic member roster and entry year

`interests` is optional for basic member records. Use `enrollmentYear` for the displayed entry year (入学年份); omit unknown years. Entry years display as a labeled year, without a date range. `since` / `until` remain legacy metadata. The `assistant` role is for research assistants. Use `title` for specific distinctions; it takes only `pku-assistant-professor`, `boya-postdoc` or `direct-phd`. Existing profiles and links should be preserved when updating the roster.

## 成果收录与展示

仅当 `members` 包含 `fan-zhang`、`lei-wang` 或 `yong-li` 时，成果才进入首页、统计、相关推荐和独立成果页。其他成果只在参与者的 `/team/<id>/` 展示。核实实际署名后再关联成员，不能只凭同名判断。

`cover` 可选。用 `summary.en`、`summary.zh` 撰写忠实的双语学术摘要。用英文逗号分隔完整的 `authors`，按原文排序。`venue` 只填正式刊会或 arXiv，不写接收日期。正式论文链接放在 `links.paper`，预印本放在 `links.arxiv`。可选的 `links.code`、`links.dataset`、`links.model` 分别指向代码、数据集和已发布的模型。没有资源时省略对应字段。

成员的 `links.homepage` 只填自建个人网站（含 GitHub Pages）。学校介绍页用 `links.profile`，GitHub 账号用 `links.github`，Google Scholar 用 `links.scholar`。仅有出版年份时，`date` 写带引号的年份，如 `"2023"`。
