/* 每日情报简报数据 · 2026-12-03
 * fact/why/analysis 为编者整理；analysis 一律标为编者判断。
 * opinions 仅收录可追溯原始出处的具名观点；image 一律 null。
 */
window.BRIEFING = {
  date: "2026-12-03",
  dateLabel: "2026.12.03",
  cutoff: "09:35",
  tzLabel: "北京时间（UTC+8）",
  dates: ["2026-12-03", "2026-12-02", "2026-12-01"],

  sectors: [
    { id: "ai", num: "01", en: "AI DEVELOPMENT", name: "AI 发展", core: "AI 基础设施向轨道和企业工作流扩张，实时语音模型继续压低交互延迟；与此同时，芯片流向与会计披露进入美国国会审查焦点。" },
    { id: "semi", num: "02", en: "SEMICONDUCTORS", name: "半导体", core: "先进制程竞争同时转向本地化产能、High NA 量产准备和合规审查；公告性投资与岗位数字必须和真实量产、良率及交付进度分开判断。" },
    { id: "fin", num: "03", en: "GLOBAL MARKETS", name: "世界金融市场", core: "美股在利率上行中出现防御与 AI 板块分化，美元和美债收益率走强；日元接近干预敏感区，霍尔木兹航运风险推升油价，黄金则受弱于预期的就业数据支撑。" },
    { id: "opt", num: "04", en: "ULTRAFAST OPTICS", name: "超快光学", core: "超快光学的进展集中在更短脉冲、更准测量和更高可用性：软 X 射线阿秒脉冲、硬 X 射线秒表、芯片飞秒激光与全光电子控制正在补齐不同环节。" }
  ],

  signals: [
    { title: "算力边界与治理边界同时外扩", text: "Nvidia 与 SpaceX 把加速计算推向轨道，OpenAI 把代理接入 Salesforce 工作流；但芯片流向和会计披露正受到更严格的国会质询，扩张速度与合规成本需要一起评估。", refs: ["ai1", "ai3", "ai4"] },
    { title: "利率仍是跨资产定价核心", text: "美债收益率与美元同步走强，美股内部转向防御，黄金仅因就业数据弱于预期反弹；日元和原油则同时进入政策敏感区。", refs: ["f1", "f2", "f3", "f4", "f5"] },
    { title: "超快仪器开始比“测量与可用性”", text: "48 as 软 X 射线脉冲、170 as 硬 X 射线直接测量和芯片飞秒激光分别解决产生、诊断和集成问题；下一步应看长期稳定性、复现性和真实实验采用。", refs: ["o1", "o2", "o3"] }
  ],

  news: [
    /* ============ 01 AI 发展 ============ */
    {
      id: "ai1", sector: "ai", rank: 1, lead: true, org: "NVIDIA",
      title: "Nvidia 与 SpaceX 推轨道 AI 计算平台",
      fact: "Nvidia 与 SpaceX 公布 Kyber Galaxy 轨道数据中心参考架构，连接 72 颗 Rubin GPU 与 36 颗 Vera CPU，目标是在约三分之一体积内提供与地面系统相当的算力密度。官方将其定位为前向路线图，产品可用性仍取决于研发、监管和部署条件，不能视为已经发射或投入运营。",
      why: "若辐射耐受、供电和散热问题逐步解决，轨道可能成为特定推理与遥感 workloads 的新部署空间，但需要多年工程验证。",
      reported: "2026-12-02（美东 12 月 1 日发布，日期级）", reportedISO: "2026-12-02",
      event: "Nvidia 官方发布日：美东时间 2026 年 12 月 1 日；具体钟点未披露。",
      source: { name: "NVIDIA Newsroom", url: "https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex" },
      moreSources: [], image: null,
      opinions: [
        { who: "Elon Musk（SpaceX）", when: "2026-12-01 官方公告", quote: "最具经济吸引力的计算部署地点将是太空。", url: "https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex" },
        { who: "Ian Buck（NVIDIA 超大规模与高性能计算副总裁）", when: "2026-12-01 官方公告", quote: "太空是加速计算的下一个前沿，为计算基础设施的构建方式带来新可能。", url: "https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex" }
      ],
      analysis: "编者判断：战略意义大于近期收入意义。轨道数据中心更适合作为长期选项观察，关键不是单颗 GPU 性能，而是发射成本、散热、维护和空间碎片治理能否同时成立。",
      tags: ["AI × 半导体", "轨道计算", "数据中心"]
    },
    {
      id: "ai2", sector: "ai", rank: 2, org: "Google",
      title: "Gemini 4 Live 将语音延迟降至 0.39 秒",
      fact: "Google 发布 Gemini 4 Live 与 Gemini 4 Live Translate。官方称，Gemini 4 Live 相比 Gemini 3.8 Live 将首次音频时间缩短超过 3 倍至 0.39 秒；Translate 将实时翻译启动时间近乎减半，覆盖 70 多种语言。开发者可在 Google AI Studio 与 Gemini Live API 使用 2,000 多种预设声音，Gemini 4 Live 已进入 Gemini 应用并逐步上线 Search，Translate 正在 Google Translate 与 Google Meet 推出。",
      why: "更低延迟会扩大实时语音代理在教育、客服和可穿戴设备中的适用场景，但模型基准并不等于复杂环境中的稳定性。",
      reported: "2026-12-03 01:00", reportedISO: "2026-12-03T01:00+08:00",
      event: "Google 官方博客发布时间：UTC 2026-12-02 17:00。",
      source: { name: "Google Keyword", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/" },
      moreSources: [], image: null,
      opinions: [],
      analysis: "编者判断：竞争已从静态问答转向“对话不中断”。0.39 秒是官方实验条件下的首音频指标，真正决定体验的是弱网、打断、噪声和多轮工具调用中的一致性。",
      tags: ["实时语音", "多语言", "Google"]
    },
    {
      id: "ai3", sector: "ai", rank: 3, org: "OpenAI",
      title: "OpenAI 代理接入 Salesforce 企业工作流",
      fact: "OpenAI 与 Salesforce 扩大合作：增强后的 Salesforce 插件在 ChatGPT 中进入 beta，新增 Sales Cloud、Marketing Cloud 与 Revenue Cloud 工作流，可支持持续跟进、资料准备和任务执行。Salesforce 将向全部开发者和知识工作者提供 ChatGPT Enterprise 与 Codex，既有权限、业务规则和审批继续适用，相关更新需经用户批准。",
      why: "企业 AI 正从聊天窗口进入 CRM 和收入流程，权限继承与审批链将成为可落地性的核心，而不是模型能力本身。",
      reported: "2026-12-03（美东 12 月 2 日发布，日期级）", reportedISO: "2026-12-03",
      event: "OpenAI 官方发布日：美东时间 2026 年 12 月 2 日；具体钟点未披露。",
      source: { name: "OpenAI", url: "https://openai.com/index/expanding-our-salesforce-partnership/" },
      moreSources: [], image: null,
      opinions: [],
      analysis: "编者判断：这是分发与流程绑定的进展，不是自主执行能力已经成熟。企业采购应重点验证操作留痕、权限边界、错误回滚和人工复核，而非只看演示任务是否连贯。",
      tags: ["企业代理", "CRM", "OpenAI"]
    },
    {
      id: "ai4", sector: "ai", rank: 4, org: "CNBC",
      title: "美国参议员质询英伟达会计与芯片流向",
      fact: "据 CNBC 获得的信件，参议员 Elizabeth Warren 与 Ron Wyden 质疑 Nvidia 是否改变会计做法以掩盖与可疑芯片走私有关的交易，并要求提供联邦税务文件、说明高管是否获知自己成为刑事调查对象。信中提到 Nvidia 后来改用客户总部而非账单所在地报告收入；CNBC 发稿时 Nvidia 未立即回应。这里记录的是议员质疑与调查诉求，不代表违规事实已经成立。",
      why: "若会计地域口径和客户流向成为监管重点，芯片企业的披露成本、客户审查与海外收入确认都可能受到影响。",
      reported: "2026-12-03 02:57:56", reportedISO: "2026-12-03T02:57:56+08:00",
      event: "CNBC 发布时间：UTC 2026-12-02 18:57:56；信件要求黄仁勋于 12 月 14 日前回应。",
      source: { name: "CNBC", url: "https://www.cnbc.com/2026/12/02/warren-wyden-nvidia-accounting-china-chip-smuggling.html" },
      moreSources: [], image: null,
      opinions: [
        { who: "Elizabeth Warren 与 Ron Wyden（美国参议员）", when: "2026-12-02 CNBC 获得信件", quote: "这一变更的时点让人质疑，其动机是否可能是为了向投资者隐瞒公司与 Megaspeed 关系的范围。", url: "https://www.cnbc.com/2026/12/02/warren-wyden-nvidia-accounting-china-chip-smuggling.html" }
      ],
      analysis: "编者判断：需要区分三个层次：会计口径变更、客户流向调查、具体违法认定。目前可确认的是国会审查升级，不能把议员疑问写成公司违规结论。",
      tags: ["AI × 金融", "出口管制", "公司治理"]
    },

    /* ============ 02 半导体 ============ */
    {
      id: "s1", sector: "semi", rank: 1, org: "IBM Research",
      title: "High NA EUV 在奥尔巴尼完成首次曝光",
      fact: "IBM 宣布，NY Creates Albany NanoTech 的 ASML High NA EUV 系统已完成首次光束和首次晶圆曝光，数值孔径由 0.33 提升至 0.55。团队仍需持续校准并验证分辨率、保真度和套刻精度；更大的光学系统也带来更小视场、更浅焦深和更多随机效应。",
      why: "这是 High NA 从设备安装走向晶圆级实验的重要节点，但首次曝光不等于量产良率或客户工艺认证。",
      reported: "2026-12-02 21:00", reportedISO: "2026-12-02T21:00+08:00",
      event: "IBM 发布时间：UTC 2026-12-02 13:00。",
      source: { name: "IBM Research", url: "https://research.ibm.com/blog/first-light-brings-high-na-euv-research-to-albany" },
      moreSources: [], image: null,
      opinions: [
        { who: "Luciana Meli（IBM Research）", when: "2026-12-02 IBM 公告", quote: "整个系统首次在本地完整经历光束穿过不同模块，证明等离子光源、光学系统、掩模台与晶圆台正在协同工作。", url: "https://research.ibm.com/blog/first-light-brings-high-na-euv-research-to-albany" }
      ],
      analysis: "编者判断：真正的里程碑是后续稳定曝光、缺陷控制和工艺窗口。High NA 的经济性最终取决于是否减少多重图形化步骤，而不是单次分辨率数字。",
      tags: ["EUV", "先进制程", "IBM"]
    },
    {
      id: "s2", sector: "semi", rank: 2, org: "ETNews",
      title: "台积电将在 IEDM 公开 A14 细节",
      fact: "据 ETNews 报道，台积电将在 IEDM 2026 首次公开 A14 CMOS NanoFlex Pro 细节：SRAM 单元面积低于 0.017 平方微米，相比 N2 速度提升 10%–15%、功耗降低 25%–30%、密度约提高 20%，量产目标为 2028 年。这是会议预告，尚不是已完成发布或独立良率验证。",
      why: "A14 的能效与密度目标将决定下一轮先进制程竞争，但需要客户设计导入和实际良率配合。",
      reported: "2026-12-02 08:17:50", reportedISO: "2026-12-02T08:17:50+08:00",
      event: "ETNews 发布时间：日本时间 2026-12-02 09:17:50；披露场合为 IEDM 2026。",
      source: { name: "ETNews", url: "https://www.etnews.com/20261202000030" },
      moreSources: [], image: null,
      opinions: [],
      analysis: "编者判断：应把会议披露、风险试产和量产分开跟踪。相比参数提升，更值得看的是设计规则成熟度、IP 生态和首批客户流片时间。",
      tags: ["台积电", "A14", "先进制程"]
    },
    {
      id: "s3", sector: "semi", rank: 3, org: "Manufacturing Dive",
      title: "英伟达扩大美国制造与人才合作",
      fact: "据 Manufacturing Dive 与 Nvidia 官方公告，双方将与社区学院、大学和工会合作，培训覆盖供电、冷却、机架安装与布线的人才，并在六所高校开展试点。Nvidia 提出在美国生产至多 5,000 亿美元先进计算基础设施的计划；富士康休斯顿工厂预计 2027 年初制造 DSX POD。相关投资、岗位和未来收益属于前瞻性目标，并非已经完成。",
      why: "AI 基础设施瓶颈正从芯片延伸到电力、机房和熟练工人，本地化培训会影响交付速度与供应链韧性。",
      reported: "2026-12-02 00:11", reportedISO: "2026-12-02T00:11+08:00",
      event: "Manufacturing Dive 发布时间：美东 2026-12-01 11:11；Nvidia 官方仅披露 12 月 1 日。",
      source: { name: "Manufacturing Dive", url: "https://www.manufacturingdive.com/news/nvidia-data-center-course-work-training-supply-chain-jobs/875965/" },
      moreSources: [
        { name: "NVIDIA 官方公告", url: "https://nvidianews.nvidia.com/news/nvidia-and-partners-expand-us-manufacturing-create-jobs-and-invest-in-american-workers" }
      ],
      image: null,
      opinions: [
        { who: "Nick Parker（NVIDIA 全球制造与供应链高级副总裁）", when: "2026-12-01 官方公告", quote: "从为新工厂供电的电工，到组装首套系统的技术员，美国工人正在推动新的工业革命。", url: "https://nvidianews.nvidia.com/news/nvidia-and-partners-expand-us-manufacturing-create-jobs-and-invest-in-american-workers" }
      ],
      analysis: "编者判断：培训计划比单纯宣布建厂更接近真实瓶颈，但“最高 5,000 亿美元”是规模上限而非确定资本开支。应跟踪实际招生、毕业、用工和设备交付。",
      tags: ["本地化制造", "AI 基础设施", "人才"]
    },
    {
      id: "s4", sector: "semi", rank: 4, org: "CBS News",
      title: "鲁比奥称英伟达将配合芯片流向调查",
      fact: "据 CBS News 报道，美国国务卿鲁比奥表示，Nvidia 向前一天到访的美国官员表示将全面配合任何调查，核心问题是芯片是否以伤害美国国家利益的方式被转移。联邦当局正调查涉及 Megaspeed 与 Super Micro Computer 的两起潜在出口管制违法案件；黄仁勋当日在国会山闭门作证。",
      why: "企业承诺配合调查有助于降低对抗，但出口管制执法仍可能改变客户结构、合同条款和供应链审查流程。",
      reported: "2026-12-02 04:11", reportedISO: "2026-12-02T04:11+08:00",
      event: "CBS News 发布时间：美东 2026-12-01 15:11。",
      source: { name: "CBS News", url: "https://www.cbsnews.com/news/marco-rubio-jensen-huang-nvidia-ceo/" },
      moreSources: [], image: null,
      opinions: [
        { who: "Marco Rubio（美国国务卿）", when: "2026-12-01 CBS News 报道", quote: "芯片是否以伤害美国国家利益的方式被转移，我有信心我们会得到答案。", url: "https://www.cbsnews.com/news/marco-rubio-jensen-huang-nvidia-ceo/" }
      ],
      analysis: "编者判断：配合调查不等于违规事实成立，也不等于风险解除。接下来要看执法机关是否形成正式指控、企业是否调整客户准入与流向追踪。",
      tags: ["出口管制", "AI × 金融", "供应链合规"]
    },

    /* ============ 03 世界金融市场 ============ */
    {
      id: "f1", sector: "fin", rank: 1, org: "Reuters",
      title: "美股收盘分化，英伟达拖累纳指",
      fact: "美股 12 月 2 日收盘涨跌分化：标普 500 收 7,401.26 点，跌 0.04%；道指涨 0.63%，收 51,257.32 点；纳斯达克综合指数跌 0.45%，收 24,689.01 点。英伟达跌约 3%，市场等待黄仁勋出席参议院银行委员会听证；医疗保健板块走强。",
      why: "收益率上行提升防御资产相对吸引力，AI 板块同时面对监管关注和估值压力，资金分化而非全面撤离股市。",
      reported: "2026-12-03 05:24:05", reportedISO: "2026-12-03T05:24:05+08:00",
      event: "美股 2026-12-02 收盘；路透转载页时间为日本 12 月 3 日 06:24:05。",
      source: { name: "Reuters（dmenuニュース授权转载）", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203022" },
      moreSources: [
        { name: "Reuters：道指、纳指收盘数据", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203022?page=2" },
        { name: "Reuters：标普 500 等指数收盘表", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203022?page=3" }
      ],
      image: null,
      opinions: [
        { who: "Jed Elrabluck（Argent Capital 投资组合经理）", when: "2026-12-02 路透报道", quote: "投资者基本上选择不追究黄仁勋，但议员和监管机构并非如此；市场难以定价议员及监管机构对英伟达及其 CEO 的愤怒程度。", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203022" }
      ],
      analysis: "编者判断：当前更像利率约束下的风格轮动，而非全面 risk-off。后续重点观察听证会是否形成新的监管约束，以及就业数据会否改变加息路径。",
      tags: ["美股", "纳斯达克", "英伟达", "板块轮动"]
    },
    {
      id: "f2", sector: "fin", rank: 2, org: "Reuters",
      title: "美债收益率与美元同步走强",
      fact: "纽约市场 12 月 2 日尾盘，10 年期美债实际收益率涨 2.2 个基点至 5.076%，2 年期涨 3.5 个基点至 4.868%，30 年期涨 1.1 个基点至 5.425%。美元指数收涨 0.12% 至 104.85；美国财政部当日 CMT 数据显示，2 年期升至 4.86%，10 年期升至 5.07%。",
      why: "经济指标仍有韧性、油价上涨及市场维持美联储加息预期，共同支撑实际收益率和美元；弱于预期的 ADP 数据只短暂压低收益率。",
      reported: "2026-12-03 05:53:46", reportedISO: "2026-12-03T05:53:46+08:00",
      event: "纽约市场 2026-12-02 收盘及尾盘；路透转载页时间为日本 12 月 3 日 06:53:46。",
      source: { name: "Reuters（dmenuニュース授权转载）", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203025" },
      moreSources: [
        { name: "Reuters：美债收益率数据", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203025?page=2" },
        { name: "美国财政部：2026 年每日国债收益率官方 CSV", url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rate-archives/par-yield-curve-rates-2026.csv" }
      ],
      image: null,
      opinions: [
        { who: "David Renta（Convera 高级董事总经理兼全球套保主管）", when: "2026-12-02 路透报道", quote: "市场几乎计入未来数次会议合计加息 0.75 个百分点，关注点已转向加息实施速度。", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203025" }
      ],
      analysis: "编者判断：美元与美债收益率同步走强，说明当前主线仍是美国利率预期和相对增长差，而非单纯避险。若后续就业明显转弱，这一组合才有逆转基础。",
      tags: ["美债", "美元指数", "美联储", "实际收益率"]
    },
    {
      id: "f3", sector: "fin", rank: 3, org: "Reuters",
      title: "美元兑日元创四个月新高",
      fact: "美元兑日元 12 月 2 日纽约尾盘涨 0.01% 至 160.83，盘中升至 161.47，创 7 月以来新高。日本财务相片山皋月表示，必要时采取坚决措施的态度不变；此前路透报道指出，若汇率接近 7 月高点 163.99，市场对实际干预的预期可能上升。",
      why: "美联储加息预期支撑美元，日元此前买盘平仓放大贬值压力；日本官方口头警告与实际干预风险同步升温。",
      reported: "2026-12-03 05:53:46", reportedISO: "2026-12-03T05:53:46+08:00",
      event: "纽约外汇市场 2026-12-02 收盘；路透转载页时间为日本 12 月 3 日 06:53:46。",
      source: { name: "Reuters（dmenuニュース授权转载）", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203025" },
      moreSources: [
        { name: "Reuters：日元干预风险分析", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202101" },
        { name: "Reuters：美元与 AI 行情的关联", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202100" }
      ],
      image: null,
      opinions: [
        { who: "Ko Moroga（青空银行首席市场策略师）", when: "2026-12-01 路透报道", quote: "此前积累的日元买盘出现平仓，并伴随部分走势逆转。", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202101" }
      ],
      analysis: "编者判断：口头警告不等于必然干预，汇率仍受美日政策预期主导。接近前高时波动可能放大，应把官方行动、日本央行措辞和美元走势作为联动观察项。",
      tags: ["日元", "外汇干预", "日本央行", "美元"]
    },
    {
      id: "f4", sector: "fin", rank: 4, org: "Reuters",
      title: "霍尔木兹袭击担忧推高油价",
      fact: "受伊朗重启对通过霍尔木兹海峡船舶的攻击影响，12 月 2 日纽约市场布伦特原油结算价报每桶 95.33 美元，涨 0.6%；WTI 报 86.99 美元，涨 0.7%。两种基准前一交易日均上涨超过 4 美元。",
      why: "霍尔木兹海峡是全球重要能源运输通道，航运袭击重新点燃供应中断担忧，并强化油价向通胀和利率传导的风险。",
      reported: "2026-12-03 05:08:51", reportedISO: "2026-12-03T05:08:51+08:00",
      event: "2026-12-02 纽约原油期货结算；路透转载页时间为日本 12 月 3 日 06:08:51。",
      source: { name: "Reuters（dmenuニュース授权转载）", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203021" },
      moreSources: [
        { name: "Reuters：纽约市场原油结算数据", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203025?page=4" }
      ],
      image: null,
      opinions: [
        { who: "Rania Gule（XS.com 高级分析师）", when: "2026-12-02 路透报道", quote: "中东局势快速变化，重新引发能源安全担忧，尤其是霍尔木兹海峡紧张升级。", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203021" }
      ],
      analysis: "编者判断：当前油价包含明显的地缘风险溢价，但袭击是否造成持续、可量化的供应损失仍待验证。若航运和出口实际受扰，溢价可能延长；若紧张降温，回吐风险同样存在。",
      tags: ["原油", "布伦特", "WTI", "霍尔木兹海峡", "地缘风险"]
    },
    {
      id: "f5", sector: "fin", rank: 5, org: "Reuters",
      title: "弱于预期的 ADP 数据推动黄金反弹",
      fact: "美国 12 月 2 日现货金在美东 14:09（北京时间 12 月 3 日 03:09）涨 1.5% 至每盎司 3,659.41 美元；2 月期金结算价涨 1.43%，报 3,679.50 美元。美国 11 月 ADP 私人就业增加 7.6 万人，低于路透调查预期的 8 万人。",
      why: "弱于预期的私人就业数据使投资者质疑美联储能否按此前讨论幅度持续加息，压低实际利率预期，并带动贵金属空头回补。",
      reported: "2026-12-03 05:53:46", reportedISO: "2026-12-03T05:53:46+08:00",
      event: "2026-12-02 现货金快照及纽约期货结算；路透转载页时间为日本 12 月 3 日 06:53:46。",
      source: { name: "Reuters（dmenuニュース授权转载）", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261203025?page=4" },
      moreSources: [
        { name: "CNBC：黄金、ADP 数据及市场观点", url: "https://www.cnbc.com/2026/12/02/gold-dollar-us-jobs-federal-reserve.html" }
      ],
      image: null,
      opinions: [
        { who: "Bob Haberkorn（StoneX 高级市场策略师）", when: "2026-12-02 CNBC 报道", quote: "就业数据低于预期，让人们再次质疑美联储能否按讨论幅度加息，以及是否愿意牺牲劳动力市场。", url: "https://www.cnbc.com/2026/12/02/gold-dollar-us-jobs-federal-reserve.html" },
        { who: "Chris Gaffney（EverBank World Markets 总裁）", when: "2026-12-02 CNBC 报道", quote: "工业贵金属也受益于弱于预期的就业报告；白银、铂金和钯金对全球增长及利率预期更敏感，空头回补也在推动短期反弹。", url: "https://www.cnbc.com/2026/12/02/gold-dollar-us-jobs-federal-reserve.html" }
      ],
      analysis: "编者判断：黄金这次反弹主要由利率预期变化和空头回补驱动，尚不能等同于趋势反转。非农数据若强于预期，反弹基础可能受挫；若就业进一步降温，黄金与实际收益率的负相关性才会更明显。",
      tags: ["黄金", "ADP", "实际利率", "贵金属", "空头回补"]
    },
    {
      id: "f6", sector: "fin", rank: 6, org: "Reuters",
      title: "亚洲股市分化，中国科技股走强",
      fact: "12 月 2 日亚洲主要市场收盘分化：上证综指收 3,667.76 点，涨 0.40%；香港恒生指数跌 0.6%，恒生科技指数跌 1.3%；韩国 KOSPI 涨超过 1%，创三周高位；澳大利亚 S&P/ASX 200 收 9,066.10 点，涨 0.8%，连续五个交易日上涨。",
      why: "中国半导体及国产算力预期支撑本地科技股，香港整体承压；韩国受芯片股带动，澳大利亚受能源和金融股推动，区域行情并非同一风险偏好驱动。",
      reported: "2026-12-02 15:12:47", reportedISO: "2026-12-02T15:12:47+08:00",
      event: "2026-12-02 亚洲主要市场收盘；路透转载页时间为日本 12 月 2 日 16:12:47。",
      source: { name: "Reuters（dmenuニュース授权转载）", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202097" },
      moreSources: [
        { name: "Reuters：香港、韩国及中国政策背景", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202097?page=2" },
        { name: "Reuters：韩国、澳大利亚收盘及观点", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202097?page=3" },
        { name: "Reuters：上证综指精确收盘数据", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202097?page=4" }
      ],
      image: null,
      opinions: [
        { who: "Larry Hu（麦格理中国首席经济学家）", when: "2026-12-02 路透报道", quote: "虽未看到广泛经济刺激的迹象，但中国股市的政策环境正在改善；国家队由净卖出转为净买入，财政支出由减速转向加速。", url: "https://topics.smt.docomo.ne.jp/article/reuters/business/reuters-20261202097?page=2" }
      ],
      analysis: "编者判断：亚洲市场应拆成中国科技国产化、韩国芯片周期和澳大利亚资源金融三条线观察，不能用单一“风险偏好回升”概括。政策支持能否转化为盈利改善，是后续分化的关键。",
      tags: ["亚洲股市", "中国", "香港", "韩国", "澳大利亚", "半导体"]
    },

    /* ============ 04 超快光学 ============ */
    {
      id: "o1", sector: "opt", rank: 1, org: "中国科学院物理研究所",
      title: "国内产生 48 as 软 X 射线孤立脉冲",
      fact: "中科院物理所团队依托综合极端条件实验装置 SECUF，用中心波长 2.15 μm、约 30 fs、1 kHz 的中红外飞秒激光驱动氖气，得到中心光子约 150 eV、脉宽 48 as 的软 X 射线孤立阿秒脉冲。团队采用偏振选通减少啁啾，并以弱扰动光结合 PANDA 算法完成全光表征；论文发表于 Ultrafast Science。",
      why: "更短的软 X 射线脉冲可直接探测元素选择性内层电子动力学，全光测量也减少了对探测靶和光电子转换的依赖。",
      reported: "2026-12-02（发布日，日期级）", reportedISO: "2026-12-02",
      event: "中国科学院物理研究所科研动态发布日期：2026 年 12 月 2 日；具体钟点未披露。",
      source: { name: "中国科学院物理研究所", url: "https://iop.cas.cn/xwzx/kydt/202612/t20261202_8319236.html" },
      moreSources: [
        { name: "论文 DOI：Ultrafast Science 6, 0207 (2026)", url: "https://doi.org/10.34133/ultrafastscience.0207" }
      ],
      image: null,
      opinions: [],
      analysis: "编者判断：48 as 是实验成果，30.5 as 只是光谱支持的傅里叶变换极限，两者不能混写。下一步应看脉冲能量、重复频率、长期CEP稳定性和真实材料实验采用。",
      tags: ["阿秒", "软 X 射线", "高次谐波"]
    },
    {
      id: "o2", sector: "opt", rank: 2, org: "Optics & Photonics News",
      title: "芯片飞秒激光实现纳焦耳脉冲",
      fact: "据 Optics & Photonics News 介绍，EPFL 等团队在掺铒氮化硅波导中实现光子集成 Mamyshev 振荡器：1480 nm 泵浦下产生 1.05 nJ、175.5 MHz 脉冲列，可压缩至 147 fs。色散补偿后峰值功率达千瓦级，无需额外放大即可产生 1.5 个倍频程超连续谱，并直接驱动带宽 5 THz、动态范围 90 dB 的太赫兹时域光谱系统。",
      why: "高脉冲能量与直接驱动太赫兹的能力，使芯片飞秒光源从原理验证向实用仪器替代迈进，但封装、泵浦和长期漂移仍待验证。",
      reported: "2026-12-02 00:08:19", reportedISO: "2026-12-02T00:08:19+08:00",
      event: "OPN 结构化数据时间：美东 2026-12-01 11:08:19。",
      source: { name: "Optics & Photonics News", url: "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/a_nanojoule_femtosecond_laser_on_a_photonic_chip/" },
      moreSources: [], image: null,
      opinions: [],
      analysis: "编者判断：核心价值是把增益、非线性和滤波放到同一晶圆平台。能否成为通用仪器还取决于封装耦合损耗、噪声、温控和量产良率，而不是单次脉宽。",
      tags: ["集成光子学", "飞秒激光", "太赫兹"]
    },
    {
      id: "o3", sector: "opt", rank: 3, org: "SLAC National Accelerator Laboratory",
      title: "硬 X 射线阿秒脉冲首次直接测时",
      fact: "SLAC 团队在 LCLS 用掠入射镜把硬 X 射线脉冲分成两份，通过成对旋转反射镜实现阿秒精度延迟，再以锆样品中的非顺序双光子吸收测量强度自相关，得到平均脉宽 170 as。该装置还首次在时域表征脉冲相干时间，并可用于 X 射线 pump–probe 光谱与衍射。",
      why: "过去可以使用阿秒硬 X 射线，却缺少精确“秒表”；直接测时让脉冲优化和电子动力学实验有了可校准基准。",
      reported: "2026-11-30 16:00", reportedISO: "2026-11-30T16:00+08:00",
      event: "SLAC 官方发布日期：2026 年 11 月 30 日；论文 11 月 4 日发表于 Nature。",
      source: { name: "SLAC", url: "https://www6.slac.stanford.edu/news/2026-11-30-slac-team-reports-first-direct-measurement-shortest-ever-high-energy-x-ray-pulses" },
      moreSources: [
        { name: "Nature 论文摘要", url: "https://www.nature.com/articles/s41586-026-11245-5" }
      ],
      image: null,
      opinions: [
        { who: "Diling Zhu（SLAC 高级科学家）", when: "2026-11-30 SLAC 公告", quote: "以前拥有这些硬 X 射线阿秒脉冲，就像有一把锋利的手术刀，却不知道它究竟有多锋利。现在我们知道了，而且一旦能测量，就能让它更锋利。", url: "https://www6.slac.stanford.edu/news/2026-11-30-slac-team-reports-first-direct-measurement-shortest-ever-high-energy-x-ray-pulses" }
      ],
      analysis: "编者判断：170 as 是本次测量的平均脉宽，不是所有硬 X 射线装置的通用值。更广泛的意义是提供可复用的计量工具，推动 XFEL 从“能产生”走向“可精确控制”。",
      tags: ["阿秒", "硬 X 射线", "脉冲计量", "XFEL"]
    },
    {
      id: "o4", sector: "opt", rank: 4, org: "University of Central Florida",
      title: "双激光场实现石墨烯电子全光控制",
      fact: "据中佛罗里达大学报道，Christian Heide 与国际团队用圆偏振超快脉冲临时改变石墨烯电子能带，形成 Floquet 拓扑态，再用第二个激光场驱动电子流。通过调节两束光的偏振和相对相位，可控制光电流方向与大小，并观察飞秒至阿秒时间尺度的电子动力学。相关研究发表于 Nature Physics。",
      why: "实验把“光诱导量子态”推进到“在该状态内控制电子”，为光波电子学和拓扑量子器件提供新的控制思路。",
      reported: "2026-12-02 22:00:24", reportedISO: "2026-12-02T22:00:24+08:00",
      event: "UCF 发布时间：UTC 2026-12-02 14:00:24。",
      source: { name: "UCF Today", url: "https://www.ucf.edu/news/quantum-control-ucf-researcher-helps-advance-light-based-approach-to-ultrafast-electronics/" },
      moreSources: [], image: null,
      opinions: [
        { who: "Christian Heide（UCF 物理助理教授）", when: "2026-12-02 UCF 报道", quote: "关键进展是我们不仅创造光诱导拓扑态，还完全用光控制其中的电子运动；电流方向和大小对两束光的相对相位极其敏感。", url: "https://www.ucf.edu/news/quantum-control-ucf-researcher-helps-advance-light-based-approach-to-ultrafast-electronics/" }
      ],
      analysis: "编者判断：这是基础物理控制能力，不是已经做出实用光波芯片。耗散、材料特异性和器件集成仍是长期挑战，观察点应是可重复电流响应和实际器件结构。",
      tags: ["Floquet", "石墨烯", "光波电子学"]
    }
  ],

  trends: [
    {
      title: "AI 基础设施向轨道与企业流程双向扩张",
      basis: "Nvidia 与 SpaceX 公布轨道计算参考架构，OpenAI 将代理接入 Salesforce 的销售、营销和收入工作流，实时语音模型则进一步降低交互等待。",
      counter: "轨道项目可能受发射、散热和监管约束而延后；企业代理也可能因权限、错误率和审计要求停留在有限场景。",
      watch: "关注轨道系统是否进入在轨验证、企业代理的付费采用与人工复核比例，以及实时语音在复杂工具调用中的稳定性。",
      refs: ["ai1", "ai2", "ai3"]
    },
    {
      title: "先进制程进入量产准备与合规审查并行期",
      basis: "High NA EUV 完成首次晶圆曝光，台积电预告 A14 细节；与此同时，Nvidia 的芯片流向和会计披露受到美国国会质询。",
      counter: "设备曝光和会议参数不等于量产良率；国会质疑也不等于违规认定，两者都可能停留在流程层面。",
      watch: "关注 High NA 的稳定曝光与缺陷数据、A14 客户流片、美国出口管制执法进展和企业客户流向披露。",
      refs: ["s1", "s2", "s4", "ai4"]
    },
    {
      title: "美国高利率与强美元的约束仍在",
      basis: "10 年期美债实际收益率升至 5.076%，美元指数收于 104.85，市场持续计入美联储加息；美股内部转向防御。",
      counter: "若非农、就业和消费数据明显转弱，加息预期可能回落，美元与收益率同步走强的局面也会松动。",
      watch: "关注 CME FedWatch 概率、10 年期实际收益率、美元指数及 2 年期与 10 年期利差。",
      refs: ["f1", "f2", "f5"]
    },
    {
      title: "能源地缘风险向通胀和利率传导",
      basis: "霍尔木兹海峡航运袭击推升布伦特和 WTI 结算价，油价上涨同时支撑美元并挑战降息叙事；日元也进入干预敏感区。",
      counter: "若袭击未影响实际出口和运输、地区紧张降温，风险溢价可能快速回吐；口头警告也不必然触发日本干预。",
      watch: "关注霍尔木兹通行、伊朗能源设施安全、布伦特与 WTI 价差、美国通胀预期及日本央行措辞。",
      refs: ["f2", "f3", "f4"]
    },
    {
      title: "超快光学从单项纪录转向计量与系统可用性",
      basis: "48 as 软 X 射线脉冲、170 as 硬 X 射线直接测量、芯片飞秒激光和石墨烯全光控制，分别补齐产生、诊断、集成与操控环节。",
      counter: "实验室纪录可能依赖特定条件和较低重复频率，距离稳定仪器、量产器件或实际材料实验仍有差距。",
      watch: "关注长期 CEP 稳定性、脉冲能量与重复频率、封装耦合损耗、跨实验室复现和真实 pump–probe 实验采用。",
      refs: ["o1", "o2", "o3", "o4"]
    }
  ],

  disclaimer: "本页“分析”栏为编者综合判断，不构成投资建议；市场有风险，决策需独立核实。"
};
