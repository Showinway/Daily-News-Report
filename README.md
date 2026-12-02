# DailyNews · 每日情报简报

DailyNews 是一份面向个人阅读的中文每日情报简报，覆盖 **AI 发展、半导体、世界金融市场、超快光学** 四个板块。每期区分已核实事实、可追溯的具名观点与编者分析，保留来源机构、原文链接和报道时间。

页面支持日期翻阅、搜索、按重要度或报道时间排序、板块跳转和新闻详情展开；所有脚本、样式与字体均为本地资源，可离线双击打开。

## 部署与访问

- GitHub 仓库：`https://github.com/Showinway/Daily-News-Report`
- 生产分支：`main`
- Cloudflare 已绑定该仓库，推送到 `main` 后自动部署，无需手动构建。
- 本地预览：双击项目根目录的 `index.html`。新闻原文链接需要联网，页面本身不依赖服务器或在线接口。

## 每日任务流程

标准执行入口为本地 Qoder 定时 agent，具体启用状态以任务列表为准。每期按以下顺序完成：

1. **检索**：围绕四个板块检索候选新闻，优先使用可核实的一手来源和权威媒体。
2. **核实**：打开发报道页或可读摘要，确认事件、报道时间、来源机构和原文链接；无法确认的内容不编造。
3. **提炼**：区分事实、具名观点与编者分析，合并跨板块重复事件，生成 `signals` 和 `trends`。
4. **写入数据**：更新根目录 `data.js`，复制为 `daily/YYYY-MM-DD.js`，并将日期加入 `dates.js`。
5. **本地自检**：检查语法、日期契约、数据引用、字体、日期切换、搜索、排序、展开和移动端布局。
6. **GitHub 发布**：只暂存当期数据、日期登记和验收记录，提交并推送到 `main`。
7. **结果确认**：确认远端 `main` 包含本次提交；Cloudflare 随后自动部署。

详细执行规则见 [DailyNews_Agent全流程提示词.md](DailyNews_Agent全流程提示词.md)。

## 目录结构

```text
.
├── index.html                 页面结构与样式
├── app.js                     渲染、搜索、排序和日期切换
├── data.js                    首页默认加载的最新一期
├── dates.js                   可翻阅日期清单，按新到旧排列
├── daily/
│   ├── YYYY-MM-DD.js          各期历史数据
│   └── YYYY-MM-DD.README.md   当期来源清单与自检记录
├── template/
│   ├── index.html             可复用页面模板
│   ├── app.js                 模板脚本
│   ├── data.js                数据骨架与字段说明
│   ├── dates.js               日期清单骨架
│   └── fonts/                 本地字体
├── reports/                   早期独立页面档案，不参与根目录日期翻阅
└── DailyNews_Agent全流程提示词.md
```

根目录 `index.html` 的字体路径指向 `template/fonts/`，部署时必须保留该目录。`template/` 用于制作和复用模板；根目录网站运行只依赖 `index.html`、`app.js`、`data.js`、`dates.js`、`daily/` 和 `template/fonts/`。

## 数据契约

每期数据使用 `window.BRIEFING` 对象，核心字段为：

```js
window.BRIEFING = {
  date,
  dateLabel,
  cutoff,
  tzLabel,
  dates,
  sectors,
  signals,
  news,
  trends,
  disclaimer
};
```

约定如下：

- `date`、`daily/YYYY-MM-DD.js` 文件名和 `dates.js` 首项必须一致。
- 根 `data.js` 与当日 `daily/YYYY-MM-DD.js` 必须字节完全一致。
- 四个板块对应 `ai`、`semi`、`fin`、`opt`，每板块最多 10 条，按重要度设置 `rank`。
- 每条新闻须有 `source.url`、报道时间、事实、意义和编者分析；无法核实的观点使用空 `opinions` 数组。
- `signals` 和 `trends` 的 `refs` 必须指向当期 `news` 中存在的 ID。
- 时间统一按北京时间展示；只知道发布日期时保留日期级，不补造具体时刻。
- 页面不展示图片，新数据统一使用 `image: null`。

## 发布新一期

以发布日期 `YYYY-MM-DD` 为例：

```bash
node --check data.js
node --check daily/YYYY-MM-DD.js
node --check dates.js
cmp -s data.js daily/YYYY-MM-DD.js

git add data.js dates.js daily/YYYY-MM-DD.js daily/YYYY-MM-DD.README.md
git commit -m "Add YYYY-MM-DD briefing"
git push origin main
```

只暂存本次发布所需文件，不使用 `git add -A` 或 `git add .`，避免把本地草稿、实验页面和旧报告带入仓库。推送被拒绝时先检查远端分叉，禁止 force push。

## 维护检查

每期发布前至少确认：

- 四个板块条数与 header 截止时间正确。
- 每条折叠行可见来源机构、报道时间和原文链接。
- 展开/收起、搜索、排序、板块跳转、`signals`/`trends` 回跳正常。
- 日期下拉框和上一期/下一期可正确加载历史数据。
- 两个本地字体加载成功，390px 宽度下无横向溢出。
- 控制台无 error 或 warn。
