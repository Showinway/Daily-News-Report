# 今日情报简报 · 本地网页交付说明

## 定时自动日报（2026-12-01 起）

- Qoder 本地任务：`DailyNewsReport 每日情报简报`，每天北京时间 08:00（`Asia/Shanghai`）自动执行。
- 产物写入 `reports/YYYY-MM-DD/`，每天独立保存，不覆盖历史日期；日期档案页为 `reports/index.html`。
- 自动任务复用 `template/` 的页面、脚本与字体，只生成当天 `index.html`、`data.js` 和 `README.md`，并更新日期档案。
- 运行前提：电脑开机且 Qoder 可用。2026-12-01 已立即试跑成功，共 28 条（AI 8 / 半导体 8 / 金融 7 / 超快光学 5）。

## Codex 复核版（2026-12-01）

双击 `codex_version.html` 可离线阅读独立简报。页面内嵌新闻数据和交互脚本，使用项目 `template/fonts/` 中的本地字体；不加载图片或在线资源。按原文可核实程度精选 8 条，每板块 2 条；日期级发布时间未虚构钟点。用户选择不生成单独的修改记录 Markdown。

| ID | 标题 | 机构及原文 | 报道时间（北京时间） |
|---|---|---|---|
| ai1 | Anthropic 延后下一代模型预训练 | [Axios](https://www.axios.com/2026/11/30/new-essay-pacing-ai-delay) | 2026-12-01（更新日） |
| ai2 | OpenAI 提议设超智能能力阈值 | [OpenAI](https://openai.com/index/people-must-remain-in-control-of-the-future/) | 2026-11-30（发布日） |
| s1 | 台积电对中国先进制程订单收紧 | [East Asia Brief](https://eastasiabrief.com/semiconductors/tsmc-freezes-sub-16nm-wafer-orders-china-under-us-1927) | 2026-12-01 14:00 |
| s2 | Nvidia 扩大芯片出口合规追踪 | [AP](https://apnews.com/article/nvidia-jensen-huang-china-ai-chips-c4e33f1998a29b8f1497c6d8fe6aa5f5) | 2026-12-01（发布日） |
| f1 | 市场对美联储 12 月加息预期升温 | [Reuters（经 MarketScreener）](https://ca.marketscreener.com/news/stocks-start-december-higher-as-dollar-eases-fed-and-ai-in-focus-ce7851dfda8af621) | 2026-12-01 17:26 |
| f2 | 欧亚股市开月走高，美元回落 | [Reuters（经 MarketScreener）](https://ca.marketscreener.com/news/stocks-start-december-higher-as-dollar-eases-fed-and-ai-in-focus-ce7851dfda8af621) | 2026-12-01 17:26 |
| o1 | 片上激光实现纳焦级飞秒脉冲 | [Optica OPN](https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/a_nanojoule_femtosecond_laser_on_a_photonic_chip/) | 2026-12-01（发布日） |
| o2 | 万条光梳梳齿实现逐线调幅 | [Optica OPN](https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/line-by-line_control_of_10_000_frequency_comb_modes/) | 2026-12-01（发布日） |

本版无补充信源或未核实的具名观点。自检：脚本语法、8 条来源与分析字段、信号及趋势引用、四板块条数均通过。

日期：2026-12-01（截至北京时间 22:35）
打开方式：双击 `index.html`（无需服务器、无需联网；字体使用 `template/fonts/` 中的本地字体）。

## 文件清单

| 文件 | 作用 |
|---|---|
| `index.html` | 页面结构与全部样式（内联 CSS，无 CDN） |
| `data.js` | 当日全部新闻数据（`window.BRIEFING`），与布局完全分离 |
| `app.js` | 渲染与交互：搜索、板块跳转、展开、排序、信号/博弈回跳 |
| `images/` | 采集日配图存档（页面已不再使用图片，仅留档） |
| `template/` | 可复用模板：index.html + app.js + data.js 骨架 + fonts/（自包含，可双击预览） |
| `reports/` | 自动日报存档：`reports/index.html` 日期档案 + `reports/YYYY-MM-DD/` 当日页面、数据与自检说明 |
| `DailyNews_Agent全流程提示词.md` | 指导 agent 完成检索→核实→填数据→导入模板→自检→交付的全流程提示词 |
| `2026-12-01_2154_DailyNews.md` | 同日文字版简报（存档） |

## 如何更新下一天简报

### 日期翻页（2026-12-02 更新）

`index.html` 现在通过“上一期 / 下一期”和日期下拉框切换日报，双击打开即可使用。`daily/YYYY-MM-DD.js` 保存每天的数据，`dates.js` 按新到旧列出可翻阅日期；目前已归档 `daily/2026-12-01.js`。`data.js` 保留为首页默认加载的最新一期。

每天发布时：先把当天完整数据写入 `data.js`，再复制为 `daily/YYYY-MM-DD.js`，最后把新日期加到 `dates.js` 数组最前面。三处日期必须一致（`data.js` 的 `date`、归档文件名、日期清单）。旧日期文件只读保留。页面无需服务器；日期切换从本地文件加载，不调用在线接口。空白模板位于 `template/`，其 `dates.js` 需要随实际日期填写，发布日期文件放入同目录的 `daily/`。

完整流程见 [DailyNews_Agent全流程提示词.md](DailyNews_Agent全流程提示词.md)（检索词、核实闭环、schema、自检命令、红线）。快速版：

1. 采集新闻后，只改 `data.js`（原地更新），或复制 `template/` 为新日文件夹后编辑其中 `data.js`：
   - 顶部 `date / dateLabel / cutoff / dates` 改为新日期与采集截止时刻（北京时间）。
   - `sectors[].core` 写当日该板块一句话核心变化。
   - `signals`（≤3 条）与 `trends`（依据/反向情景/观察信号）更新，`refs` 填新闻 id。
   - `news` 数组替换为当日条目，每条字段：
     `id, sector(ai/semi/fin/opt), rank(重要度序号), lead(仅 AI 头条 true), title, fact(1–2 句事实), why, reported(展示用报道时间), reportedISO(排序用，北京时间或日期级), event(可核实的事件时间，可 null), source{name,url}, moreSources[], image{file,caption,credit,url} 或 null, opinions[{who,when,quote,url}]（无可核实观点时留空数组）, analysis(编者分析), tags[]`。
   - 纪律：不编造新闻/时间/来源/图片/观点；单一信源在标题或 fact 中写"据报道"；`analysis` 永远是编者判断，不署名给专家。
2. 图片：页面已完全移除图片渲染；`image` 字段保留为 `null` 仅用于兼容数据 schema，不要再采集配图。
3. 保存后双击 `index.html` 检查：日期与截止时刻、四板块条数、每条来源链接可点、展开区三栏（事实/具名观点/分析）、搜索与排序可用。
4. 多日存档：自动模式按 `reports/YYYY-MM-DD/` 独立生成；根目录 `index.html` 保留为手工单日预览入口。

## 逐项自检结果（2026-12-01 交付时）

- 日期与截止：header 显示 2026.12.01、截至北京时间 22:35 ✔
- 板块条数：AI 10 / 半导体 10 / 金融 10 / 超快光学 7，共 37 条，按重要度排序、无凑数 ✔
- 来源链接：37 条主来源 + 补充来源全部为采集时核实过的 URL（清单见下）✔
- 事实/观点分离：展开区固定三栏"已核实事实 / 具名观点 / 分析判断（编者）"；17 条含具名观点，其余显示"暂无可核实的相关观点" ✔
- 图片：页面不再渲染任何图片（含展开区）；images/ 仅作采集存档，对应表见文末 ✔
- 来源标注：折叠行显示"来源：机构名 · 报道时间 · 原文链接"，机构为原始报道单位（转引时注明原媒体与经手平台） ✔
- 字体：标题思源宋体 Heavy、正文霞鹜文楷，本地 @font-face 加载，离线可用；字号比例统一为头条档（标题 28px / 事实 14px /  meta 12.5px） ✔
- 本地打开：file:// 双击加载，无控制台错误，无外部请求 ✔
- 交互：搜索（"台积电"匹配 4 条）、按时间/重要度排序、板块跳转、信号与博弈 refs 回跳并自动展开，均实测通过 ✔
- 移动端：390px 宽单列布局、控件换行正常（折叠行无图片位，天然适配窄屏） ✔
- 折叠模块：原文链接与板块标签直接可见，无需展开 ✔

## 新闻来源清单

### AI 发展
- ai1 Anthropic 预训练推迟至 1 月，Amodei 提 AI 立法五原则 — 机构：The Guardian｜[原文链接](https://www.theguardian.com/us-news/2026/dec/01/first-thing-anthropic-delays-ai-development-for-six-weeks-after-encryption-breakthrough)（报道：2026-12-01 19:54）
  - 补充：[Axios](https://www.axios.com/2026/11/30/new-essay-pacing-ai-delay)
  - 补充：[AI Frontier Daily](https://sflood.com/en/daily/ai-2026-12-01)
- ai2 OpenAI：超智能应设相对人类的演进式上限 — 机构：联合早报（新加坡）｜[原文链接](https://www.zaobao.com.sg/en/news/world/anthropic-delays-ai-model-release-openai-warns-risk-losing-control-superintelligence)（报道：2026-12-01 08:39）
  - 补充：[OpenAI 原文](https://openai.com/index/people-must-remain-in-control-of-the-future/)
- ai3 AI“限速”保护了谁：监管护城河与对华前提 — 机构：investingLive｜[原文链接](https://investinglive.com/stocks/altman-and-amodei-both-want-a-speed-limit-on-ai-a-look-at-who-it-protects/)（报道：2026-12-01 04:18）
  - 补充：[Business Insider](https://www.businessinsider.com/openai-anthropic-slow-ai-race-safety-costs-mount-2026-12)
  - 补充：[Business Insider 二篇](https://www.businessinsider.com/anthropic-openai-ai-slowdown-costs-amodei-altman-2026-12)
- ai4 Nvidia GTC：Nemotron 4 开放权重与太空 AI 服务器 — 机构：CNBC｜[原文链接](https://www.cnbc.com/2026/12/01/nvidia-nemotron-4-open-models.html)（报道：2026-12-01 18:00）
  - 补充：[Digest AI 汇总](https://digestai.news/daily/2026-12-01)
- ai5 Anthropic 澄清“AI 破解后量子加密”：无即时威胁 — 机构：The Guardian｜[原文链接](https://www.theguardian.com/us-news/2026/dec/01/first-thing-anthropic-delays-ai-development-for-six-weeks-after-encryption-breakthrough)（报道：2026-12-01 19:54）
  - 补充：[The Neuron](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/)
- ai6 OpenAI 200 亿美元融资轮仍难关闭 — 机构：Financial Times（经 Reuters）｜[原文链接](https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases)（报道：2026-12-01 20:25）
  - 补充：[Digest AI 转引 FT](https://digestai.news/daily/2026-12-01)
- ai7 OpenAI 反诉 Apple：商业机密与供应商之争 — 机构：The Neuron｜[原文链接](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/)（报道：2026-12-01 11:48）
- ai8 小鹏全系换装自研图灵芯片，替换 Nvidia — 机构：Unite.AI / CNBC（经 Digest AI）｜[原文链接](https://digestai.news/daily/2026-12-01)（报道：2026-12-01 21:02）
- ai9 Google 让步：搜索历史可单独退出 AI 训练 — 机构：The Neuron｜[原文链接](https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/)（报道：2026-12-01 11:48）
  - 补充：[AI Frontier Daily](https://sflood.com/en/daily/ai-2026-12-01)
- ai10 DeepMind 机器人实验室 31 天发现新碳-碳成键反应 — 机构：AI Weekly｜[原文链接](https://aiweekly.co/ai-news-today)（报道：2026-12-01（当日汇总））

### 半导体
- s1 台积电冻结中国 16nm 及以下代工订单 — 机构：East Asia Brief｜[原文链接](https://eastasiabrief.com/semiconductors/tsmc-freezes-sub-16nm-wafer-orders-china-under-us-1927)（报道：2026-12-01 14:00）
  - 补充：[Reuters（11-19 背景）](https://www.investing.com/news/stock-market-news/tsmc-tightens-china-ai-chip-curbs-as-new-us-rules-close-manufacturing-loophole-sources-say-5038806)
  - 补充：[Bits & Bites 简报](https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/)
- s2 荷兰正式反对美国 MATCH Act — 机构：Bits & Bites（引 Bloomberg）｜[原文链接](https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/)（报道：2026-12-01 03:00）
  - 补充：[Bloomberg（JPMorgan 测算）](https://www.bloomberg.com/news/articles/2026-11-30/asml-s-2028-sales-face-10-cut-under-match-act-jpmorgan-says)
- s3 三星 2nm 或代工 Amazon Graviton 6 与 Google Axion 3 — 机构：Bits & Bites｜[原文链接](https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/)（报道：2026-12-01 03:00）
- s4 美国对马新出口先进 AI 芯片设许可 — 机构：Bits & Bites｜[原文链接](https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/)（报道：2026-12-01 03:00）
- s5 PCB 短缺警告：玻纤布织机成 AI 新瓶颈 — 机构：Bits & Bites（引野村）｜[原文链接](https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/)（报道：2026-12-01 03:00）
- s6 8 英寸代工利用率近 90%，AI 电源芯片涨价 — 机构：TrendForce（经 Bits & Bites）｜[原文链接](https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/)（报道：2026-12-01 03:00）
- s7 佳能时隔 24 年重返光刻机市场 — 机构：Bits & Bites｜[原文链接](https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/)（报道：2026-12-01 03:00）
- s8 台积电 A14 EDA 工具认证就绪 — 机构：Bits & Bites｜[原文链接](https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/)（报道：2026-12-01 03:00）
- s9 三星量产 PCIe 6.0 SSD 供 Nvidia Vera Rubin — 机构：Bits & Bites｜[原文链接](https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/)（报道：2026-12-01 03:00）
- s10 韩国 11 月出口翻倍，半导体占 51.8% — 机构：Financial Times（经 Digest AI）｜[原文链接](https://digestai.news/daily/2026-12-01)（报道：2026-12-01（当日汇总））

### 世界金融市场
- f1 美联储 12/9 加息几乎完全定价 — 机构：Reuters｜[原文链接](https://www.business-standard.com/markets/news/asian-stocks-pause-dollar-supported-as-ai-and-us-fed-risks-in-focus-126120100098_1.html)（报道：2026-12-01 11:00）
  - 补充：[Reuters / Euronext](https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases)
- f2 全球股市 12 月开门红，纳指最弱 11 月 — 机构：Reuters｜[原文链接](https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases)（报道：2026-12-01 20:25）
- f3 美债 10 年期盘中触及 5% — 机构：Reuters｜[原文链接](https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases)（报道：2026-12-01 20:25）
  - 补充：[CaixaBank 日报](https://www.caixabankresearch.com/en/publications/financial-markets-daily-report/01-december-2026)
- f4 AI 估值分层：私募降温与护城河定价并存 — 机构：Reuters｜[原文链接](https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases)（报道：2026-12-01 20:25）
  - 补充：[investingLive](https://investinglive.com/stocks/altman-and-amodei-both-want-a-speed-limit-on-ai-a-look-at-who-it-protects/)
- f5 Nvidia 盘前 +4.5%：GTC 与国会作证周 — 机构：Reuters｜[原文链接](https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases)（报道：2026-12-01 20:25）
- f6 美元回落，日元逼近 160 干预线 — 机构：Reuters｜[原文链接](https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases)（报道：2026-12-01 20:25）
- f7 亚太分化：韩台涨、日港 A 跌 — 机构：Reuters｜[原文链接](https://www.business-standard.com/markets/news/asian-stocks-pause-dollar-supported-as-ai-and-us-fed-risks-in-focus-126120100098_1.html)（报道：2026-12-01 11:00）
- f8 黄金 3656 美元、比特币 61,180 美元 — 机构：Reuters｜[原文链接](https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases)（报道：2026-12-01 20:25）
- f9 油价反弹：霍尔木兹航运遇袭 — 机构：Reuters｜[原文链接](https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases)（报道：2026-12-01 20:25）
- f10 金属矿业指数 8 月以来蒸发约 5000 亿美元 — 机构：Financial Times（经 Digest AI）｜[原文链接](https://digestai.news/daily/2026-12-01)（报道：2026-12-01（当日汇总））

### 超快光学
- o1 EPFL 片上纳焦飞秒激光追平商用光纤激光器 — 机构：Optica OPN｜[原文链接](https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/a_nanojoule_femtosecond_laser_on_a_photonic_chip/)（报道：2026-12-01（Optica OPN 12 月刊发布日））
- o2 SLAC 首测硬 X 射线 XFEL 170 阿秒脉冲 — 机构：SLAC 国家加速器实验室｜[原文链接](https://www6.slac.stanford.edu/news/2026-11-30-slac-team-reports-first-direct-measurement-shortest-ever-high-energy-x-ray-pulses)（报道：2026-11-30（SLAC 官网发布日，当地时间））
- o3 清华单微梳皮米级绝对测距创纪录 — 机构：Phys.org（SPIE）｜[原文链接](https://phys.org/news/2026-11-microcomb-picometer-precision-distance.html)（报道：2026-12-01 05:40）
- o4 Heriot-Watt 实现万条梳齿逐线幅度控制 — 机构：Optica OPN｜[原文链接](https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/line-by-line_control_of_10_000_frequency_comb_modes/)（报道：2026-12-01（Optica OPN 12 月刊发布日））
- o5 等离子体光栅单发测量焦区脉宽 — 机构：IP Paris｜[原文链接](https://researchportal.ip-paris.fr/en/publications/single-shot-focal-region-pulse-duration-measurement-using-plasma-/)（报道：2026-12-01 08:20）
- o6 上海大学全光纤宽带低噪声飞秒激光器 — 机构：Phys.org（SPIE）｜[原文链接](https://phys.org/news/2026-11-fiber-laser-combines-ultrashort-pulses.html)（报道：2026-11-24 02:50）
- o7 Menlo Systems 推在线式光子组件系列 — 机构：GoPhotonics｜[原文链接](https://www.gophotonics.com/news/details/9553-menlo-systems-rolls-out-in-line-photonic-components-for-versatile-optical-applications)（报道：2026-12-01 12:27）

## 字体设计说明

参照严肃媒体的字体实践（NYT：Cheltenham 衬线标题 + Georgia 衬线正文 + 小字号无衬线 meta；FT：Financier Display 衬线标题），中文采用同构开源替代并本地 bundling：
- 标题/页头/板块名：思源宋体 CN Heavy（Source Han Serif，OFL），本地 `template/fonts/SourceHanSerifCN-Heavy.otf`。
- 正文/事实/观点引文：霞鹜文楷 Regular（LXGW WenKai，OFL），本地 `template/fonts/LXGWWenKai-Regular.ttf`，书卷气且屏幕可读（设计目标 ≥12px）。
- meta/标签/按钮/时间：系统无衬线小字号，承担 NYT Franklin Gothic 式的辅助信息角色。
字体文件来源：github.com/adobe-fonts/source-han-serif（release 分支 SubsetOTF/CN）、github.com/lxgw/LxgwWenKai（v1.520）。再分发请保留 OFL 许可证声明。

## 本地图片对应表（存档，页面不使用）

| 本地文件 | 用于 | 出处与许可 | 原始页面 |
|---|---|---|---|
| images/ai-investinglive-moat.jpg | ai3 | investingLive 评论配图 | https://investinglive.com/stocks/altman-and-amodei-both-want-a-speed-limit-on-ai-a-look-at-who-it-protects/ |
| images/ai-cnbc-nemotron.jpg | f5 | CNBC / Getty Images（黄仁勋参议院作证） | https://www.cnbc.com/2026/12/01/nvidia-nemotron-4-open-models.html |
| images/semi-eab-tsmc.webp | s1 | East Asia Brief 报道配图 | https://eastasiabrief.com/semiconductors/tsmc-freezes-sub-16nm-wafer-orders-china-under-us-1927 |
| images/semi-bnb-johor.jpg | s4 | Wikimedia Commons（aamanatullah，CC BY 2.0），示意图 | https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/ |
| images/semi-bnb-glasscloth.jpg | s5 | Wikimedia Commons（Cjp24，public domain），示意图 | https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/ |
| images/semi-bnb-canon.jpg | s7 | Wikimedia Commons（Asanagi，CC0），示意图 | https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/ |
| images/semi-bnb-tsmc-fab.jpg | s8 | Wikimedia Commons（CC BY-SA 4.0），示意图 | https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/ |
| images/opt-opn-chiplaser.jpg | o1 | Optica OPN 2026 年 12 月刊论文图 | https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/a_nanojoule_femtosecond_laser_on_a_photonic_chip/ |
| images/opt-slac-xfel.jpg | o2 | SLAC 官方示意图 | https://www6.slac.stanford.edu/news/2026-11-30-slac-team-reports-first-direct-measurement-shortest-ever-high-energy-x-ray-pulses |
| images/opt-opn-comb.jpg | o4 | Optica OPN 2026 年 12 月刊论文图 | https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/line-by-line_control_of_10_000_frequency_comb_modes/ |

说明：标注"示意图"者为报道主题相关的许可图片（非新闻现场照片），caption 中已注明；其余为报道页面原图。无法一次成功获取配图的条目（含全部金融条目除 f5、AI 头条等）不显示图片区。
