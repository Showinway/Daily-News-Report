window.BRIEFING = {
  date: "2026-12-04",
  dateLabel: "2026.12.04",
  cutoff: "08:53",
  tzLabel: "北京时间（UTC+8）",
  dates: ["2026-12-04", "2026-12-03", "2026-12-02", "2026-12-01"],

  sectors: [
    { id: "ai", num: "01", en: "AI DEVELOPMENT", name: "AI 发展", core: "模型能力的进展开始影响密码迁移的优先级，开放网页代理也提供了可复测的基线。" },
    { id: "semi", num: "02", en: "SEMICONDUCTORS", name: "半导体", core: "先进芯片出口审查进一步落到分销记录、终端客户与实际用途。" },
    { id: "fin", num: "03", en: "GLOBAL MARKETS", name: "世界金融市场", core: "美股三大指数涨跌互现，初请走低提供了裁员端信号，招聘端仍待今晚的就业报告验证。" },
    { id: "opt", num: "04", en: "ULTRAFAST OPTICS", name: "超快光学", core: "石英实验表明少周期驱动可将离散谐波推向宽带极紫外输出，后续价值取决于通量和稳定性。" }
  ],

  signals: [
    { title: "密码迁移优先级上升", text: "分析：八家公司联合支持加快迁移。实际进度可从关键系统是否能盘点密码依赖、以及关键供应商何时可切换判断。", refs: ["ai1"] },
    { title: "芯片审查转向渠道记录", text: "分析：参议院要求保存许可、客户和终端用途记录，后续若出现统一的核验要求，中间渠道可能首先承担额外成本。", refs: ["s1"] },
    { title: "用就业报告复核低裁员信号", text: "分析：初请与非农就业衡量不同环节。今晚优先对照就业增长、失业率与前值修订，避免由单周初请推断整体招聘。", refs: ["f1", "f2"] }
  ],

  news: [
    {
      id: "ai1", sector: "ai", rank: 1, lead: true, org: "TIME",
      title: "八家科技公司支持加快后量子密码迁移",
      fact: "OpenAI、Anthropic、Google 等八家公司联署支持加快采用 NIST 的后量子密码标准。美国国家网络总监办公室、NSA 与 CISA 的联合声明称，其当前评估未发现近期进展构成立即且广泛的威胁。",
      why: "密钥、证书与系统之间往往存在长期依赖，迁移需要协调供应商、基础设施和旧系统。",
      reported: "2026-12-04 02:15", reportedISO: "2026-12-04T02:15+08:00",
      event: "企业与政府声明页面均标注美国 12 月 2 日，未标钟点。",
      source: { name: "TIME 报道", url: "https://time.com/article/2026/12/03/encryption-ai-cybersecurity-concerns/" },
      moreSources: [
        { name: "八家公司联合声明（OpenAI）", url: "https://openai.com/index/joint-statement-post-quantum-cryptography/" },
        { name: "美国政府机构联合声明（NSA）", url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/" }
      ],
      image: null, opinions: [],
      analysis: "从密码依赖清单和长期敏感数据着手，能比宽泛的迁移承诺更早显示进展。观察正式迁移时限、兼容性测试和供应商支持范围。",
      tags: []
    },
    {
      id: "ai2", sector: "ai", rank: 2, org: "Ai2",
      title: "Ai2 开放 MolmoWeb 2 权重与训练数据",
      fact: "据 Ai2 公告，MolmoWeb 2 提供 4B、9B 和 27B 三个规模的视觉网页代理及训练数据。Ai2 在自报评测中给出 27B 模型在 Online-Mind2Web 上 75.3% 的任务成功率。",
      why: "公开权重和训练数据便于比较代理失败模式，也便于在相同网站与评测条件下复测。",
      reported: "2026-12-02（Ai2 公告标注发布日，未标时区和时刻）", reportedISO: "2026-12-02",
      event: null,
      source: { name: "Ai2 技术公告", url: "https://allenai.org/blog/molmoweb2" },
      moreSources: [{ name: "Ai2 27B 模型卡", url: "https://huggingface.co/allenai/molmoweb2_27B" }],
      image: null, opinions: [],
      analysis: "基准成绩可能随网站版本和评审模型变化。独立复测宜关注成功率、失败类型和重复运行的一致性。",
      tags: []
    },
    {
      id: "s1", sector: "semi", rank: 1, org: "美国参议院银行委员会",
      title: "参议院要求英伟达保全出口审查记录",
      fact: "黄仁勋出席美国参议院银行委员会的出口管制听证会。委员会主席同日发函要求英伟达立即保全与相关交易方有关的材料，范围包括出口许可、客户尽调和终端用途核查记录。",
      why: "审查覆盖多层分销渠道中的交付与使用环节，可能影响云合作伙伴和其他中间商的合规安排。",
      reported: "2026-12-03（美东 12 月 3 日，保全函落款日，日期级）", reportedISO: "2026-12-03",
      event: "听证会开始：2026-12-03 23:00 北京时间（美国东部标准时间 10:00）。",
      source: { name: "参议院银行委员会记录保全函", url: "https://www.scott.senate.gov/wp-content/uploads/12.3.2026-Document-Preservation-Letter-NVIDIA.pdf" },
      moreSources: [{ name: "参议院银行委员会听证会", url: "https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls?ftag=YHF4eb9d17" }],
      image: null,
      opinions: [{ who: "黄仁勋（英伟达首席执行官）", when: "2026-12-03（听证会书面证词日期）", quote: "无论最终政策如何，美国政府制定政策，英伟达的责任是全面遵守。", url: "https://www.banking.senate.gov/imo/media/doc/huang_testimony_12-3-26.pdf#page=1" }],
      analysis: "保全要求是后续核查的起点。观察委员会是否公开新证据，或监管部门是否将个案审查转为更明确的终端用途要求。",
      tags: ["AI × 半导体"]
    },
    {
      id: "f1", sector: "fin", rank: 1, org: "Axios",
      title: "美国周度初请降至 18.1 万",
      fact: "Axios 援引美国劳工部数据称，截至 11 月 28 日当周，首次申领失业金人数降至 18.1 万，为 1969 年 5 月以来最低。美国劳工统计局定于北京时间 12 月 4 日 21:30 发布 11 月就业报告。",
      why: "初请反映失业保险申领变化，非农就业、失业率及平均时薪提供不同维度的信号。",
      reported: "2026-12-04 01:15", reportedISO: "2026-12-04T01:15+08:00",
      event: "劳工部数据统计周截至 2026-11-28（美国统计周期）。",
      source: { name: "Axios 初请报道", url: "https://www.axios.com/2026/12/03/jobless-claims-unemployment-benefits-ism" },
      moreSources: [
        { name: "美联社交叉报道", url: "https://apnews.com/article/e4f86442b550736793527887f84f4cbb" },
        { name: "美国劳工统计局发布日历", url: "https://www.bls.gov/schedule/2026/12_sched_list.htm" }
      ],
      image: null, opinions: [],
      analysis: "假日附近的周度数据易受季节调整影响。将四周均值与非农就业前值修订合看，比只用单周低点更有信息量。",
      tags: []
    },
    {
      id: "f2", sector: "fin", rank: 2, org: "美联社",
      title: "美股收盘分化，比特币触及两年低位",
      fact: "美联社报道，美国 12 月 3 日交易日标普 500 涨 0.1%、纳指涨 0.3%、道指跌 0.2%。比特币回落至约两年前的水平，英伟达股价在国会听证背景下盘中反复。",
      why: "股指分化和加密资产走弱提示各市场对同一组风险消息的反应程度不同。",
      reported: "2026-12-03（美联社以美国当地交易日标注，发布时间未列钟点）", reportedISO: "2026-12-03",
      event: "美国 12 月 3 日常规交易结束对应北京时间 12 月 4 日 05:00。",
      source: { name: "美联社指数收盘数据", url: "https://apnews.com/article/wall-street-stocks-dow-nasdaq-0db2db40f8cd6c091c4a099bd5dea407" },
      moreSources: [{ name: "美联社市场综述", url: "https://apnews.com/article/17c2269d42045d58402e51f85057f3de" }],
      image: null, opinions: [],
      analysis: "单日走势无法量化不同事件的作用。观察就业报告后短端利率、股市涨跌家数与比特币是否同步。",
      tags: []
    },
    {
      id: "o1", sector: "opt", rank: 1, org: "Optics Letters",
      title: "少周期脉冲驱动石英产生宽带极紫外",
      fact: "据 Optics Letters 预发表摘要，研究团队用熔融石英薄片把 50 fs 脉冲压缩至 6.5 fs，再驱动晶体石英获得中心约 15 eV、带宽约 8 eV 的极紫外连续谱。原始 50 fs 驱动在对照中产生离散谐波。",
      why: "同一材料上的对照将连续谱形成与驱动脉宽联系起来，为紧凑的固态极紫外源提供实验依据。",
      reported: "2026-12-02（Optica 预发表页标注发布日，未标时区和时刻）", reportedISO: "2026-12-02",
      event: null,
      source: { name: "Optics Letters 预发表题录与摘要", url: "https://opg.optica.org/ol/upcoming.cfm/upcoming_pdf.cfm?id=618660" },
      moreSources: [], image: null, opinions: [],
      analysis: "摘要验证的是生成宽带光谱。进一步判断它能否服务泵浦探测实验，要看可用光子通量、稳定性及极紫外脉冲时域表征。",
      tags: []
    }
  ],

  trends: [
    { title: "后量子密码从标准走向关键系统", basis: "八家企业支持加快迁移，政府机构公开了当前风险评估。", counter: "旧设备与供应商支持不足可能使部署先集中在少数关键系统。", watch: "观察正式迁移时限、互操作测试和证书服务升级。", refs: ["ai1"] },
    { title: "先进芯片渠道合规审查", basis: "参议院记录保全范围涉及许可、客户和终端用途。", counter: "若后续审查局限于个别渠道，行业通行规则的变化可能有限。", watch: "跟踪新证据、书面回应和终端核验条款。", refs: ["s1"] },
    { title: "就业数据考验市场定价", basis: "单周初请低位与美股指数分化同时出现。", counter: "若就业增长或薪资明显降温，低初请未必对应更强的总体劳动力需求。", watch: "观察非农、失业率、平均时薪与短端利率的联动。", refs: ["f1", "f2"] },
    { title: "固态极紫外光源的实验适用性", basis: "少周期驱动的石英高次谐波展示了宽带连续谱。", counter: "若通量或稳定性不足，宽谱结果的应用范围可能局限在概念验证。", watch: "关注独立复现、输出通量和时域测量。", refs: ["o1"] }
  ],

  disclaimer: "分析为编者判断，仅供信息参考，不构成投资建议。"
};
