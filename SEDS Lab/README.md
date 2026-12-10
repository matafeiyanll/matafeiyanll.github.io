# SEDS Lab 网站维护

直接打开 `index.html` 即可预览。网页预览不需要 npm 安装或服务器；修改新闻 Markdown 后由导入脚本生成数据。也适用于 GitHub Pages 的 `/SEDS%20Lab/` 路径。所有页面资源使用相对路径。

## 日常只修改数据

| 要修改的内容 | 修改位置 | 保存后的操作 |
| --- | --- | --- |
| 新增/修改成员 | `data/people.js` | 刷新网页 |
| 新增/修改研究方向 | `data/research.js` | 刷新网页；论文在 `data/publications.js` 中通过 `topics` 关联 |
| 新增/修改新闻 | `content/news/<slug>/zh.md`、`en.md` | 开启 `watch-news.cmd` 后保存即导入，再刷新网页 |
| 新增/修改论文 | `data/publications.js` | 刷新网页，自动按年份分组 |
| 新增/修改专利 | `data/patents.js` | 刷新网页 |
| 新增/修改漏洞 | `../founded bug/data/*.xlsx` | 开启监视模式后保存即导入，或双击一键更新 |

数据文件采用普通 JavaScript 数组，支持注释和中英文内容。不要删除文件开头的 `window.SEDS_DATA` 初始化。记录之间用逗号分隔。修改数据不需要修改 HTML、路由或渲染器。

## 修改姓名与照片（最常用）

只需打开 `data/people.js`，搜索成员的英文名或 `id`。每个成员已整理成一个紧凑的独立块，姓名统一使用以下字段：

```js
name: { zh: "中文姓名", en: "English Name" },
photo: "example-student.jpg",
```

中文模式显示 `name.zh`，English 模式显示 `name.en`。中文名暂缺时填写 `zh: ""`，页面会自动显示英文名；无需先凑齐中文名。除林立外，当前学生的中文姓名字段留空，待确认后填写。

### 更新照片

1. 将照片复制到 `SEDS Lab/assets/people/`。
2. 建议以成员 `id` 命名，例如 `yichao-cheng.jpg`，也支持 `.png`、`.jpeg`、`.webp`。
3. 在该成员记录中设置 `photo: "yichao-cheng.jpg"`，只写文件名即可，不要写电脑上的 `C:\...` 路径。文件名、扩展名和大小写必须与实际文件一致。
4. 保存数据文件，刷新 People 页面；替换同名照片后若仍显示旧图，按 Ctrl+F5 强制刷新。线上更新需要同时提交并推送照片和数据文件。

没有照片用 `photo: null`；文件路径写错或图片加载失败时自动回退到占位图。已有的 `assets/people/...` 完整相对路径也兼容。

所有成员共用同一种竖向长方形头像和姓名排版。桌面头像框为 150×210，手机为 110×154；照片按比例完整显示，不裁切，不同比例的照片会留白。更新林立照片可直接覆盖 `assets/people/li-lin.jpg`，不需要修改数据。

## 新增成员

在 `data/people.js` 数组中追加一条：

```js
{
  id: "example-student", // 唯一标识
  name: { zh: "学生姓名", en: "Student Name" },
  school: { zh: "浙江大学", en: "Zhejiang University" },
  level: { zh: "本科生", en: "Undergraduate student" },
  period: { zh: "2026.12 — 至今", en: "Dec 2026 – Present" },
  research: { zh: "数据库测试", en: "Database testing" },
  current: true,
  photo: null
}
```

- `current: true` 显示在在指导学生；`false` 显示在往届学生。
- 照片放在 `assets/people/`，例如 `photo: "example.jpg"`。`null` 自动使用占位图。
- 文本字段支持 `{zh, en}`；只有一种写法时也可直接填字符串。
- `level` 标签统一使用：硕士 / `Master's student`、博士 / `Ph.D. student`、本科生 / `Undergraduate student`。
- 展示顺序与数组顺序一致，无需登记学校、研究方向或年级枚举。

