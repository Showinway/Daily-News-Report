# DailyNews · 每日情报简报

DailyNews 是一份可离线阅读的静态网页日报，覆盖 AI 发展、半导体、世界金融市场和超快光学。每期区分已核实事实、可追溯的具名观点与编者分析，并提供原文链接。页面支持日期翻阅、搜索、按重要度或报道时间排序、板块跳转和新闻详情展开。

## 打开与部署

- 本地预览：双击项目根目录的 `index.html`。页面、脚本和字体均使用本地文件；新闻原文链接需要联网才能访问。
- GitHub Pages：将下方“网站必需文件”保持原有相对路径上传到仓库，在仓库的 **Settings → Pages** 中选择从目标分支的 **`/(root)`** 发布。首页为 `index.html`。
- 发布前检查：打开首页，确认日期、四个板块、字体和来源链接正常；有多期数据时，再检查上一期、下一期和日期下拉框。

## 网站必需文件

```text
index.html                 页面结构与样式
app.js                     渲染、搜索、排序和日期切换
data.js                    首页默认显示的最新一期数据
dates.js                   可翻阅日期清单，按新到旧排列
daily/YYYY-MM-DD.js        各期历史数据
template/fonts/            页面使用的本地字体文件
```

根目录 `index.html` 的字体路径指向 `template/fonts/`，部署时须保留该路径。`template/` 的其他文件是制作新简报时可复用的骨架，不是根目录网站运行所必需的依赖。`reports/` 是另一套按日保存的独立页面档案；它不会自动加入根目录的日期翻页。`images/`、文字版简报和 `codex_version.html` 也不是根目录网站的运行依赖。

## 发布新一期

1. 按 [全流程提示词](DailyNews_Agent全流程提示词.md) 检索、核实并编写当期新闻。以 `template/data.js` 的字段说明为数据格式参考。
2. 将完整的当期 `window.BRIEFING` 写入根目录 `data.js`。其中 `date` 为 `YYYY-MM-DD`，`dateLabel`、`cutoff`、新闻时间和内容均与当期一致。
3. 将同一份 `data.js` 复制为 `daily/YYYY-MM-DD.js`，保留既有日期文件。
4. 将新日期加到 `dates.js` 中 `window.DAILY_DATES` 数组的最前面。数据中的 `date`、归档文件名和日期清单必须一致。
5. 本地检查页面后，提交变更并推送到 GitHub。若 GitHub Pages 从该分支的根目录发布，推送后网站会更新。

`data.js` 决定首次打开时显示哪一期；日期选择器会从 `daily/` 加载其他日期的数据。只有一个日期时，上一期和下一期按钮不可用。页面没有服务器或在线数据接口，因此更新网站需要提交新的数据文件。

## 内容与数据约定

- 四个板块对应 `ai`、`semi`、`fin`、`opt`；每板块最多 10 条，按重要度设置 `rank`。
- `signals` 和 `trends` 的 `refs` 必须指向当期 `news` 中存在的 ID。
- 每条新闻须有可打开的 `source.url`、报道时间、事实、意义与编者分析。无法核实的观点使用空 `opinions` 数组，不编造出处或引文。
- 页面不展示图片；新数据将 `image` 设为 `null`。时间统一按北京时间展示；仅知道发布日期时保留日期级，不补造具体时刻。
- 投资相关分析仅描述情景、风险与观察信号，不构成投资建议。

## 维护检查

```bash
node --check data.js
node --check app.js
node --check dates.js
```

同时检查 `dates.js` 中的每个日期都存在对应的 `daily/YYYY-MM-DD.js`，并确认文件内 `window.BRIEFING.date` 与文件名一致。详细的内容核实与页面自检要求见 [全流程提示词](DailyNews_Agent全流程提示词.md)。

## 其他目录

- `template/`：页面、脚本、数据骨架和本地字体，可用于制作独立版本。
- `reports/`：按日生成的独立网页及其日期档案，与根目录翻页数据分别维护。
- `DailyNews_Agent全流程提示词.md`：新闻采集、核实、写入与交付规则。
