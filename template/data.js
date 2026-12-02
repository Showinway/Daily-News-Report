/* ============================================================
 * DailyNews 简报数据骨架（template/data.js）
 * 用法：本文件即模板数据位。新日文件夹＝复制 template/ 全部内容后
 *       编辑本文件；原地更新＝重写项目根 data.js。
 *       不要改 index.html / app.js / fonts。
 * 纪律：不编造新闻、时间、来源、机构、观点；单一信源在 fact 中写
 *       "据报道/据……消息人士"；analysis 永远是编者判断，不署名给专家。
 * ------------------------------------------------------------
 * 字段约定（每条 news）：
 *   id        唯一标识：ai1..ai10 / s1..s10 / f1..f10 / o1..o7（按重要度编号）
 *   sector    "ai" | "semi" | "fin" | "opt"
 *   rank      板块内重要度序号（1 最重要）
 *   lead      仅 AI 板块头条 true（可选）
 *   org       原始报道机构（如 Reuters、联合早报；转引写"FT（经 Reuters）"）
 *   title     精简标题（≤30 字为宜；不带"据报道：""评论："等前缀）
 *   fact      1–2 句已核实事实（单信源限定放这里）
 *   why       为什么重要（1 句）
 *   reported  展示用报道时间，北京时间，如 "2026-12-01 19:54"；
 *             只知道日期时写 "2026-12-01（××发布日）"，不虚构钟点
 *   reportedISO 排序用："2026-12-01T19:54+08:00" 或日期级 "2026-12-01"
 *   event     可核实的事件时间（可 null）
 *   source    { name, url } 已核实可打开的报道链接
 *   moreSources [{ name, url }] 补充信源（可 []）
 *   image     一律 null（本页不使用图片）
 *   opinions  [{ who, when, quote, url }] 仅收可追溯出处的具名观点；
 *             无可核实观点时 []（页面显示"暂无可核实的相关观点"）
 *   analysis  编者分析判断（页面标"分析判断（编者）"）
 *   tags      跨板块标签，仅真实关联时填，如 ["AI × 半导体"]（可 []）
 * ------------------------------------------------------------
 * 示例（填写时删除本注释块外的占位内容）：
 * {
 *   id: "ai1", sector: "ai", rank: 1, lead: true, org: "Reuters",
 *   title: "示例：某实验室发布某模型",
 *   fact: "据 Reuters 报道，……（事实一句）。",
 *   why: "……为什么重要。",
 *   reported: "2026-12-01 08:00", reportedISO: "2026-12-01T08:00+08:00",
 *   event: null,
 *   source: { name: "Reuters", url: "https://example.com/verified-article" },
 *   moreSources: [], image: null,
 *   opinions: [{ who: "某人（职务）", when: "12-01 采访", quote: "……", url: "https://example.com/interview" }],
 *   analysis: "编者判断：……",
 *   tags: []
 * }
 * ============================================================ */
window.BRIEFING = {
  date: "YYYY-MM-DD",
  dateLabel: "YYYY.MM.DD",
  cutoff: "HH:MM",
  tzLabel: "北京时间（UTC+8）",
  dates: ["YYYY-MM-DD"],

  sectors: [
    { id: "ai", num: "01", en: "AI DEVELOPMENT", name: "AI 发展", core: "（当日该板块一句话核心变化）" },
    { id: "semi", num: "02", en: "SEMICONDUCTORS", name: "半导体", core: "（一句话核心变化）" },
    { id: "fin", num: "03", en: "GLOBAL MARKETS", name: "世界金融市场", core: "（一句话核心变化）" },
    { id: "opt", num: "04", en: "ULTRAFAST OPTICS", name: "超快光学", core: "（一句话核心变化）" }
  ],

  /* ≤3 条；refs 填支撑新闻 id，页面点击回跳 */
  signals: [
    { title: "（结论一）", text: "（编者综合判断，1–2 句）", refs: ["ai1"] }
  ],

  news: [
    /* 按板块与重要度填入；每板块 ≤10 条，宁缺毋滥 */
  ],

  /* 每条含 依据/反向情景/下一步观察信号；refs 回跳新闻 */
  trends: [
    { title: "（博弈主线一）", basis: "（依据，引用新闻 id 描述）", refs: ["ai1"], counter: "（反向情景）", watch: "（下一步观察信号）" }
  ],

  disclaimer: "本页“分析”栏为编者综合判断，不构成投资建议；市场有风险，决策需独立核实。"
};