## 研究方向与相关论文

`data/research.js` 保存四个方向的介绍、关键词及平台内容，文字均使用 `{zh, en}`。方向详情链接为 `#research/<id>`，无需单独创建 HTML 页面。`intro` 保存方向简介；有多个平台时，在 `platforms` 数组中依次填写 `title`、`description` 和 `illustration`，每个平台按标题、一段介绍、一张图片展示。Database Security 的 LiLin 和 DialectRanger 可作为新增平台的示例。

在 `data/publications.js` 的论文记录中添加 `topics` 即可关联，支持一篇论文属于多个方向。例如：

```js
topics: ["text-to-sql", "database-security"],
```

可用方向 ID：`database-security`、`text-to-sql`、`llm-security`、`third-party-library`。空数组表示暂不归入这四类。详情页按年份倒序展示关联论文，复用科研成果中的作者、完整 venue、PDF 和 Accept / Under Review 状态，无需维护两份论文信息。

Third-party Library Security 沿用 `third-party-library` 作为方向 ID，已有论文的 `topics` 和详情链接无需修改。

没有关联论文时，详情页自动隐藏相关论文区域。LLM Security 当前聚焦新型 AI Database 的提示注入与越狱攻击，暂无相关成果；以后在对应论文中添加 `llm-security` 即会自动显示。

配图统一放在 `assets/research/`，在 `illustration` 中填写 `image`（文件路径）、`imageAlt`（中英文替代文字）及 `caption`（中英文图注），默认完整显示，可点击查看原图。LiLin 和 DialectRanger 分别使用 `lilin-overview.png`、`dialectranger-overview.png`。DataLoom 使用 `dataloom-overview.jpg`，并通过 `crop: 'dataloom'` 启用专属 CSS 裁剪，隐藏顶部标题与多余留白；若换用不同布局的图片，可删除 `crop` 恢复完整显示，或调整 `css/research.css` 中 `.research-diagram-frame--dataloom` 的参数。平台介绍依据用户提供的设计文档，当前阶段为架构设计与开发规划，未展示尚未完成的评测数据。

## 用 Markdown 新增或修改新闻

新闻源文件位于 `content/news/`，一篇新闻一个文件夹。现有 OSDI 报道在 `content/news/valscope/`：

```text
content/news/valscope/
  zh.md                 中文标题、摘要与正文
  en.md                 英文标题、摘要与正文
  osdi26-award.png       获奖证书
  valscope-overview.png  方法配图
```

### 保存后自动更新

1. 双击 `watch-news.cmd`，保持监视窗口开启。
2. 编辑并保存 `zh.md` 或 `en.md`。新增、修改或删除文章后，约 1 秒内自动生成 `data/news.js`。
3. 窗口显示 `Updated ... news article(s)` 后刷新网页。替换同名图片后可按 Ctrl+F5。
4. 按 Ctrl+C 停止监视。未开启监视时，双击 `update-news.cmd` 可一次性导入。

脚本自动更新新闻列表、详情页与首页最新新闻所需的数据；不会自动刷新浏览器，也不会自动提交或推送。在线发布时一起提交 Markdown、配图和生成的 `data/news.js`。GitHub Pages 无需运行 Node.js。

需要 Node.js 20 或以上。启动脚本优先使用系统 Node.js，其次使用本机 Codex 自带环境；Markdown 解析器随仓库提供，不需要 npm 安装或联网。

### 新增一篇新闻

1. 复制 `content/news/_template/`，重命名为英文小写、数字和短横线组成的文件夹名，例如 `new-paper-2027`。
2. 修改 `zh.md` 和 `en.md`，将图片放在同一文件夹。
3. 保存后脚本自动发现新文章，无需改 HTML、JS 或登记文章列表。

文件夹名就是链接标识，例如 `#news/new-paper-2027`。发布后保持文件夹名不变；OSDI 原有 `#news/valscope` 与 `#news-valscope` 链接继续可用。以下划线或点开头的文件夹会被忽略，可用于草稿。

