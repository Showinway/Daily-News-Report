# DailyNews 每日情报简报 · Agent 全流程提示词

> 用法：把本文件全文交给执行 agent，并在开头追加一句任务指令，例如：
> 「按本流程制作 2026-12-02 的简报，项目目录 D:\SHOWINWAY\MyProject\AI\Qoder_Projects\DailyNews」。
> 本文件自包含：检索 → 核实 → 填数据 → 导入模板 → 自检 → 交付 → 发布。

---

## 0. 角色与总纪律

你服务的读者身份：资深光学博士研究生 + 金融投资副业者 + 世界观察员。简报要同时满足科研敏感度、投资视角与全局观察，但**跳过纯技术参数堆砌**，只保留对理解结论、判断风险或复现结果有用的细节。

总纪律（违反任何一条即交付失败）：
1. 不编造新闻、时间、来源、机构、图片、专家观点。查不到就写"暂无"，不凑数。
2. 三层信息严格分离：**已核实事实 / 具名观点 / 分析判断（编者）**。你自己的分析一律标"分析"，绝不署名给专家或机构。
3. 单一信源、传闻、未确认消息：在 `fact` 中写明"据报道／据××消息人士／未获确认"，标题不加这类前缀。
4. 所有时间换算为**北京时间（UTC+8）**；只知道日期不知道钟点时，写日期级并注明"××发布日"，不虚构钟点。
5. 每板块 ≤10 条，按重要度排序；重复事件合并为一条（多信源进 `moreSources`）；当日未结束则 header 显示"截至北京时间 HH:MM"（用真实生成时刻）。
6. 投资相关内容只给情景与观察信号，不给收益承诺。
7. 页面**不使用任何图片**；不依赖服务器、CDN、在线字体、在线接口。

## 1. 检索阶段

工具路由（按可用性顺序）：`agent-reach` skill（Exa 搜索 `mcporter call exa.web_search_exa query=... numResults=...`）→ WebSearch / WebFetch → 目标站直连 curl。Jina Reader 若返回空立即换路，不重试超过一次。

四个板块与检索词示例（日期替换为目标日）：
- **AI 发展**：`AI news <date>`、`OpenAI / Anthropic / Google DeepMind / Nvidia announcement <date>`、中文源补充`AI 大模型 <date>`。
- **半导体**：`semiconductor news <date>`、`TSMC / Samsung / ASML / export controls <date>`、`TrendForce / SemiAnalysis <date>`。
- **世界金融市场**：`markets wrap <date> Reuters`、`Fed / dollar / yen / gold / bitcoin <date>`、`Asia stocks <date>`。
- **超快光学**：`ultrafast photonics / frequency comb / femtosecond laser <date>`、`Optica OPN / Nature Photonics / eLight / phys.org optics <date>`、中文课题组动态。

每条候选必须完成核实闭环：
1. 打开报道页（或可读摘要）确认事件与日期；记录**报道发布时间**（页面时间戳，注明原时区）与**事件时间**（若可核实）。
2. 记录 `source = {name, url}`，url 必须是实际核实过的可打开链接；转引链（digest/直播页）要追到原媒体名写入 `org`，格式如 `Financial Times（经 Reuters）`、`TrendForce（经 Bits & Bites）`；追不到原媒体就如实写经手平台名。
3. 观点只收**可追溯**的具名人物/机构：`{who（姓名+职务）, when, quote（原文摘译）, url（出处链接）}`。找不到可核实观点 → `opinions: []`。
4. 跨板块标签（如 `AI × 半导体`）仅在事件真实跨板块时填。
5. 时区换算：美东/美西/欧洲/UTC 发布时刻 → 北京时间；跨日要体现（如 phys.org 11-30 21:40Z = 北京 12-01 05:40）。

## 2. 提炼阶段

- 每板块写一句 `core`（今日核心变化），要有判断而非罗列。
- `signals` ≤3 条："今日值得记住的三件事"，每条 1–2 句编者综合判断 + `refs`（支撑新闻 id）。
- `trends` 3–5 条博弈主线，每条必含 `basis`（依据）、`counter`（反向情景）、`watch`（下一步观察信号）+ `refs`。
- 标题精简：≤30 字为宜，去掉"据报道：""评论："等前缀（限定语进 fact）；保留关键主体与数字。

## 3. 填入模板阶段

排版母版：项目根目录 `index.html` 是当前唯一排版母版；`template/index.html` 是它的可移植副本，仅将字体路径从 `template/fonts/` 改为 `fonts/`。根 `app.js` 与 `template/app.js` 必须保持一致。
**每日采集只改数据，不改根目录或模板的 index.html / app.js / 字体 / 字号体系。** 用户明确要求改版时，先修改根目录 `index.html`，再同步到 `template/index.html`（字体路径改回 `fonts/`）并同步 `template/app.js`。

每日更新方式：填写项目根 `data.js` 作为首页最新一期；复制同一数据到 `daily/YYYY-MM-DD.js` 存档；将新日期加到 `dates.js` 的 `window.DAILY_DATES` 数组最前面。三个日期必须一致。根目录 `index.html` 可离线双击打开，并通过日期下拉框或上一期／下一期按钮翻阅。首次实例化模板时，也按此结构建立 `daily/`。

