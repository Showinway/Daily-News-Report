/* 每日情报简报数据 · 2026-12-02
 * fact/why/analysis 为编者整理；analysis 一律标为编者判断。
 * opinions 仅收录可追溯原始出处的具名观点；image 一律 null。
 */
window.BRIEFING = {
  date: "2026-12-02",
  dateLabel: "2026.12.02",
  cutoff: "08:05",
  tzLabel: "北京时间（UTC+8）",
  dates: ["2026-12-02", "2026-12-01"],

  sectors: [
    { id: "ai", num: "01", en: "AI DEVELOPMENT", name: "AI 发展", core: "竞争焦点从模型榜单转向分发与科研工作流：OpenAI 更贴近 AWS，Google 把开放模型送进细胞实验室，Nvidia 则用系统级合作绑定推理需求。" },
    { id: "semi", num: "02", en: "SEMICONDUCTORS", name: "半导体", core: "芯片出口治理从销售许可延伸到部署位置与远程访问，同时异构推理和智能体服务器成为算力供给的新接口。" },
    { id: "fin", num: "03", en: "GLOBAL MARKETS", name: "世界金融市场", core: "风险偏好回升撞上强经济数据与油价冲击：美股反弹，但收益率、美元和日元干预预期同时收紧。" },
    { id: "opt", num: "04", en: "ULTRAFAST OPTICS", name: "超快光学", core: "超快光子学的共同方向是降低系统边界成本：片上高能量飞秒光源、万齿光梳整形与少环腔增强双梳，都在压缩稳定性和集成复杂度。" }
  ],

  signals: [
    { title: "AI 分发权正在重新分配", text: "OpenAI 的安全模型改为与 AWS 同日发布，说明云渠道不再只是转售入口，而是产品交付与客户服务的组成部分。", refs: ["ai1"] },
    { title: "芯片合规成为全球云服务成本", text: "Nvidia 将境外新兴云服务的 GPU 身份与位置核验纳入强制要求，出口管制由此进入客户运维与审计流程。", refs: ["s2"] },
    { title: "超快仪器开始比“系统可用性”", text: "本期三条集成化工作分别展示直接驱动太赫兹、万齿宽带整形和半小时无失锁；下一步应看长期漂移、良率与复现，而非单项纪录。", refs: ["o1", "o2", "o3"] }
  ],

  news: [
    /* ============ 01 AI 发展 ============ */
    {
      id: "ai1", sector: "ai", rank: 1, lead: true, org: "朝鲜日报",
      title: "OpenAI 安全模型将与 AWS 同日上线",
      fact: "OpenAI CEO Sam Altman 在 re:Invent 2026 宣布，未来安全模型将在 OpenAI 与 AWS Bedrock 同日发布；GPT-6 Cyber 当日上架 Bedrock，GPT-6.2 Cyber 计划随后同步推出。双方还将提供最高 2,500 万美元 AWS 额度，并首次组成联合工程师团队服务客户。",
      why: "模型厂商与云平台的分发、服务和人才绑定加深，会改变企业采购时的议价点与迁移成本。",
      reported: "2026-12-02 04:54", reportedISO: "2026-12-02T04:54+08:00",
      event: "美西时间 12 月 1 日，拉斯维加斯 re:Invent 2026 主题演讲。",
      source: { name: "朝鲜日报", url: "https://www.chosun.com/english/industry-en/2026/12/02/IVRDDUGO2JHWFLYIBPRPDDTJMA/" },
      moreSources: [], image: null,
      opinions: [
        { who: "Sam Altman（OpenAI CEO）", when: "美西 12-01 主题演讲", quote: "我们的目标是，今后所有安全模型都在 OpenAI 和 AWS Bedrock 上同步发布。", url: "https://www.chosun.com/english/industry-en/2026/12/02/IVRDDUGO2JHWFLYIBPRPDDTJMA/" }
      ],
      analysis: "编者判断：这是分发控制权的转移，不只是多一个渠道。联合驻场与安全服务捆绑后，AWS 对客户工作流的可见度提高；但 OpenAI 也要防止对单一云伙伴的依赖重新变成排他关系。",
      tags: ["AI × 金融"]
    },
    {
      id: "ai2", sector: "ai", rank: 2, org: "华尔街见闻",
      title: "Nvidia 与 Cerebras 拆分推理两阶段",
      fact: "Nvidia 与 Cerebras 宣布多年战略合作：GB300 NVL72 处理提示词预填充，Cerebras CS-3 生成词元，Nvidia Dynamo 负责协调；联合方案预计年内通过 Cerebras Cloud 提供，客户数据中心部署已启动，2027 年路线图扩展至 Vera Rubin NVL72 与 CS-4/CS-5。",
      why: "推理硬件从单一 GPU 走向按任务阶段分工，可能重塑机架配置、软件调度和单位算力的商业定价。",
      reported: "2026-12-02 06:38", reportedISO: "2026-12-02T06:38+08:00",
      event: "美东时间 12 月 1 日，华盛顿 GTC 大会宣布。",
      source: { name: "华尔街见闻", url: "https://wallstreetcn.com/articles/3787132" },
      moreSources: [
        { name: "智通财经", url: "https://www.zhitongcaijing.com/content/detail/1531980.html" },
        { name: "IT之家", url: "https://news.qq.com/rain/a/20261201A0DK5C00" }
      ], image: null,
      opinions: [
        { who: "Gil Luria（DA Davidson 分析师）", when: "12-01 合作报道", quote: "严格说双方在部分推理应用上存在竞争，但合作让 Nvidia 能提供更多配置选择，把自己的 GPU 与 Cerebras 芯片组合使用。", url: "https://wallstreetcn.com/articles/3787132" }
      ],
      analysis: "编者判断：这是“竞争性互补”而非简单和解。Nvidia 用合作扩大系统选项，Cerebras 获得主流软件入口；在独立吞吐、延迟和能耗数据出现前，性能提升仍主要是厂商主张。",
      tags: ["AI × 半导体"]
    },
    {
      id: "ai3", sector: "ai", rank: 3, org: "财联社（经新浪转载）",
      title: "Google 开放 CellGemma 预测细胞药物反应",
      fact: "据财联社报道，Google 推出基于 Gemma 4 的开放模型 CellGemma，可预测人体细胞对药物的反应，帮助科学家在进入湿实验前虚拟筛选数千种候选治疗方案。报道未提供独立验证结果。",
      why: "开放权重让学术实验室能在自有数据上微调，降低专有实验数据必须上传 hosted API 的门槛。",
      reported: "2026-12-02 01:17", reportedISO: "2026-12-02T01:17+08:00",
      event: "财联社于 12 月 2 日凌晨发布快讯，具体发布钟点未注明。",
      source: { name: "财联社（经新浪转载）", url: "https://cj.sina.com.cn/articles/view/2868676035/aafc85c302002092b" },
      moreSources: [], image: null, opinions: [],
      analysis: "编者判断：模型的价值不在替代实验，而在决定哪些实验值得做。真正需要验证的是跨细胞系、跨扰动条件的泛化，以及筛选命中率是否优于现有方法。",
      tags: ["AI × 科研"]
    },

    /* ============ 02 半导体 ============ */
    {
      id: "s1", sector: "semi", rank: 1, org: "华尔街见闻",
      title: "Nvidia 与 Cerebras 共建异构推理系统",
      fact: "双方将以 Nvidia GB300 NVL72 与 Cerebras CS-3 为首套组合，由 Dynamo 协调预填充与解码，并探索 NVLink Fusion 和 MGX 机架连接；合作覆盖推理软件与机架级系统。",
      why: "晶圆级引擎进入 Nvidia 生态，意味着推理加速器市场从整机替代转向系统内分工。",
      reported: "2026-12-02 06:38", reportedISO: "2026-12-02T06:38+08:00",
      event: "美东 12 月 1 日 GTC 宣布；未披露合同金额、独家条款或独立基准。",
      source: { name: "华尔街见闻", url: "https://wallstreetcn.com/articles/3787132" },
      moreSources: [{ name: "智通财经", url: "https://www.zhitongcaijing.com/content/detail/1531980.html" }], image: null,
      opinions: [],
      analysis: "编者判断：对供应链的意义是软件互操作性成为新壁垒。若两类芯片能在同一请求链路中高效搬运 KV 缓存，分工才成立；否则跨系统通信开销可能吞掉理论收益。",
      tags: ["AI × 半导体"]
    },
    {
      id: "s2", sector: "semi", rank: 2, org: "DataForge",
      title: "Nvidia 强制境外新兴云服务核验 GPU",
      fact: "据 DataForge 汇总，Nvidia 于 11 月 30 日宣布要求非美国新兴云服务商运行 Fleet Intelligence，以记录 GPU 活动、核验身份与位置并支持出口审计；该工具不直接向 Nvidia 发送数据。Nvidia 还新设首席合规官与首席安全官。",
      why: "出口治理从芯片销售延伸到部署与远程访问，境外算力供应商的合规成本和数据责任上升。",
      reported: "2026-12-01 23:08", reportedISO: "2026-12-01T23:08+08:00",
      event: "Nvidia 公告发于美东 11 月 30 日；工具实际强制生效时点未注明。",
      source: { name: "DataForge", url: "https://www.dataforge.co.nz/insights/daily-ai-news/2026-12-02/" },
      moreSources: [{ name: "Nvidia Fleet Intelligence 技术说明", url: "https://developer.nvidia.cn/blog/introducing-nvidia-fleet-intelligence-for-real-time-gpu-fleet-visibility-and-optimization/" }], image: null,
      opinions: [],
      analysis: "编者判断：位置核验能增加转运难度，但不能单独解决最终用户与远程调用问题。关键观察点是豁免范围、客户数据访问程序，以及境外云厂商是否把合规投入转嫁到价格。",
      tags: ["AI × 半导体", "AI × 金融"]
    },
    {
      id: "s3", sector: "semi", rank: 3, org: "The Next Web",
      title: "Nvidia 推智能体服务器与 OpenShell 治理",
      fact: "Nvidia 在 GTC 发布 Vera RTX PRO Server，面向智能体工具调用；Anthropic、CrowdStrike、Palantir 等正基于 OpenShell 构建或集成智能体访问控制。Nemotron 4 Super 计划 2027 年初推出，Nemotron 3.5 Decision 计划 12 月中旬推出。",
      why: "算力交付从 GPU 板卡扩展到服务器、工具链和权限治理，企业采用智能体的系统门槛随之变化。",
      reported: "2026-12-01 21:52", reportedISO: "2026-12-01T21:52+08:00",
      event: "美东 12 月 1 日 GTC 华盛顿站发布。",
      source: { name: "The Next Web", url: "https://thenextweb.com/news/nvidia-vera-rtx-pro-server-openshell-ai-agents" },
      moreSources: [], image: null,
      opinions: [
        { who: "Katelyn Lesse（Anthropic 平台工程负责人）", when: "12-01 GTC 报道", quote: "通过自托管 Claude Managed Agents 与 OpenShell，企业可获得 Claude 的前沿智能，同时控制它能访问的系统、数据与外部服务。", url: "https://thenextweb.com/news/nvidia-vera-rtx-pro-server-openshell-ai-agents" }
      ],
      analysis: "编者判断：智能体服务器的卖点不是单纯算力，而是受控执行。OpenShell 若成为跨云通用权限层，价值可能超过单次硬件性能提升；但外部治理与模型内部安全仍需分开验证。",
      tags: ["AI × 半导体"]
    },

    /* ============ 03 世界金融市场 ============ */
    {
      id: "f1", sector: "fin", rank: 1, org: "ABC News（Reuters 数据）",
      title: "AI 股反弹，美股收于两周高位",
      fact: "据 Reuters 行情报道，美东 12 月 1 日标普 500 涨 0.82%、纳斯达克综合指数涨 1.31%，Nvidia 涨 2.8%，费城半导体指数涨 4.3%；欧洲 STOXX 600 涨 0.75%。此前十一月因循环融资、Nvidia 领导层风波与政治因素出现的抛售连续三日回补。",
      why: "反弹说明基本面需求仍能吸引买盘，但估值修复与盈利兑现必须区分。",
      reported: "2026-12-02 06:19", reportedISO: "2026-12-02T06:19+08:00",
      event: "美东 12 月 1 日收盘；ABC 页面于澳东 12 月 2 日 07:15 发布、08:32 更新。",
      source: { name: "ABC News（Reuters 行情）", url: "https://www.abc.net.au/news/2026-12-02/asx-markets-business-live-news/107449496" },
      moreSources: [{ name: "Reuters（经 Devdiscourse 转载）", url: "https://www.devdiscourse.com/article/international/4014881-global-markets-ai-stocks-rebound-yields-rise" }], image: null,
      opinions: [
        { who: "Thomas Martin（GLOBALT Investments 高级投资组合经理）", when: "12-01 接受 Reuters 采访", quote: "这像电梯下去又上来；人们仍想持有这些资产，基本面消息依然良好。", url: "https://www.abc.net.au/news/2026-12-02/asx-markets-business-live-news/107449496" }
      ],
      analysis: "编者判断：三连涨更像风险偏好修复，尚不能确认趋势反转。若随后财报中的资本开支、自由现金流和订单能接棒，反弹才有盈利基础；否则高权重 AI 股仍会放大指数波动。",
      tags: ["AI × 金融"]
    },
    {
      id: "f2", sector: "fin", rank: 2, org: "Trader's Web FX（DZH 提供）",
      title: "强数据推升美债收益率与美元",
      fact: "美国 11 月 ISM 制造业指数为 55.4，10 月 JOLTS 职位空缺升至 773.9 万；10 年期美债收益率收于 5.06%，美元兑日元收于 160.82，盘中一度触及 160.90。市场关注日本当局干预与投机空头拥挤的相互作用。",
      why: "利差与干预预期共同主导日元，同时抬高全球成长资产的贴现率。",
      reported: "2026-12-02 06:20", reportedISO: "2026-12-02T06:20+08:00",
      event: "美东 12 月 1 日纽约时段；原文时间为日本时间，已换算。",
      source: { name: "Trader's Web FX", url: "https://www.traderswebfx.jp/market_comment/daily_summary/article/1233761" },
      moreSources: [{ name: "Reuters（经 Business Recorder 转载）", url: "https://www.brecorder.com/news/40451634" }], image: null,
      opinions: [],
      analysis: "编者判断：160 不是机械触发线，而是政策信誉与头寸拥挤度的测试位。若干预打乱利差交易，日元急速回补可能反向冲击全球股票风险预算。",
      tags: []
    },
    {
      id: "f3", sector: "fin", rank: 3, org: "ABC News（Reuters 行情）",
      title: "霍尔木兹海峡袭击推升油价约 5%",
      fact: "据 Reuters 行情，布伦特原油收涨约 4.8% 至 94.79 美元/桶，WTI 收涨约 4.9% 至 86.41 美元/桶；霍尔木兹海峡航运再度遇袭与需求改善迹象共同推升价格。",
      why: "油价冲击同时强化通胀与增长担忧，是股债市场共同的上行风险。",
      reported: "2026-12-02 06:19", reportedISO: "2026-12-02T06:19+08:00",
      event: "美东 12 月 1 日原油收盘。",
      source: { name: "ABC News（Reuters 行情）", url: "https://www.abc.net.au/news/2026-12-02/asx-markets-business-live-news/107449496" },
      moreSources: [{ name: "Trader's Web FX", url: "https://www.traderswebfx.jp/market_comment/daily_summary/article/1233761" }], image: null,
      opinions: [],
      analysis: "编者判断：若航运风险持续，油价会从“需求故事”转为“供给溢价”，压缩央行降息空间。反之，风险消退后涨幅可能快速回吐，不宜把单日冲高外推为长期均衡价。",
      tags: []
    },
    {
      id: "f4", sector: "fin", rank: 4, org: "ABC News",
      title: "澳洲联储行长称通胀仍高得令人不安",
      fact: "澳洲联储行长 Michele Bullock 在悉尼经济学家晚宴上表示通胀仍“高得令人不安”，强调政策具有限制性，并称没有无痛的通胀回落方式；市场仍定价 2027 年 8 月前降息 25 个基点。",
      why: "官方语言与市场降息预期之间的落差，是澳元和澳洲资产定价的重要变量。",
      reported: "2026-12-02 06:19", reportedISO: "2026-12-02T06:19+08:00",
      event: "澳东 12 月 1 日晚澳大利亚商业经济学家协会晚宴。",
      source: { name: "ABC News", url: "https://www.abc.net.au/news/2026-12-02/asx-markets-business-live-news/107449496" },
      moreSources: [], image: null,
      opinions: [
        { who: "Michele Bullock（澳洲联储行长）", when: "澳东 12-01 晚宴", quote: "没有无痛的方式让通胀下降，但联储有决心完成任务。", url: "https://www.abc.net.au/news/2026-12-02/asx-markets-business-live-news/107449496" }
      ],
      analysis: "编者判断：行长并未承诺继续加息，但明确否定了快速宽松叙事。若三季度 GDP 强劲，市场需要重新评估降息时点；反之，增长疲弱才可能打开政策转向窗口。",
      tags: []
    },

    /* ============ 04 超快光学 ============ */
    {
      id: "o1", sector: "opt", rank: 1, org: "Optics & Photonics News（作者摘要）",
      title: "芯片上实现纳焦级 147 飞秒脉冲",
      fact: "EPFL 等团队在 Optica OPN 的作者摘要中报告，采用铒离子注入氮化硅波导的集成 Mamyshev 振荡器，可产生 1.05 nJ、175.5 MHz 脉冲并压缩至 147 fs；脉冲直接驱动 5 THz 带宽、90 dB 动态范围的太赫兹时域光谱系统，无需额外放大。",
      why: "高脉冲能量与直接应用驱动同时成立，标志集成超快光源从“更小”迈向“可替代桌面系统”。",
      reported: "2026-12-02 00:08", reportedISO: "2026-12-02T00:08+08:00",
      event: "OPN 于美东 12 月 1 日 11:08 发布作者摘要；底层论文为 Nature 654, 57 (2026)。",
      source: { name: "Optics & Photonics News", url: "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/a_nanojoule_femtosecond_laser_on_a_photonic_chip/" },
      moreSources: [], image: null, opinions: [],
      analysis: "编者判断：真正的里程碑是无需额外放大即可驱动非线性应用。仍需检验泵浦效率、寿命、封装应力和批量一致性；这些工程指标决定它能否从实验室演示变成可复购模块。",
      tags: []
    },
    {
      id: "o2", sector: "opt", rank: 2, org: "Optics & Photonics News（作者摘要）",
      title: "万条光梳齿实现逐行宽带整形",
      fact: "Heriot-Watt 大学团队借鉴天文光谱仪的二维交叉色散结构，以空间光调制器对 580–950 nm 内 10,000 个梳齿进行精确振幅控制，带宽分辨率比超过 20,000；还演示了动态平坦化及按 20 GHz 整数倍改变梳齿间隔。",
      why: "把一维光谱铺满二维像面，缓解了宽带超连续谱与 SLM 像素排布不匹配的长期限制。",
      reported: "2026-12-01 23:38", reportedISO: "2026-12-01T23:38+08:00",
      event: "OPN 于美东 12 月 1 日 10:38 发布作者摘要；引用工作为 Optica 12, 1720 (2025)。",
      source: { name: "Optics & Photonics News", url: "https://www.optica-opn.org/home/articles/volume_37/december_2026/extras/line-by-line_control_of_10_000_frequency_comb_modes/" },
      moreSources: [], image: null, opinions: [],
      analysis: "编者判断：这项进展主要提升光谱仪校准与波形合成的自由度，不等于天文望远镜已获得对应精度。下一步应看实际系外行星光谱中的系统误差抑制，以及高功率下的热与衍射极限。",
      tags: []
    },
    {
      id: "o3", sector: "opt", rank: 3, org: "APL Photonics",
      title: "少环控制实现腔增强双梳连续运行",
      fact: "华东师范大学团队用共同连续波种子驱动光—光调制频率梳，使两梳天然相干；腔增强系统仅需三个反馈环，连续闭环运行至少 30 分钟无失锁，测得 5,130 倍吸收增强，并在环境空气中以 14 秒平均达到约 1.59 ppm 的 CO₂ 测量精度。",
      why: "减少载波包络相位锁定环与外部参考激光，直接降低双梳系统向现场迁移的工程复杂度。",
      reported: "2026-12-02 04:34", reportedISO: "2026-12-02T04:34+08:00",
      event: "APL Photonics 12 月刊于 12 月 1 日上线；页面时间戳换算为北京时间。",
      source: { name: "APL Photonics", url: "https://pubs.aip.org/aip/app/article-split/11/12/121301/3409412/Cavity-enhanced-dual-comb-spectroscopy-based-on" },
      moreSources: [], image: null, opinions: [],
      analysis: "编者判断：三个环仍是主动系统，价值在于把复杂度降到可维护范围。半小时证明短期稳定，不能替代现场数天至数月的漂移测试；长光纤损耗与低频 CW 激光漂移是明显短板。",
      tags: []
    },
    {
      id: "o4", sector: "opt", rank: 4, org: "Nature Photonics",
      title: "Kerr 光分频达到 18 zeptosecond 噪声底",
      fact: "Nature Photonics 的 News & Views 介绍了一项 Kerr 光学分频研究：以多太赫兹参考生成 300 GHz 载波，计时噪声底达到 18 zs/√Hz。该文是评论摘要，底层研究并非本刊 12 月 2 日的新论文。",
      why: "极低噪声毫米波源对光电振荡器、雷达与精密测量有潜在价值，但需结合实际带宽和硬件开销评估。",
      reported: "2026-12-01 06:54", reportedISO: "2026-12-01T06:54+08:00",
      event: "Nature Photonics 于 UTC 11 月 30 日 22:54 发布评论。",
      source: { name: "Nature Photonics", url: "https://www.nature.com/articles/s41566-026-02056-1" },
      moreSources: [], image: null,
      opinions: [
        { who: "Jungwon Kim（Nature Photonics 评论作者）", when: "11-30 News & Views", quote: "Kerr 光学分频产生 300 GHz 载波，计时噪声底达 18 zs/√Hz，把光子学毫米波生成推进到极低噪声区间。", url: "https://www.nature.com/articles/s41566-026-02056-1" }
      ],
      analysis: "编者判断：噪声底是频谱纯度指标，不等于系统整体性能；必须结合傅里叶频率、锁定带宽和近端杂散判断。对科研用户而言，可复现的光路与稳定性比单个最低点更重要。",
      tags: []
    }
  ],

  trends: [
    {
      title: "AI 分发与基础设施相互锁定",
      basis: "OpenAI 将安全模型与 AWS 同日交付并联合驻场，Nvidia 同时把服务器、软件与异构推理纳入一个交付界面。",
      refs: ["ai1", "ai2", "s3"],
      counter: "若客户要求多云可移植、监管限制独家捆绑，封闭式分发可能被迫退回开放接口。",
      watch: "观察后续模型跨云发布的时间差、联合服务收费方式，以及 Dynamo/OpenShell 是否出现事实标准。"
    },
    {
      title: "出口管制从许可走向持续审计",
      basis: "Nvidia 要求境外新兴云服务核验 GPU 身份与位置，并扩大远程访问规则执行。",
      refs: ["s2"],
      counter: "若豁免与定义模糊、客户数据保护阻力上升，强制范围可能收窄或延后。",
      watch: "关注生效日期、neocloud 定义、BIS 数据调取流程与境外云厂商的成本披露。"
    },
    {
      title: "风险资产修复受制于利率与油价",
      basis: "AI 股三连涨，但强就业数据推升收益率和美元，霍尔木兹海峡袭击又抬高油价。",
      refs: ["f1", "f2", "f3"],
      counter: "若增长数据转弱或航运风险快速降温，收益率与油价可同时回落，重新支持估值扩张。",
      watch: "重点看周五非农、12 月 9 日联储决议、美元兑日元 160–161 区间与油运保险成本。"
    },
    {
      title: "集成超快仪器进入工程验证期",
      basis: "片上飞秒光源可直接驱动太赫兹光谱，万齿光梳整形与三环双梳分别解决带宽和锁定复杂度。",
      refs: ["o1", "o2", "o3"],
      counter: "若封装、泵浦效率或长期漂移改善有限，桌面系统仍可能在可靠性与总成本上占优。",
      watch: "跟踪第三方复现、连续运行时长、晶圆级良率、封装后噪声，以及真实用户场景中的停机时间。"
    }
  ],

  disclaimer: "本页“分析”栏为编者综合判断，不构成投资建议；市场有风险，决策需独立核实。"
};