### Markdown 格式

```markdown
---
title: "新闻标题"
date: "2026-12-10"
summary: "显示在新闻卡片上的摘要。"
cover: "award.png"
coverAlt: "获奖证书"
badge: "最佳论文奖"
---

这里写导语，可以使用 **加粗**、*斜体*、列表和链接。

## 研究成果介绍

这里写正文。

![获奖证书](award.png "这里是图片下方的图注。")

[图片来源](https://example.com/report)

## 相关链接

- [项目主页](https://example.com/project)
- [漏洞列表](#bugs)
```

- 顶部字段为简单的 `字段: 文本`，每项一行；支持无引号、双引号（JSON 字符串转义）或单引号文本，不支持嵌套 YAML 或多行字段。
- `title`、`date`、`summary` 必填；日期为真实的 `YYYY-MM-DD`，中英文日期必须一致。`cover`、`coverAlt`、`badge` 可留空或省略。
- 中文/英文模式分别读取 `zh.md` / `en.md`。只有一个语言文件时，两种模式都显示已有版本，不自动翻译；图片共用同一文件夹，封面优先读取中文版。
- 正文支持标题、段落、加粗、斜体、列表、链接、图片、表格、引用和代码块。独占一段的图片自动使用新闻配图样式，图片后的双引号文字作为图注。
- 图片与本地文件链接相对于当前 Markdown 文件；例如同目录图片写 `award.png`。跨目录的本地文件也会检查是否存在，导入时转换为网页可用路径。
- 外部报道可整理为 Markdown 正文，保留原文链接和图片来源。脚本不自动抓取或同步外部网站。
- 正文中的原始 HTML 会显示为文本；不支持脚本或嵌入式 HTML。常规新闻排版直接使用 Markdown。
- 格式错误、日期不一致或图片缺失时会提示具体文件，并保留上一次有效数据；修正后自动重试。
- 不手动修改 `data/news.js`，下次导入会覆盖它。

导入与监视验证：`node --test tests/news-import.test.mjs`。浏览器验证：`node tests/news-site.cjs`（需本机 Playwright 与 Edge）。

## Excel 漏洞自动导入

两个网站共用 `../founded bug/data/`，不要复制一套 Excel 到 SEDS Lab。

### 方式一：保存 Excel 后自动导入

1. 双击本目录的 `watch-bug-data.cmd`，保持监视窗口开启。
2. 编辑并保存 `../founded bug/data/` 中的 Excel，或者把新 Excel 放入该目录。
3. 脚本检测到文件稳定保存后自动更新，看到 `Both bug pages are ready` 即成功。
4. 刷新任一漏洞页面。

按 Ctrl+C 结束监视。修改未保存、Excel 正在写入、文件格式错误时，保留上次有效网页数据并提示原因；修正后会自动重试。程序不操作正在打开的 Excel，也不更改工作簿内容。

### 方式二：保留原有一键更新

保存 Excel 后双击本目录的 `update-bug-data.cmd`。这两个入口调用 `founded bug` 中的同一个导入器，会优先使用 Python 3.9+，没有可用的系统 Python 时自动尝试本机 Codex 随附的 Python。

### Excel 格式

第一张工作表的第一行保留这 7 个列名：

`Program | ID | Bug ID | Bug Link | Bug Type | Status | Method`

- 自动发现所有 `.xlsx`（忽略 Excel 的 `~$` 临时锁文件）。
- 一份 Excel 对应一个 Method；不同 Excel 不能使用同一 Method。
- Method 留空时，从同表非空 Method 或文件名推导。
- `Program` 或 `Bug ID` 为空的行不导入；字段两侧空格自动清理。
- Bug Link 使用完整 HTTP(S) 链接。
- 新增或删除 Excel 后，清单、计数、筛选和原漏洞页下载入口自动更新。
- **无需手改 `workbooks.json`、`bug-data.js` 或任一网页脚本。**

