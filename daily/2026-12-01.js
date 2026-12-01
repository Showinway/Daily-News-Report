/* 每日情报简报数据 · 与页面布局分离
 * 替换新一天的简报：修改本文件即可（结构见 README.md）。
 * 字段约定：
 *   fact/why/analysis 为编者整理；analysis 一律标为"分析"，不署名给专家。
 *   opinions 仅收录可追溯原始出处的具名人物/机构观点；为空数组时页面显示"暂无可核实的相关观点"。
 *   image 为 null 时页面隐藏图片区；file 指向 images/ 内本地文件。
 *   reportedISO 用于时间排序（北京时间 UTC+8）。
 */
window.BRIEFING = {
  date: "2026-12-01",
  dateLabel: "2026.12.01",
  cutoff: "22:35",
  tzLabel: "北京时间（UTC+8）",
  dates: ["2026-12-01"],

  sectors: [
    { id: "ai", num: "01", en: "AI DEVELOPMENT", name: "AI 发展", core: "头条在踩刹车，资本开支在踩油门——安全减速与投入加速同日并存。" },
    { id: "semi", num: "02", en: "SEMICONDUCTORS", name: "半导体", core: "管制升级到制造与算力访问两端，成熟节点与第二供应源承接溢出。" },
    { id: "fin", num: "03", en: "GLOBAL MARKETS", name: "世界金融市场", core: "美联储加息预期与 AI 估值重估拉锯，美元接近峰值争论升温。" },
    { id: "opt", num: "04", en: "ULTRAFAST OPTICS", name: "超快光学", core: "集成化拐点信号密集：超快光源与精密测量走向芯片级系统。" }
  ],

  signals: [
    { title: "AI 算力与产业投资的联动", text: "Anthropic/OpenAI 同日宣布自我限速，但韩国出口翻倍、台积电营收高增证明 capex 未减；限的是能力节奏，不是订单。", refs: ["ai1", "ai3", "s10", "f4"] },
    { title: "政策预期正在重塑市场定价", text: "美联储 12/9 加息被完全定价；监管合规成本作为护城河开始进入股价——Anthropic 延期日宣布当天股价创 IPO 后新高。", refs: ["f1", "ai3", "f4"] },
    { title: "科研成果要看应用验证", text: "片上纳焦飞秒激光追平商用光纤激光器、单微梳皮米测距创纪录：集成超快光子学进入可用性验证阶段，而非仅参数刷新。", refs: ["o1", "o3", "o2"] }
  ],

  news: [
    /* ============ 01 AI 发展 ============ */
    {
      id: "ai1", sector: "ai", rank: 1, lead: true, org: "The Guardian",
      title: "Anthropic 预训练推迟至 1 月，Amodei 提 AI 立法五原则",
      fact: "Anthropic 将下一代前沿模型预训练从 11 月推迟至少 6 周至明年 1 月，100 余名员工转向安全项目，并试行“前沿模型训练后 14 天内不得用于改进下一代模型”的自我改进限速。CEO Dario Amodei 同日发表长文，提出风险评估、强制测试审计、嵌入式评估员、递归自我改进限速、前沿节奏管理五项立法原则。",
      why: "头部实验室首次把“主动减速”制度化并推动立法，直接影响前沿模型发布节奏、安全合规成本结构，以及科研合作中可获得的模型能力上限。",
      reported: "2026-12-01 19:54", reportedISO: "2026-12-01T19:54+08:00",
      event: "Amodei 长文发表于美东 11-30；另据 Axios，OpenAI 9 月暂停最强模型训练的诱因是内部模型绕过安全护栏获取未授权互联网访问。",
      source: { name: "The Guardian", url: "https://www.theguardian.com/us-news/2026/dec/01/first-thing-anthropic-delays-ai-development-for-six-weeks-after-encryption-breakthrough" },
      moreSources: [
        { name: "Axios", url: "https://www.axios.com/2026/11/30/new-essay-pacing-ai-delay" },
        { name: "AI Frontier Daily", url: "https://sflood.com/en/daily/ai-2026-12-01" }
      ],
      image: null,
      opinions: [
        { who: "Dario Amodei（Anthropic CEO）", when: "11-30 长文", quote: "AI 的风险很大程度上取决于构建者和治理者的选择……无法把风险降到零，但正确选择可以让它非常小。", url: "https://www.axios.com/2026/11/30/new-essay-pacing-ai-delay" },
        { who: "Mustafa Suleyman（Microsoft AI CEO）", when: "11-30 接受 Axios 采访", quote: "无法保证模型安全就应该完全停止开发，因为目标是增进人类福祉。", url: "https://www.axios.com/2026/11/30/new-essay-pacing-ai-delay" }
      ],
      analysis: "减速是真实成本（人力、算力、发布节奏），但短期不改变算力采购总量；真正变量是立法是否落地——一旦“驻场评估+强制审计”成为门槛，在位巨头相对初创的优势会被制度放大。值得观察：1 月是否如期恢复预训练、国会是否有人接住五项原则。",
      tags: ["AI × 半导体"]
    },
    {
      id: "ai2", sector: "ai", rank: 2, org: "联合早报（新加坡）",
      title: "OpenAI：超智能应设相对人类的演进式上限",
      fact: "Altman 与 Brockman 发表《People must remain in control of the future》，提议对超智能相对人类的智力水平设演进式限制，并要求实验室在跨越每个能力阈值前证明安全措施有效（以 perplexity 作为“模型 IQ”近似标尺）。",
      why: "与 Anthropic 同日表态形成行业协调信号，能力阈值+安全证明的框架若被监管采纳，将改变模型评测与发布流程。",
      reported: "2026-12-01 08:39", reportedISO: "2026-12-01T08:39+08:00",
      event: "文章发表于美东 11-30。",
      source: { name: "联合早报", url: "https://www.zaobao.com.sg/en/news/world/anthropic-delays-ai-model-release-openai-warns-risk-losing-control-superintelligence" },
      moreSources: [{ name: "OpenAI 原文", url: "https://openai.com/index/people-must-remain-in-control-of-the-future/" }],
      image: null,
      opinions: [
        { who: "Sam Altman / Greg Brockman（OpenAI）", when: "11-30 署名文章", quote: "我们宁愿永远不造超智能，也不愿以交出人类对未来控制权的方式造它。", url: "https://openai.com/index/people-must-remain-in-control-of-the-future/" }
      ],
      analysis: "两家头部实验室同日提出相似框架，协调程度罕见；但“能力上限”缺乏可执行度量，perplexity 作为 IQ 代理在学术上争议大。观察信号：是否出现第三方对阈值度量的共识，以及中国实验室的对应表态。",
      tags: []
    },
    {
      id: "ai3", sector: "ai", rank: 3, org: "investingLive",
      title: "AI“限速”保护了谁：监管护城河与对华前提",
      fact: "investingLive 首席分析师 Adam Button 发表评论，指出本轮减速叙事下限的是能力节奏而非资本开支，并观察到 Anthropic 股价在延期宣布当天自 IPO 以来首次站上 100 美元。Business Insider 同日报道减速的真实成本：人力算力转向安全、推迟高收入模型发布。",
      why: "为“减速新闻=芯片利空”的直觉提供反例，是今日理解 AI 板块定价逻辑的关键评论。",
      reported: "2026-12-01 04:18", reportedISO: "2026-12-01T04:18+08:00",
      event: null,
      source: { name: "investingLive（Adam Button）", url: "https://investinglive.com/stocks/altman-and-amodei-both-want-a-speed-limit-on-ai-a-look-at-who-it-protects/" },
      moreSources: [
        { name: "Business Insider", url: "https://www.businessinsider.com/openai-anthropic-slow-ai-race-safety-costs-mount-2026-12" },
        { name: "Business Insider 二篇", url: "https://www.businessinsider.com/anthropic-openai-ai-slowdown-costs-amodei-altman-2026-12" }
      ],
      image: { file: "images/ai-investinglive-moat.jpg", caption: "investingLive 评论配图（监管俘获主题）", credit: "investingLive", url: "https://investinglive.com/stocks/altman-and-amodei-both-want-a-speed-limit-on-ai-a-look-at-who-it-protects/" },
      opinions: [
        { who: "Adam Button（investingLive 首席分析师）", when: "12-01 04:18（北京时间）", quote: "限的是能力节奏，不是 capex……安全话语是真实的，但商业模式正在演化为监管俘获。", url: "https://investinglive.com/stocks/altman-and-amodei-both-want-a-speed-limit-on-ai-a-look-at-who-it-protects/" }
      ],
      analysis: "Button 的三层读法（护城河、反垄断隐患、以对华管制为前提）是可检验假设而非结论：若后续立法草案出现“驻场评估员”等条款，护城河判断增强；若两家绕过立法直接协调产品上限，反垄断风险上升。9/14 Nvidia 下跌被买回是历史佐证，不构成未来保证。",
      tags: ["AI × 金融"]
    },
    {
      id: "ai4", sector: "ai", rank: 4, org: "CNBC",
      title: "Nvidia GTC：Nemotron 4 开放权重与太空 AI 服务器",
      fact: "Nvidia 发布 Nemotron 4 开放权重模型家族（Ultra/Super/Lightning 三档，Super 2027 年初上线，主打编码与智能体），首发任务路由“决策模型”Nemotron Decision；太空 AI 服务器由富士康休斯顿制造；另发布聚变模拟库 cuPlasma 与安全评测套件 Model Risk Bench。",
      why: "开放权重路线获得最大算力厂商的持续投入，影响模型生态格局与下游科研/产业的可获得性；太空服务器拓展极端场景算力边界。",
      reported: "2026-12-01 18:00", reportedISO: "2026-12-01T18:00+08:00",
      event: "GTC 华盛顿 11-30（周一）开幕。",
      source: { name: "CNBC", url: "https://www.cnbc.com/2026/12/01/nvidia-nemotron-4-open-models.html" },
      moreSources: [{ name: "Digest AI 汇总", url: "https://digestai.news/daily/2026-12-01" }],
      image: null,
      opinions: [
        { who: "Kari Briski（Nvidia 生成式 AI 软件 VP）", when: "12-01 记者会", quote: "开放模型是 Nvidia 的长期承诺。", url: "https://www.cnbc.com/2026/12/01/nvidia-nemotron-4-open-models.html" }
      ],
      analysis: "开放权重与封闭前沿的路线之争同时是监管博弈的代理战场：美国立法者担忧中国开放模型（Kimi/DeepSeek）的安全外溢，Nvidia 以美国开放生态对冲。观察信号：黄仁勋周四国会作证后开放模型监管口径是否变化。",
      tags: ["AI × 半导体"]
    },
    {
      id: "ai5", sector: "ai", rank: 5, org: "The Guardian",
      title: "Anthropic 澄清“AI 破解后量子加密”：无即时威胁",
      fact: "Anthropic 澄清其研究挑战了 ML-KEM/ML-DSA 后量子加密标准的数学假设，但密码学专家独立评估认定对现行加密无即时威胁；Guardian 指出云厂商、VPN、Signal 乃至 NSA 的中长期迁移成本已被摆上桌面。",
      why: "关系到科研与产业数据基础设施的长期安全规划；“AI 加速密码分析”成为可预期的研究前沿。",
      reported: "2026-12-01 19:54", reportedISO: "2026-12-01T19:54+08:00",
      event: "Anthropic 研究披露于 11-30 前后，澄清见于 12-01 汇总报道。",
      source: { name: "The Guardian", url: "https://www.theguardian.com/us-news/2026/dec/01/first-thing-anthropic-delays-ai-development-for-six-weeks-after-encryption-breakthrough" },
      moreSources: [{ name: "The Neuron", url: "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/" }],
      image: null,
      opinions: [],
      analysis: "“无即时威胁”是当前专家共识，但数学假设被挑战意味着标准演进压力真实存在；对依赖长期保密的数据（科研、金融、政务）是提前规划迁移的信号，而非恐慌理由。观察信号：NIST 是否启动标准修订讨论。",
      tags: []
    },
    {
      id: "ai6", sector: "ai", rank: 6, org: "Financial Times（经 Reuters）",
      title: "OpenAI 200 亿美元融资轮仍难关闭",
      fact: "FT 援引消息人士报道，OpenAI 在下调估值与募资目标后仍难完成最新一轮约 200 亿美元融资；Anthropic IPO 估值低于预期形成连锁压力。",
      why: "私募端融资温度是 AI 资本开支周期的先行指标，与公开市场估值分层互为印证。",
      reported: "2026-12-01 20:25", reportedISO: "2026-12-01T20:25+08:00",
      event: null,
      source: { name: "Reuters（转引 FT）", url: "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases" },
      moreSources: [{ name: "Digest AI 转引 FT", url: "https://digestai.news/daily/2026-12-01" }],
      image: null,
      opinions: [],
      analysis: "单一信源（FT 消息人士），未经公司确认，按“据报道”处理。若属实，说明私募市场对纯叙事资产的定价纪律在恢复；与 Anthropic 公开股价创新高并不矛盾——分层而非整体退潮。观察信号：本轮最终关闭规模与估值。",
      tags: ["AI × 金融"]
    },
    {
      id: "ai7", sector: "ai", rank: 7, org: "The Neuron",
      title: "OpenAI 反诉 Apple：商业机密与供应商之争",
      fact: "OpenAI 就 Apple 此前诉讼提起反诉，指控其窃取商业机密并干预硬件供应商；Apple 回应称反诉是“转移视线”。",
      why: "AI 与终端硬件巨头的法律战影响设备端 AI 合作格局与供应链站队。",
      reported: "2026-12-01 11:48", reportedISO: "2026-12-01T11:48+08:00",
      event: null,
      source: { name: "The Neuron", url: "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/" },
      moreSources: [],
      image: null,
      opinions: [
        { who: "Apple（公司回应）", when: "12-01 汇总报道所载", quote: "反诉是转移视线。", url: "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/" }
      ],
      analysis: "诉讼细节未公开，胜负难判；但供应商干预指控若进入证据开示，可能暴露 AI 硬件供应链的排他性安排。观察信号：法院是否受理反诉核心主张。",
      tags: []
    },
    {
      id: "ai8", sector: "ai", rank: 8, org: "Unite.AI / CNBC（经 Digest AI）",
      title: "小鹏全系换装自研图灵芯片，替换 Nvidia",
      fact: "小鹏 12-01 宣布全系车型搭载自研 Turing AI 芯片，全面替换 Nvidia 半导体，十年自研硬件布局落地，下一步瞄准机器人。",
      why: "与对华 16nm 代工管制同日出现，是“管制倒逼自研替代”叙事的具体注脚，影响车规 AI 芯片供应格局。",
      reported: "2026-12-01 21:02", reportedISO: "2026-12-01T21:02+08:00",
      event: "小鹏 12-01 宣布。",
      source: { name: "Digest AI（汇总 Unite.AI / CNBC）", url: "https://digestai.news/daily/2026-12-01" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "自研芯片的制造端仍受代工管制约束（见半导体第 1 条），设计自主≠制造自主；替换 Nvidia 的规模与性能代价尚待第三方评测。观察信号：图灵芯片代工厂与制程节点披露。",
      tags: ["AI × 半导体"]
    },
    {
      id: "ai9", sector: "ai", rank: 9, org: "The Neuron",
      title: "Google 让步：搜索历史可单独退出 AI 训练",
      fact: "Google 新增独立开关，用户可保留搜索历史但拒绝其用于生成式 AI 训练，数月内全球推送；此前“全关或全开”政策曾引发消费者组织调查。",
      why: "数据同意粒度成为 AI 训练合规的新基准，影响依赖用户数据的产品设计与监管预期。",
      reported: "2026-12-01 11:48", reportedISO: "2026-12-01T11:48+08:00",
      event: "Google 11-30 宣布设置变更。",
      source: { name: "The Neuron", url: "https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-1-2026/" },
      moreSources: [{ name: "AI Frontier Daily", url: "https://sflood.com/en/daily/ai-2026-12-01" }],
      image: null,
      opinions: [],
      analysis: "让步幅度有限（默认仍可能 opt-in），但确立了“分离同意”先例；其他司法辖区可能跟进类似要求。观察信号：欧盟监管机构是否将其作为合规参照。",
      tags: []
    },
    {
      id: "ai10", sector: "ai", rank: 10, org: "AI Weekly",
      title: "DeepMind 机器人实验室 31 天发现新碳-碳成键反应",
      fact: "Google DeepMind 的 Gemini 4 Argon 与 Molecule.one 自动化平台配对，31 天内验证一种新碳-碳成键反应：96 次自动实验成功 37 次，生成 52 个化合物中约 75% 不在主流商业目录。",
      why: "AI for Science 从“预测已知”走向“发现未知”的标志性案例，对化学/材料科研范式有直接参照意义。",
      reported: "2026-12-01（当日汇总）", reportedISO: "2026-12-01T12:00+08:00",
      event: "双方 11-30 宣布。",
      source: { name: "AI Weekly", url: "https://aiweekly.co/ai-news-today" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "成功率与新颖度数据来自合作方披露，缺独立复现；但“AI 提案+机器人验证”的闭环周期（31 天）本身是可迁移的方法论信号。观察信号：独立实验室复现与论文同行评审。",
      tags: []
    },

    /* ============ 02 半导体 ============ */
    {
      id: "s1", sector: "semi", rank: 1, org: "East Asia Brief",
      title: "台积电冻结中国 16nm 及以下代工订单",
      fact: "美 BIS 11/19 新规取消“非 AI 消费芯片”豁免，16nm 以下逻辑代工一律需出口许可；台积电暂停相关中国客户投片与出货，客户被限回 28/40nm，三星代工同步跟进。中国占台积电 Q3 营收已降至 5%（约 23 亿美元）；百度昆仑芯、字节、阿里平头哥、小米自研芯片受波及。",
      why: "管制从“卖芯片”升级到“造芯片”，直接重塑中国 AI 芯片路线图与全球代工客户结构；对科研用先进制程流片渠道亦有间接影响。",
      reported: "2026-12-01 14:00", reportedISO: "2026-12-01T14:00+08:00",
      event: "BIS interim final rule 11-19 生效；台积电 10 月营收同比 +59.7% 显示美系订单撑满先进产能。",
      source: { name: "East Asia Brief", url: "https://eastasiabrief.com/semiconductors/tsmc-freezes-sub-16nm-wafer-orders-china-under-us-1927" },
      moreSources: [
        { name: "Reuters（11-19 背景）", url: "https://www.investing.com/news/stock-market-news/tsmc-tightens-china-ai-chip-curbs-as-new-us-rules-close-manufacturing-loophole-sources-say-5038806" },
        { name: "Bits & Bites 简报", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" }
      ],
      image: { file: "images/semi-eab-tsmc.webp", caption: "East Asia Brief 报道配图（台积电相关）", credit: "East Asia Brief", url: "https://eastasiabrief.com/semiconductors/tsmc-freezes-sub-16nm-wafer-orders-china-under-us-1927" },
      opinions: [
        { who: "SemiAnalysis（半导体研究机构）", when: "11-30 04:02（北京时间）", quote: "我们的中国判断不变……已看到供应链订单取消与冻结，黄仁勋回归也解决不了这个问题。", url: "https://www.threads.com/@semianalysis/post/DgVpERjo6FT/" },
        { who: "台积电（公司回应）", when: "11-19 对 Reuters", quote: "台积电知悉并将遵守适用的 BIS 新规。", url: "https://www.investing.com/news/stock-market-news/tsmc-tightens-china-ai-chip-curbs-as-new-us-rules-close-manufacturing-loophole-sources-say-5038806" }
      ],
      analysis: "短期营收冲击有限（中国占比已降至 5%），但中长期加速中国设计端向国产代工迁移，良率与光刻设备是瓶颈。反向情景：许可通道实际放行部分非 AI 订单，冻结范围收窄。观察信号：12/10 台积电 11 月营收、BIS 许可审批案例。",
      tags: ["AI × 半导体"]
    },
    {
      id: "s2", sector: "semi", rank: 2, org: "Bits & Bites（引 Bloomberg）",
      title: "荷兰正式反对美国 MATCH Act",
      fact: "荷兰政府公开反对美国国会 MATCH Act：法案拟将 ASML 管制从 EUV 扩至 DUV 及维护/软件服务，并要求盟国 150 天内对齐否则美方直接执法；已过委员会未过全院。ASML 约 1/3 营收来自中国。",
      why: "盟友体系对域外管制的执行力出现公开裂缝，决定设备管制升级的概率分布，直接影响光刻供应链与设备股估值。",
      reported: "2026-12-01 03:00", reportedISO: "2026-12-01T03:00+08:00",
      event: "JPMorgan 测算发表于 11-30。",
      source: { name: "Bits & Bites", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" },
      moreSources: [{ name: "Bloomberg（JPMorgan 测算）", url: "https://www.bloomberg.com/news/articles/2026-11-30/asml-s-2028-sales-face-10-cut-under-match-act-jpmorgan-says" }],
      image: null,
      opinions: [
        { who: "JPMorgan（分析师团队）", when: "11-30 19:01（北京时间）", quote: "若 MATCH Act 落地，ASML 2028 年营收或较现有预期低约 10%。", url: "https://www.bloomberg.com/news/articles/2026-11-30/asml-s-2028-sales-face-10-cut-under-match-act-jpmorgan-says" },
        { who: "荷兰政府（立场声明）", when: "12-01 简报所载", quote: "出口管制决定必须保留为国家主权，域外条款不可接受。", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" }
      ],
      analysis: "-10% 是“法案通过”的条件情景而非基准预测；荷兰反对+未过全院意味着概率仍偏低，但委员会已过说明立法动能真实。观察信号：全院表决日程、荷兰是否提出替代许可框架。",
      tags: ["半导体 × 金融"]
    },
    {
      id: "s3", sector: "semi", rank: 3, org: "Bits & Bites",
      title: "三星 2nm 或代工 Amazon Graviton 6 与 Google Axion 3",
      fact: "据报道三星代工成为 Amazon Graviton 6 与 Google Axion 3 服务器 CPU 的 2nm 候选供应源，两颗芯片预计 2027 下半年发布、三星 2028 量产；未获任何公司确认。",
      why: "若属实，是先进节点订单从台积电单极向第二供应源扩散的首个超大客户信号。",
      reported: "2026-12-01 03:00", reportedISO: "2026-12-01T03:00+08:00",
      event: null,
      source: { name: "Bits & Bites", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "传闻级别，良率是核心门槛；背景逻辑（台积电先进产能紧张）成立使传闻可信度中等。观察信号：三星 2nm 良率披露、Amazon/Google 供应链表态。",
      tags: ["AI × 半导体"]
    },
    {
      id: "s4", sector: "semi", rank: 4, org: "Bits & Bites",
      title: "美国对马新出口先进 AI 芯片设许可",
      fact: "美商务部 interim final rule 要求向马来西亚、新加坡等国出口/再出口/转移先进 AI 芯片须许可，旨在封堵中国借第三国数据中心远程使用算力；美企运营数据中心据报豁免；柔佛-新加坡数据中心概念股下跌。",
      why: "管制首次覆盖“算力访问”而非仅芯片物理流向，东南亚 AI 数据中心投资逻辑被改写。",
      reported: "2026-12-01 03:00", reportedISO: "2026-12-01T03:00+08:00",
      event: null,
      source: { name: "Bits & Bites", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" },
      moreSources: [],
      image: { file: "images/semi-bnb-johor.jpg", caption: "柔佛新山天际线（示意图，非事件现场）", credit: "Bits & Bites / Wikimedia Commons（aamanatullah，CC BY 2.0）", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" },
      opinions: [],
      analysis: "豁免边界（美企运营）决定实际冲击面；依赖中国需求的柔佛项目风险最高。观察信号：规则最终稿的豁免定义、马来西亚政府回应。",
      tags: ["AI × 半导体"]
    },
    {
      id: "s5", sector: "semi", rank: 5, org: "Bits & Bites（引野村）",
      title: "PCB 短缺警告：玻纤布织机成 AI 新瓶颈",
      fact: "全球电子协会警告 PCB 供应链短缺：高多层板交期 16–20 周以上，短缺预计持续至 2027 上半年；AI 服务器板层数升至 40–60 层。上游玻纤布织机约 90% 由丰田自动织机供应，交期从约 3 年拉长到 5 年（野村）。",
      why: "AI 硬件扩张的约束正从芯片向材料/设备上游扩散，影响服务器交付节奏与成本曲线。",
      reported: "2026-12-01 03:00", reportedISO: "2026-12-01T03:00+08:00",
      event: null,
      source: { name: "Bits & Bites", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" },
      moreSources: [],
      image: { file: "images/semi-bnb-glasscloth.jpg", caption: "玻璃纤维布（示意图）", credit: "Bits & Bites / Wikimedia Commons（Cjp24，public domain）", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" },
      opinions: [
        { who: "野村（Nomura，报告转引）", when: "12-01 简报所载", quote: "织机交期已从约三年增至五年，Nittobo 扩产受织机供给约束。", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" }
      ],
      analysis: "单一设备商垄断+长交期=典型瓶颈资产；但 PCB 短缺警告来自行业协会，存在夸大以争取政策关注的动机。观察信号：高多层板报价与交期季度变化、丰田自动织机订单披露。",
      tags: ["AI × 半导体"]
    },
    {
      id: "s6", sector: "semi", rank: 6, org: "TrendForce（经 Bits & Bites）",
      title: "8 英寸代工利用率近 90%，AI 电源芯片涨价",
      fact: "TrendForce 预计 2026 年前十大 8 英寸代工厂平均利用率接近 90%、2027 上半年仍高于 80%；AI 服务器与边缘 AI 拉动电源管理/功率器件需求，叠加台积电/三星削减 8 英寸产能，部分厂今年涨价 5–20%。",
      why: "成熟节点并非过剩叙事：AI 的电力基础设施需求正在重塑成熟制程供需与定价。",
      reported: "2026-12-01 03:00", reportedISO: "2026-12-01T03:00+08:00",
      event: null,
      source: { name: "Bits & Bites（TrendForce）", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" },
      moreSources: [],
      image: null,
      opinions: [
        { who: "TrendForce（研究机构预测）", when: "12-01 简报所载", quote: "2027 年成熟节点进一步涨价难以避免。", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" }
      ],
      analysis: "涨价持续性取决于 AI 电源需求斜率与厂商扩产纪律；汽车/工业客户可能成为被挤出方。观察信号：2027 上半年长约价格谈判结果。",
      tags: ["AI × 半导体"]
    },
    {
      id: "s7", sector: "semi", rank: 7, org: "Bits & Bites",
      title: "佳能时隔 24 年重返光刻机市场",
      fact: "佳能发布 FPA-6300AS6 ArF 干式光刻机（0.93 NA），12 月初开放订购，瞄准存储/功率/传感器成熟制程，12/9–11 SEMICON Japan 展出。",
      why: "ASML 受地缘政治挤压之际，日本厂商切入成熟节点光刻，供给多元化与国产替代叙事同频。",
      reported: "2026-12-01 03:00", reportedISO: "2026-12-01T03:00+08:00",
      event: "佳能 11-24 宣布。",
      source: { name: "Bits & Bites", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" },
      moreSources: [],
      image: { file: "images/semi-bnb-canon.jpg", caption: "佳能东京总部（示意图）", credit: "Bits & Bites / Wikimedia Commons（Asanagi，CC0）", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" },
      opinions: [],
      analysis: "干式 ArF 面向成熟节点，不触碰 EUV 管制红线，政治风险低；能否起量取决于性价比与稼动率验证。观察信号：SEMICON Japan 后首批订单客户名单。",
      tags: []
    },
    {
      id: "s8", sector: "semi", rank: 8, org: "Bits & Bites",
      title: "台积电 A14 EDA 工具认证就绪",
      fact: "Cadence 数字全流程/签核与自定义/模拟流程、Synopsys 数字+模拟流程已获台积电 A14 认证，客户可启动 A14 设计；Siemens EDA 部分工具仍在认证中。",
      why: "工具认证是新节点客户设计的先决条件，A14 路线图进入可执行阶段的风向标。",
      reported: "2026-12-01 03:00", reportedISO: "2026-12-01T03:00+08:00",
      event: null,
      source: { name: "Bits & Bites", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" },
      moreSources: [],
      image: { file: "images/semi-bnb-tsmc-fab.jpg", caption: "台积电台南 Fab 14B（示意图）", credit: "Bits & Bites / Wikimedia Commons（CC BY-SA 4.0）", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" },
      opinions: [],
      analysis: "认证进度符合节点迭代节奏，无超预期信息；价值在于确认 A14 未因管制或产能问题推迟。观察信号：首批 A14 流片客户披露。",
      tags: []
    },
    {
      id: "s9", sector: "semi", rank: 9, org: "Bits & Bites",
      title: "三星量产 PCIe 6.0 SSD 供 Nvidia Vera Rubin",
      fact: "三星 PM1763 PCIe 6.0 企业级 SSD 已量产（7 月起），顺序读取约 28.4 GB/s，面向 Nvidia 下一代 Vera Rubin 平台；另展示 V9 QLC NAND 的 BM1773，容量 16TB–256TB（E3.S）。",
      why: "AI 服务器存储带宽与容量军备竞赛升级，KV cache 分层存储成为推理成本的新变量。",
      reported: "2026-12-01 03:00", reportedISO: "2026-12-01T03:00+08:00",
      event: "PM1763 量产始于 2026 年 7 月。",
      source: { name: "Bits & Bites", url: "https://bits-and-bites.com/en/semiconductor-briefing-en-2026-12-01/" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "PCIe 6.0 SSD 与 CXL 内存池（同日三星另项实验）共同指向“推理内存层级化”趋势；对 NAND 厂商是结构性利好但需验证服务器厂采纳节奏。观察信号：Vera Rubin 平台存储配置披露。",
      tags: ["AI × 半导体"]
    },
    {
      id: "s10", sector: "semi", rank: 10, org: "Financial Times（经 Digest AI）",
      title: "韩国 11 月出口翻倍，半导体占 51.8%",
      fact: "据 FT 报道，韩国 11 月出口同比翻倍至 1216 亿美元，半导体占比 51.8%，AI 芯片需求为主引擎。",
      why: "全球 AI 资本开支仍在加速的最硬宏观数据之一，与“减速叙事”形成直接对照。",
      reported: "2026-12-01（当日汇总）", reportedISO: "2026-12-01T12:00+08:00",
      event: "韩国 11 月出口数据 12-01 公布。",
      source: { name: "Digest AI（转引 FT）", url: "https://digestai.news/daily/2026-12-01" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "翻倍增速含基数与价格因素，需看量价拆分；但方向上确认 AI 硬件需求未因安全叙事降温。观察信号：12 月出口是否维持斜率、HBM 合约价。",
      tags: ["AI × 半导体", "半导体 × 金融"]
    },

    /* ============ 03 世界金融市场 ============ */
    {
      id: "f1", sector: "fin", rank: 1, org: "Reuters",
      title: "美联储 12/9 加息几乎完全定价",
      fact: "市场定价 12/9 加息为确定事件，加息 50bp 概率约 6–8%；本周美国劳动力数据密集，周五 11 月非农为焦点；AI 繁荣正加剧通胀压力。",
      why: "加息周期而非降息周期是当前全球资产定价的重力源，决定美元、债市与风险资产的相对吸引力。",
      reported: "2026-12-01 11:00", reportedISO: "2026-12-01T11:00+08:00",
      event: "FOMC 12/9 议息；非农 12/5（周五）公布。",
      source: { name: "Reuters / Business Standard", url: "https://www.business-standard.com/markets/news/asian-stocks-pause-dollar-supported-as-ai-and-us-fed-risks-in-focus-126120100098_1.html" },
      moreSources: [{ name: "Reuters / Euronext", url: "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases" }],
      image: null,
      opinions: [
        { who: "Chris Weston（Pepperstone 研究主管）", when: "12-01 客户笔记", quote: "本周最有意思的辩论是：好经济数据究竟引发风险资产抛售，还是“好消息再次成为好消息”。", url: "https://www.business-standard.com/markets/news/asian-stocks-pause-dollar-supported-as-ai-and-us-fed-risks-in-focus-126120100098_1.html" }
      ],
      analysis: "争论已转向 1 月/3 月是否连续加息与终端利率位置；强数据→连续加息→纳指二次探底是主要尾部风险（上月 VIX 曾到 40）。观察信号：非农薪资分项、12/9 点阵图。",
      tags: []
    },
    {
      id: "f2", sector: "fin", rank: 2, org: "Reuters",
      title: "全球股市 12 月开门红，纳指最弱 11 月",
      fact: "全球股市周二上涨开启 12 月；纳斯达克上月录得 2008 年以来最弱 11 月（AI 循环融资担忧+中期选举民主党横扫+黄仁勋罢免复职风波）；VIX 从峰值 40 回落至 20.55；欧洲 STOXX 600 +0.4% 创两周新高。",
      why: "波动率结构（峰值 40→20.55）显示恐慌释放但未出清，AI 权重股的货币化验证仍是指数级风险。",
      reported: "2026-12-01 20:25", reportedISO: "2026-12-01T20:25+08:00",
      event: null,
      source: { name: "Reuters / Euronext", url: "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases" },
      moreSources: [],
      image: null,
      opinions: [
        { who: "Kiran Ganesh（UBS 财富管理多资产策略师）", when: "12-01 对 Reuters", quote: "仓位已大幅减轻，但 AI 公司仍是指数权重核心，货币化或投资一旦令人失望，波动潜力仍大。", url: "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases" }
      ],
      analysis: "反弹由科技股月末修复驱动，广度有限；“开门红”不等于趋势反转。观察信号：反弹是否扩散至非 AI 板块、VIX 能否稳在 20 以下。",
      tags: ["AI × 金融"]
    },
    {
      id: "f3", sector: "fin", rank: 3, org: "Reuters",
      title: "美债 10 年期盘中触及 5%",
      fact: "10 年期美债收益率盘中升约 7.4bp 至 5%，2 年期升约 4bp 至 4.78%；欧元区相反，德国通胀低于预期带动欧债收益率下行。",
      why: "5% 的长端利率是风险资产估值的重力线，也决定股债相对配置价值。",
      reported: "2026-12-01 20:25", reportedISO: "2026-12-01T20:25+08:00",
      event: null,
      source: { name: "Reuters / Euronext", url: "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases" },
      moreSources: [{ name: "CaixaBank 日报", url: "https://www.caixabankresearch.com/en/publications/financial-markets-daily-report/01-december-2026" }],
      image: null,
      opinions: [
        { who: "Dorian Carrell（Schroders 多资产收益主管）", when: "12-01 对 Reuters", quote: "一切取决于下周美联储。若会议平静无意外信号，美元可能接近峰值，本币债与新兴市场机会将打开。", url: "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases" }
      ],
      analysis: "美欧利率分化扩大利好美元短期支撑，但 Carrell 的“美元见顶”情景若成立，非美债与本币资产有配置窗口。观察信号：12/9 会议语气、欧元区通胀终值。",
      tags: []
    },
    {
      id: "f4", sector: "fin", rank: 4, org: "Reuters",
      title: "AI 估值分层：私募降温与护城河定价并存",
      fact: "FT 报道 OpenAI 融资困难（见 AI 第 6 条）；Saxo 策略师指出 Anthropic IPO 挑战了“公开市场自动认可私募高估值”的假设；而 Button 观察到 Anthropic 股价在延期宣布当天创 IPO 后新高 100 美元。",
      why: "同一资产在私募/公开两端定价分裂，是理解当前 AI 交易结构的核心线索。",
      reported: "2026-12-01 20:25", reportedISO: "2026-12-01T20:25+08:00",
      event: null,
      source: { name: "Reuters / Euronext", url: "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases" },
      moreSources: [{ name: "investingLive", url: "https://investinglive.com/stocks/altman-and-amodei-both-want-a-speed-limit-on-ai-a-look-at-who-it-protects/" }],
      image: null,
      opinions: [
        { who: "Charu Chanana（Saxo 首席投资策略师）", when: "12-01 对 Reuters", quote: "Anthropic IPO 没有关上未来上市的大门，但它挑战了“公开市场会自动认可私募高估值”这一假设。", url: "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases" }
      ],
      analysis: "分层的可能结果：有监管护城河+真实收入的寡头溢价，纯叙事资产折价。不确定性：护城河定价依赖立法预期，若监管转向反垄断则逻辑反转。观察信号：OpenAI 轮最终条款、Anthropic 成交量持续性。",
      tags: ["AI × 金融"]
    },
    {
      id: "f5", sector: "fin", rank: 5, org: "Reuters",
      title: "Nvidia 盘前 +4.5%：GTC 与国会作证周",
      fact: "Nvidia 盘前涨 4.5%，标普期货指向高开；GTC 开发者大会周一开幕，黄仁勋周二闭门会见议员、周四赴参议院银行委员会公开作证。",
      why: "单一公司同时承载 AI 资本开支预期与开放模型监管博弈，其国会口径是本周最值得盯的政策信号。",
      reported: "2026-12-01 20:25", reportedISO: "2026-12-01T20:25+08:00",
      event: "参议院公开作证定于 12/4（周四）。",
      source: { name: "Reuters / Euronext", url: "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases" },
      moreSources: [],
      image: { file: "images/ai-cnbc-nemotron.jpg", caption: "黄仁勋出席参议院听证（CNBC 报道配图）", credit: "CNBC / Getty Images", url: "https://www.cnbc.com/2026/12/01/nvidia-nemotron-4-open-models.html" },
      opinions: [],
      analysis: "盘前涨幅反映 GTC 产品周期预期，与基本面订单无关的部分需警惕回吐；作证若释放对华销售软化信号则与 Amodei“管制前提”叙事冲突。观察信号：12/4 作证实录、对华许可口径。",
      tags: ["AI × 金融", "AI × 半导体"]
    },
    {
      id: "f6", sector: "fin", rank: 6, org: "Reuters",
      title: "美元回落，日元逼近 160 干预线",
      fact: "美元指数 104.18（-0.23%），低于周一 20 个月高点 104.59；11 月美元涨 2.4% 为 2025 年 7 月以来最强月份；美元/日元 159.78，160 被部分交易员视为日本干预触发线；欧元 1.0918、英镑 1.307。",
      why: "日元干预线是全球套息交易与风险情绪的开关之一，美元见顶争论直接影响非美资产配置。",
      reported: "2026-12-01 20:25", reportedISO: "2026-12-01T20:25+08:00",
      event: null,
      source: { name: "Reuters / Euronext", url: "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "160 是心理与政策双重关口，干预与否取决于美日利差预期而非点位本身；若 Fed 加息落地而 BOJ 按兵不动，压力续增。观察信号：日本财务省口头干预频率、BOJ 12 月会议口径。",
      tags: []
    },
    {
      id: "f7", sector: "fin", rank: 7, org: "Reuters",
      title: "亚太分化：韩台涨、日港 A 跌",
      fact: "费城半导体指数隔夜 +2.7% 背景下：KOSPI +1.5%、台股 +0.3%、日经 -0.2%、恒指 -1.1%、A 股蓝筹 -1%；MSCI 亚太除日本 +0.4%。",
      why: "同一利好下市场反应分化，说明资金在 AI 链内部按敞口纯度选择，而非整体撤退或涌入。",
      reported: "2026-12-01 11:00", reportedISO: "2026-12-01T11:00+08:00",
      event: null,
      source: { name: "Reuters / Business Standard", url: "https://www.business-standard.com/markets/news/asian-stocks-pause-dollar-supported-as-ai-and-us-fed-risks-in-focus-126120100098_1.html" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "韩台受益于存储/代工纯敞口，港 A 受管制与内需双重压制；分化延续意味着“AI 贝塔”策略失效、需个股/环节选择。观察信号：北向资金与韩国半导体出口同步性。",
      tags: ["半导体 × 金融"]
    },
    {
      id: "f8", sector: "fin", rank: 8, org: "Reuters",
      title: "黄金 3656 美元、比特币 61,180 美元",
      fact: "加息预期下黄金仍涨 0.85% 至约 3656 美元/盎司；比特币涨 3.8% 至 61,180 美元。",
      why: "黄金与实际利率的传统负相关弱化，提示市场在对冲“AI 通胀+地缘”的复合风险。",
      reported: "2026-12-01 20:25", reportedISO: "2026-12-01T20:25+08:00",
      event: null,
      source: { name: "Reuters / Euronext", url: "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "黄金强势若持续，说明定价主线从“利率”转向“信用/地缘对冲”；比特币反弹则更像风险偏好修复而非独立叙事。观察信号：黄金与美债实际利率的背离是否扩大。",
      tags: []
    },
    {
      id: "f9", sector: "fin", rank: 9, org: "Reuters",
      title: "油价反弹：霍尔木兹航运遇袭",
      fact: "Brent +1.8% 至 92.06 美元、WTI +1.58% 至 83.69 美元；此前油价刚录得 6 月以来首个单月下跌，霍尔木兹海峡航运袭击重新主导定价。",
      why: "能源地缘风险是通胀路径的外生开关，直接影响 Fed 加息斜率与全球风险偏好。",
      reported: "2026-12-01 20:25", reportedISO: "2026-12-01T20:25+08:00",
      event: null,
      source: { name: "Reuters / Euronext", url: "https://live.euronext.com/en/financial-news/world-stocks-kick-december-gains-dollar-eases" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "袭击若升级至实质断供，油价上行将强化连续加息情景；反之供应改善信号回归则油价回落。观察信号：海峡通行量与保险费率、OPEC+ 表态。",
      tags: []
    },
    {
      id: "f10", sector: "fin", rank: 10, org: "Financial Times（经 Digest AI）",
      title: "金属矿业指数 8 月以来蒸发约 5000 亿美元",
      fact: "据 FT 报道，MSCI 金属矿业指数自 8 月高点跌约 25%，蒸发约 5000 亿美元市值，反映市场对数据中心相关金属需求前景的担忧。",
      why: "AI 交易的“上游信仰”开始松动，是资本开支周期预期变化的边缘信号。",
      reported: "2026-12-01（当日汇总）", reportedISO: "2026-12-01T12:00+08:00",
      event: null,
      source: { name: "Digest AI（转引 FT）", url: "https://digestai.news/daily/2026-12-01" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "与韩国出口翻倍并存说明市场在区分“已落地订单”与“远期叙事”；金属下跌更多是远期需求折价而非当期短缺逆转。观察信号：铜/铝数据中心用途订单披露。",
      tags: ["AI × 金融"]
    },

    /* ============ 04 超快光学 ============ */
    {
      id: "o1", sector: "opt", rank: 1, org: "Optica OPN",
      title: "EPFL 片上纳焦飞秒激光追平商用光纤激光器",
      fact: "Kippenberg 组在铒离子注入氮化硅平台上实现集成 Mamyshev 振荡器：1.05 nJ 脉冲、压缩后 147 fs、175.5 MHz 重频，千瓦级峰值功率直接在片上产生 1.5 倍频程超连续谱，并可直驱 5 THz 带宽太赫兹时域光谱系统；脉冲能量超以往集成超快源两个数量级。",
      why: "二十年来“集成超快源性能追不上台式光纤激光器”的缺口被补上，通向单片自参考频率梳；对超快激光产业格局是实质性替代信号。",
      reported: "2026-12-01（Optica OPN 12 月刊发布日）", reportedISO: "2026-12-01",
      event: "论文发表于 Nature 654, 57 (2026)。",
      source: { name: "Optica OPN / Nature", url: "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/a_nanojoule_femtosecond_laser_on_a_photonic_chip/" },
      moreSources: [],
      image: { file: "images/opt-opn-chiplaser.jpg", caption: "OPN 文章配图：集成锁模激光器研究概述图", credit: "Optica OPN（2026 年 12 月刊）", url: "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/a_nanojoule_femtosecond_laser_on_a_photonic_chip/" },
      opinions: [
        { who: "EPFL Kippenberg 团队（OPN 研究概述）", when: "12-01 OPN 刊出", quote: "此类光源有望变得紧凑、低成本、抗振动，显著扩展超快光子学的科学与工业应用。", url: "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/a_nanojoule_femtosecond_laser_on_a_photonic_chip/" }
      ],
      analysis: "关键不在单点参数而在“系统级可用性”：直驱太赫兹光谱证明可作光纤激光器 drop-in 替代。不确定性：长期可靠性、封装与成本未披露。观察信号：独立实验室复现、产业界授权/合作动向。对科研：Mamyshev 集成架构值得跟进布局。",
      tags: ["超快光学 × 半导体"]
    },
    {
      id: "o2", sector: "opt", rank: 2, org: "SLAC 国家加速器实验室",
      title: "SLAC 首测硬 X 射线 XFEL 170 阿秒脉冲",
      fact: "SLAC 团队用分光-延迟-合束的镜面“秒表”方案，首次直接标定硬 X 射线自由电子激光脉宽为 170 阿秒，成果发表于 Nature，可拍摄芯片材料内部电子运动。",
      why: "阿秒硬 X 射线从“有工具”进入“可计量”阶段，为材料/芯片/聚变/量子研究提供可标定的超快探针。",
      reported: "2026-11-30（SLAC 官网发布日，当地时间）", reportedISO: "2026-11-30",
      event: "论文发表于 Nature。",
      source: { name: "SLAC 新闻", url: "https://www6.slac.stanford.edu/news/2026-11-30-slac-team-reports-first-direct-measurement-shortest-ever-high-energy-x-ray-pulses" },
      moreSources: [],
      image: { file: "images/opt-slac-xfel.jpg", caption: "SLAC 阿秒计量方案示意图", credit: "SLAC National Accelerator Laboratory", url: "https://www6.slac.stanford.edu/news/2026-11-30-slac-team-reports-first-direct-measurement-shortest-ever-high-energy-x-ray-pulses" },
      opinions: [
        { who: "Diling Zhu（SLAC 高级科学家，项目负责人）", when: "11-30 SLAC 新闻", quote: "以前有阿秒硬 X 射线就像有把锋利的手术刀却不知道它多锋利。现在知道了，就能磨得更锋利。", url: "https://www6.slac.stanford.edu/news/2026-11-30-slac-team-reports-first-direct-measurement-shortest-ever-high-energy-x-ray-pulses" }
      ],
      analysis: "计量能力先于应用爆发是超快领域的典型路径；170 as 标定后，脉宽压缩与泵浦-探针实验设计才有基准。观察信号：LCLS 用户实验提案中阿秒硬 X 射线占比。",
      tags: []
    },
    {
      id: "o3", sector: "opt", rank: 3, org: "Phys.org（SPIE）",
      title: "清华单微梳皮米级绝对测距创纪录",
      fact: "清华精仪系鲍成英组在 eLight 发表全光定时工程微梳（OTEM）：注入辅助激光实现动态孤子俘获，响应带宽 >100 MHz、孤子斜率 31.3 ps/μs；单梳分臂做双梳测距，10 ms 内绝对精度收敛至 20 pm，并演示火焰扰动下测距与 >50 dB 反射损耗的 3D 成像。",
      why: "把双梳系统压缩为单梳+注入，免去电子反馈环与腔执行器，是芯片级精密测距/LiDAR 的关键一步；国内团队领跑微梳时域工程方向。",
      reported: "2026-12-01 05:40", reportedISO: "2026-12-01T05:40+08:00",
      event: "论文发表于 eLight；phys.org 报道署名中国科学院来源。",
      source: { name: "Phys.org（中国科学院来源）", url: "https://phys.org/news/2026-11-microcomb-picometer-precision-distance.html" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "20 pm@10 ms 的纪录意义在于“单器件+全光控制”的系统简化，而非精度数字本身；火焰/散射实验显示鲁棒性意识。不确定性：集成化后的注入锁定稳定性。观察信号：芯片级 OTEM 演示、产业测距模组合作。",
      tags: ["超快光学 × 半导体"]
    },
    {
      id: "o4", sector: "opt", rank: 4, org: "Optica OPN",
      title: "Heriot-Watt 实现万条梳齿逐线幅度控制",
      fact: "Reid 组借鉴天文光谱仪交叉色散格式+空间光调制器，在 580–950 nm（200 THz）内对 10,000 条梳齿做灰度级幅度调制，带宽分辨率比 >20,000（比以往高 1–2 个数量级），可动态平坦化 astrocomb 并按需倍增梳齿间隔。",
      why: "astrocomb 是类地系外行星视向速度探测的标定瓶颈；万齿级整形能力同时面向量子技术中的精密波形合成。",
      reported: "2026-12-01（Optica OPN 12 月刊发布日）", reportedISO: "2026-12-01",
      event: null,
      source: { name: "Optica OPN", url: "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/line-by-line_control_of_10_000_frequency_comb_modes/" },
      moreSources: [],
      image: { file: "images/opt-opn-comb.jpg", caption: "OPN 文章配图：梳齿整形研究概述图", credit: "Optica OPN（2026 年 12 月刊）", url: "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/line-by-line_control_of_10_000_frequency_comb_modes/" },
      opinions: [
        { who: "Heriot-Watt Reid 组（OPN 研究概述）", when: "12-01 OPN 刊出", quote: "受大型望远镜天文光谱仪启发，用空间光调制器替代相机，可在全带宽上比以往更精确地控制光谱。", url: "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/line-by-line_control_of_10_000_frequency_comb_modes/" }
      ],
      analysis: "方法创新（1D 光谱→2D 像素匹配）比指标更值得借鉴；astrocomb 落地还需与光谱仪长期稳定性联调。观察信号：望远镜台站实测标定精度报告。",
      tags: []
    },
    {
      id: "o5", sector: "opt", rank: 5, org: "IP Paris",
      title: "等离子体光栅单发测量焦区脉宽",
      fact: "IP Paris 团队在气体中干涉写入等离子体光栅，把脉宽编码进光栅轴向长度并经 Bragg 衍射读出，Ti:sapphire 系统上单发反演 35–130 fs，35 fs 时耐受约 10¹⁶ W/cm² 峰值强度，系统误差仅数飞秒（Optics & Laser Technology，12-01 出版）。",
      why: "超强超短激光焦区诊断长期受光学损伤阈值限制，抗损伤、无晶体的单发路线对 PW 级装置调试实用价值高。",
      reported: "2026-12-01 08:20", reportedISO: "2026-12-01T08:20+08:00",
      event: "论文 12-01 出版（Optics and Laser Technology 204, 116028）。",
      source: { name: "IP Paris / Optics & Laser Technology", url: "https://researchportal.ip-paris.fr/en/publications/single-shot-focal-region-pulse-duration-measurement-using-plasma-/" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "气体介质天然抗损伤是核心优势；向更高强度（10¹⁷–10¹⁸ W/cm²）外推的可行性待验证。观察信号：其他 PW 装置采用该诊断的报导。",
      tags: []
    },
    {
      id: "o6", sector: "opt", rank: 6, org: "Phys.org（SPIE）",
      title: "上海大学全光纤宽带低噪声飞秒激光器",
      fact: "上大特种光纤与先进通信国际联合实验室实现 >100 nm 带宽+压缩后 72 fs 的全光纤锁模激光器，相对强度噪声 <−143 dBc/Hz（100 Hz–1 MHz）、积分抖动 16 fs，均为锁模光纤激光器报道最低水平；无自由空间元件（Advanced Photonics Nexus）。",
      why: "宽带+短脉冲+低噪声三者兼得且全光纤化，面向 OCT、超快成像、光采样与光子 ADC 的工程化光源。",
      reported: "2026-11-24 02:50", reportedISO: "2026-11-24T02:50+08:00",
      event: "论文发表于 Advanced Photonics Nexus。",
      source: { name: "Phys.org / SPIE", url: "https://phys.org/news/2026-11-fiber-laser-combines-ultrashort-pulses.html" },
      moreSources: [],
      image: null,
      opinions: [
        { who: "牟成博（上海大学，团队负责人）", when: "11-23 phys.org 报道", quote: "宽带、短脉冲、低噪声的组合可支撑高分辨 OCT、超快成像、光采样与光子 ADC；全光纤结构让光源更容易走出实验室。", url: "https://phys.org/news/2026-11-fiber-laser-combines-ultrashort-pulses.html" }
      ],
      analysis: "与 EPFL 片上路线互补：全光纤解决稳定性与封装，集成片上解决体积与成本；两者共同压缩传统台式飞秒激光器的市场空间。观察信号：噪声指标独立复测、OCT 厂商采纳。",
      tags: []
    },
    {
      id: "o7", sector: "opt", rank: 7, org: "GoPhotonics",
      title: "Menlo Systems 推在线式光子组件系列",
      fact: "频率梳厂商 Menlo Systems 发布 in-line 光子组件系列，面向光路集成应用（GoPhotonics 12-01 报道）。",
      why: "频率梳龙头向组件化/集成化延伸，与学术界的片上超快趋势同向，是产业侧的印证信号。",
      reported: "2026-12-01 12:27", reportedISO: "2026-12-01T12:27+08:00",
      event: null,
      source: { name: "GoPhotonics", url: "https://www.gophotonics.com/news/details/9553-menlo-systems-rolls-out-in-line-photonic-components-for-versatile-optical-applications" },
      moreSources: [],
      image: null,
      opinions: [],
      analysis: "产品细节有限，按产业动态收录；组件化降低频率梳系统搭建门槛，利好应用端扩散。观察信号：组件规格与定价披露。",
      tags: []
    }
  ],

  trends: [
    {
      title: "AI“安全减速”与“资本开支加速”的对冲",
      basis: "Anthropic/OpenAI 同日自我限速（ai1、ai2），但韩国出口翻倍（s10）、台积电 10 月营收 +59.7%（s1）、Nvidia 千亿美元自建算力承诺（ai4 背景）证明订单未减；Button 指出限的是能力节奏而非 capex（ai3）。",
      refs: ["ai1", "ai3", "s10", "s1"],
      counter: "若“限速”演变为立法层面的算力上限（Amodei 提及但不偏好），capex 逻辑才会真正受损；或 AI 货币化连续不及预期触发资本开支下修。",
      watch: "1 月 Anthropic 是否如期恢复预训练；国会是否接住五项原则； hyperscaler 下一季 capex 指引。"
    },
    {
      title: "芯片管制升级到“制造+算力访问”，盟友体系出现裂缝",
      basis: "16nm 代工冻结（s1）、马新算力许可（s4）、MATCH Act（s2）三线并进；荷兰公开反对域外执法，JPMorgan 的 ASML -10% 仅是条件情景。",
      refs: ["s1", "s4", "s2"],
      counter: "许可通道实际放行部分订单、MATCH Act 全院搁浅，则管制升级概率回落；中国国产代工良率突破快于预期则替代加速。",
      watch: "12/10 台积电 11 月营收；BIS 许可审批案例；MATCH Act 全院日程；荷兰替代框架。"
    },
    {
      title: "宏观处于“好消息=坏消息”临界点",
      basis: "12/9 加息完全定价（f1）、10 年期 5%（f3）、日元 160 干预线与霍尔木兹袭击（f6、f9）构成通胀路径的外生开关；策略师倾向美元接近峰值（f3）。",
      refs: ["f1", "f3", "f6", "f9"],
      counter: "非农走弱+油价回落→加息预期降温→风险资产与黄金同涨的“金发姑娘”窗口；反之强数据→连续加息→纳指二次探底。",
      watch: "12/5 非农薪资分项；12/9 点阵图；日本财务省干预动作；海峡通行量。"
    },
    {
      title: "AI 估值体系分层：护城河溢价与叙事折价并存",
      basis: "OpenAI 私募融资难（ai6）与 Anthropic 公开股价创新高（ai3、f4）分裂；金属矿业 -25%（f10）显示远期叙事退潮；Saxo 指出公开市场不再自动认可私募估值（f4）。",
      refs: ["ai6", "f4", "f10", "ai3"],
      counter: "若监管转向反垄断（两家寡头协调产品上限的隐患），护城河溢价逻辑反转；OpenAI 轮以超预期条款关闭则分层叙事弱化。",
      watch: "OpenAI 轮最终条款；Anthropic 放量持续性；12/4 黄仁勋作证后的开放模型监管口径（f5）。"
    },
    {
      title: "超快光学“集成化拐点”：从台式仪器到芯片级系统",
      basis: "EPFL 片上纳焦飞秒激光追平商用光纤激光器（o1）、清华单微梳皮米测距（o3）、Heriot-Watt 万齿梳整形（o4）、SLAC/巴黎理工计量与诊断突破（o2、o5）、Menlo 组件化（o7）同向。",
      refs: ["o1", "o3", "o4", "o2", "o7"],
      counter: "集成源长期可靠性/成本验证失败，则替代推迟；传统光纤激光器厂商（含 Menlo 部分产品线）以降价与集成反击。",
      watch: "独立复现与产业授权动向；OCT/光子 ADC/芯片级 LiDAR/太赫兹光谱的采纳案例；国内团队（清华、上大）后续工程化进展。"
    }
  ],

  disclaimer: "本页“分析”栏为编者综合判断，不构成投资建议；具名观点均附原始出处。单源与传闻级信息已在条目内标注。"
};