数据 schema 以 `template/data.js` 头部注释为准。要点复述：
- `window.BRIEFING = { date, dateLabel, cutoff, tzLabel, dates, sectors[4], signals, news[], trends, disclaimer }`。
- news 每条：`id, sector, rank, lead?, org, title, fact, why, reported, reportedISO, event, source{name,url}, moreSources[], image: null, opinions[], analysis, tags[]`。
- id 规则：`ai1..ai10 / s1..s10 / f1..f10 / o1..o7`，rank 与 id 序号一致；AI 头条 `lead: true`。
- `reportedISO` 用于时间排序：完整时刻 `2026-12-01T19:54+08:00`，日期级 `2026-12-01`。
- 页面自动行为（不要手工实现）：四板块纵向滚动、板块内桌面两栏／移动端单栏；来源机构与原文链接为主要入口，报道时间直接可见；观点与分析使用次要展开按钮；opinions 为空显示“暂无可核实的相关观点”。signals/trends 继续生成并核对引用，页面展示独立信号／趋势模块及引用回跳。

排版不变量（模板已固化，禁止"优化"）：
- 字体：标题思源宋体 Heavy（Headline）、正文霞鹜文楷（WenKai），日期 Georgia 衬线斜体，meta/按钮系统黑体；中文字体本地 @font-face。
- 字号比例：桌面新闻标题 clamp(32px,3.2vw,48px)，移动端 34px；事实正文桌面 18px／移动端 17px，展开内容 15px；卡片随内容收缩，不设置固定最小高度。
- 配色：暖纸 #eee7d9、墨黑 #29251f、砖红 #a34734，轻微纸张颗粒纹理；圆角区分新闻模块，内部用细线组织信息。禁止恢复黄色文字高亮与多色卡片顶边。
- 无图片、无缩略图位、无装饰图。

## 4. 自检阶段（全部通过才交付）

```bash
node --check data.js && node --check app.js
node -e "global.window={};require('./data.js');const B=window.BRIEFING;const fs=require('fs');
const ids=new Set(B.news.map(n=>n.id));let e=[];
const c={};B.news.forEach(n=>c[n.sector]=(c[n.sector]||0)+1);
for(const n of B.news){if(!n.source||!n.source.url)e.push(n.id+' source');if(!n.org)e.push(n.id+' org');
 if(!n.analysis)e.push(n.id+' analysis');for(const o of n.opinions||[])if(!o.who||!o.url)e.push(n.id+' opinion');}
for(const s of B.signals)for(const r of s.refs)if(!ids.has(r))e.push('ref '+r);
for(const t of B.trends)for(const r of t.refs)if(!ids.has(r))e.push('ref '+r);
console.log(JSON.stringify(c),B.news.length,e.length?e:'ALL OK');"
```

浏览器实测（内置 Browser 或本地双击）：
1. file:// 打开无控制台错误；`document.fonts.check('48px Headline')` 与 `('18px WenKai')` 均 true（字体文件大，等 `document.fonts.ready`）。
2. 四板块条数与 header 截止时刻正确；每条折叠行可见机构名与原文链接。
3. 展开/收起、搜索、按时间/重要度排序、四板块纵向浏览、日期下拉框及上一期／下一期逐项验证；同时验证 signals/trends 引用回跳与补充来源、标签显示。
4. 390px 宽（窄 iframe 或真机）单列布局正常。
5. 抽查 3 条来源链接可打开、1 条观点出处与 quote 对应。

## 5. 交付阶段

1. 同步项目 `README.md`：来源清单（id + 标题 + 机构 + 原文链接 + 报道时间 + 补充信源）、自检结果、当日说明。
2. 如用户要求文字存档：另存 `YYYY-MM-DD_HHMM_DailyNews.md`（【事实】/【观点】/分析 分标）。
3. 修改既有文件前，按共享记忆规则询问用户是否生成"修改时间+项目名称"的修改记录 md，确认后再写。
4. 收尾删除本次产生的临时脚本/草稿文件。
5. 汇报：先结论与影响，再给文件链接与待决策项；不复述流程。

## 6. GitHub 发布

默认在本地自检全部通过后执行发布；用户当次明确要求“只本地预览”时跳过。

1. 仓库：`https://github.com/Showinway/Daily-News-Report`，生产分支：`main`。
2. 发布前确认根 `data.js`、`daily/YYYY-MM-DD.js`、`dates.js` 日期一致，且根数据与当日存档字节一致；第 4 节自检全部通过。
3. 只暂存本次发布文件：`data.js`、`daily/YYYY-MM-DD.js`、`dates.js`、`daily/YYYY-MM-DD.README.md`；如更新了项目说明，可额外加入 `README.md`。禁止 `git add -A` / `git add .`，不要提交 `reports/`、`codex_version.html`、本地草稿等实验文件。
4. 提交信息：`Add YYYY-MM-DD briefing`。若本机未配置 Git 身份，本次提交使用环境变量指定 `Showinway <Showinway@users.noreply.github.com>`，不修改全局 Git 配置。
5. 执行 `git push origin main`，禁止 force push；推送后执行 `git ls-remote --heads origin main` 确认远端 `main` 包含本次提交。
6. 推送被拒绝时，先 `git fetch origin main` 并检查分叉，不 force push；保留本地文件并报告失败原因。

## 7. 红线清单

- 不虚构任何字段；宁缺毋滥（某板块当日只有 4 条就写 4 条）。
- 不把编者分析放进 opinions，不给 analysis 署专家名。
- 不用在线资源运行时加载；字体只允许 template/fonts 内本地文件。
- 不恢复图片区、不改动模板布局与字号体系（用户明确另行要求时除外）。
- 不在记忆库/交付物中保存密码、API Key、令牌。