GitHub Pages 不能访问你的本地 Excel。发布时仍需提交/推送 Excel、自动生成的 `bug-data.js` 和 `workbooks.json`；监视器负责本地导入，不负责上传或发布。

## 模块结构

```text
index.html             页面外壳：校标、导航、主区域、页脚
app.js                 装配模板、切换语言、处理路由
pages/*.js             各栏目 HTML 模板
js/core.js             通用工具、语言状态、模块注册
js/people.js           成员渲染
js/publications.js     论文/专利渲染与筛选
js/news.js             通用新闻列表、详情与首页动态
js/bugs.js             漏洞搜索、筛选和分页
data/*.js              内容数据；其中 news.js 为自动生成文件
content/news/          新闻 Markdown、配图与新增文章模板
scripts/update-news.mjs 新闻导入与保存监视
scripts/vendor/        离线 Markdown 解析器与许可证
css/base.css           主题变量与共用基础样式
css/<栏目>.css         对应栏目的独立样式
css/responsive.css     响应式规则
styles.css             样式模块入口
assets/                Logo、照片、新闻图片
tests/site.cjs         浏览器回归测试
tests/news-import.test.mjs 新闻导入、校验与监视测试
tests/news-site.cjs    新闻双语、图片、链接与响应式测试
```

浏览器端使用隔离作用域的普通脚本模块，是为了保留直接双击 `index.html` 的使用方式，避免 `file://` 下 fetch / module 的跨域限制。新闻由本地 Node.js 导入脚本生成普通数据脚本，其他栏目继续直接维护数据；新增栏目才需要注册新模板和功能模块。

## 验证与来源

- 浏览器测试：`node tests/site.cjs`，需要 Playwright 和 Edge；可用 `PLAYWRIGHT_MODULE` 指定 Playwright 包路径。
- Excel 测试：`python "../founded bug/test_update_bug_data.py"`，只使用临时工作簿，不修改真实 Excel。
- 已验证新成员/新新闻数据能直接驱动页面，保留 22 位成员、22 篇论文、13 项专利；搜索、分页、筛选、双语、桌面与手机布局均正常。
- ValScope 证书图片与获奖信息来自 [厦门大学原报道](https://std.xmu.edu.cn/info/2501/86602.htm)；方法图提取自仓库 `paper/osdi26.pdf` 的第 7 页 Figure 2。正文保留作者与原研究单位归属。
- 有专利号的条目使用核实后的中文作者名单，来源保存在 `authorsSource`；没有专利号的条目暂不填写或显示作者。

## 论文 venue 与专利标题字段

`data/publications.js` 中 `venueFull` 保存冒号之后的完整引用，例如：

```js
{
  venue: "ICDE",
  year: 2027,
  venueFull: "In Proceedings of the 43rd IEEE International Conference on Data Engineering, May, 2027",
  status: "accept"
}
```

会议保留 Proceedings、完整会议名、届次（原资料提供时）、月份与年份。期刊使用 `In + 完整期刊名`，已有卷期、页码和日期一并保留。`detail` 是原简历记录，不用于页面显示。

状态仅有 `review` 和 `accept`，对应页面中英文模式下统一显示的 `Under Review` 和 `Accept`。已录用、已发表都归入 `accept`。

`data/patents.js` 的 `title` 使用 `{ zh: "中文名称", en: "English title" }`，随页面语言切换。`authors` 使用中文字符串（例如 `"林立、鲍凌峰"`），不随语言切换；没有专利号时将 `number` 填为 `null`，`authors` 和 `authorsSource` 留空字符串，页面只显示专利名称。

Leader 信息维护在 data/people.js 的 window.SEDS_DATA.leaders 数组中；与学生数组分开，不计入在指导/往届学生人数。林立照片为 assets/people/li-lin.jpg，与学生卡片共用竖向长方形头像样式；照片原文件保持不变。
