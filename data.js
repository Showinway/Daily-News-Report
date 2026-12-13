window.BRIEFING = {
  "date": "2026-12-13",
  "dateLabel": "2026.12.13",
  "cutoff": "09:52",
  "tzLabel": "北京时间（UTC+8）",
  "dates": [
    "2026-12-13",
    "2026-12-10",
    "2026-12-09",
    "2026-12-08",
    "2026-12-05",
    "2026-12-04",
    "2026-12-03",
    "2026-12-02",
    "2026-12-01"
  ],
  "sectors": [
    {
      "id": "ai",
      "num": "01",
      "en": "AI DEVELOPMENT",
      "name": "AI 发展",
      "core": "分析：新模型发布继续提速，但能力边界与安全评估同步成为竞争焦点。"
    },
    {
      "id": "semi",
      "num": "02",
      "en": "SEMICONDUCTORS",
      "name": "半导体",
      "core": "分析：算力供应模式、封装扩产与存储需求分化，正在重塑芯片产业的风险分担。"
    },
    {
      "id": "fin",
      "num": "03",
      "en": "GLOBAL MARKETS",
      "name": "世界金融市场",
      "core": "分析：周五美股止跌与油价回落并存，但高利率预期仍压制黄金和风险资产。"
    },
    {
      "id": "opt",
      "num": "04",
      "en": "ULTRAFAST OPTICS",
      "name": "超快光学",
      "core": "分析：近期论文从飞秒流场成像延伸到光子时晶与涡旋光源，研究重点更靠近可控动态过程。"
    }
  ],
  "signals": [
    {
      "title": "模型能力与风险评估同步上行",
      "text": "分析：新模型发布与安全分级变化都在提醒企业重做验收基线。",
      "refs": [
        "ai1",
        "ai2"
      ]
    },
    {
      "title": "芯片供应模式继续变化",
      "text": "分析：租赁、先进封装和存储需求分化将改变供应链资金安排。",
      "refs": [
        "s1",
        "s3",
        "s4"
      ]
    },
    {
      "title": "周五反弹尚未修复周线",
      "text": "分析：油价回落带来缓冲，但利率预期仍牵制黄金和股市。",
      "refs": [
        "f1",
        "f2",
        "f3"
      ]
    }
  ],
  "news": [
    {
      "id": "ai1",
      "sector": "ai",
      "rank": 1,
      "lead": true,
      "org": "OpenAI",
      "title": "OpenAI发布GPT-6.3 Astra",
      "fact": "OpenAI 12月11日发布GPT-6.3 Astra，并说明模型用于编码、分析、视觉设计等复杂工作，API同时支持视频理解与持续推理能力。",
      "why": "新模型的工具使用能力和部署约束将直接影响企业采用。",
      "reported": "2026-12-11（原发布日；无钟点）",
      "reportedISO": "2026-12-11",
      "event": null,
      "source": {
        "name": "OpenAI",
        "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：关注实际任务完成率与安全限制，避免只看发布基准。",
      "tags": []
    },
    {
      "id": "ai2",
      "sector": "ai",
      "rank": 2,
      "org": "Anthropic",
      "title": "Anthropic上调自动化研发风险不确定性",
      "fact": "Anthropic 12月10日更新风险报告，将自动化AI研发相关灾难性风险由“低”改评为“不确定”，同时仍认为评为“中”或“高”过度。",
      "why": "风险分级变化为模型能力扩张提供了另一项评估坐标。",
      "reported": "2026-12-10（原发布日；无钟点）",
      "reportedISO": "2026-12-10",
      "event": null,
      "source": {
        "name": "Anthropic",
        "url": "https://www.anthropic.com/responsible-scaling-policy"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：后续应观察其剩余安全路线图目标和外部审查结果。",
      "tags": []
    },
    {
      "id": "ai3",
      "sector": "ai",
      "rank": 3,
      "org": "Axios",
      "title": "Axios统计模型发布节奏加快",
      "fact": "据Axios 12月12日对OpenAI与Anthropic公告的统计，两家实验室的新模型发布间隔已从月级缩短到周级；其计数包含同系列不同档位。",
      "why": "发布频率增大了采购方评测、迁移和治理的压力。",
      "reported": "2026-12-12（原发布日；无钟点）",
      "reportedISO": "2026-12-12",
      "event": null,
      "source": {
        "name": "Axios",
        "url": "https://www.axios.com/2026/12/12/ai-models-pace-pinpoint"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：统计口径会影响结论，需区分型号档位和真正的架构代际。",
      "tags": []
    },
    {
      "id": "s1",
      "sector": "semi",
      "rank": 1,
      "org": "Financial Times（经TrendForce News）",
      "title": "英伟达考虑对区域云出租AI系统",
      "fact": "据TrendForce News转引Financial Times，英伟达考虑对部分区域云服务商出租而非出售下一代AI系统，以加强设备去向管理；方案尚属拟议。",
      "why": "硬件所有权变化会改变云商融资和供应商风险。",
      "reported": "2026-12-11（原发布日；无钟点）",
      "reportedISO": "2026-12-11",
      "event": null,
      "source": {
        "name": "Financial Times（经TrendForce News）",
        "url": "https://www.trendforce.com/news/2026/12/11/news-nvidia-eyes-shift-to-ai-hardware-rentals-for-regional-clouds-whats-at-stake-for-neoclouds-and-team-green/"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：观察正式合同范围、租金结构及出口许可要求。",
      "tags": []
    },
    {
      "id": "s2",
      "sector": "semi",
      "rank": 2,
      "org": "美国国际贸易委员会",
      "title": "美国ITC启动DDR5与SSD专利调查",
      "fact": "美国国际贸易委员会12月8日启动针对部分DRAM、NAND及下游产品的337调查，涉及金士顿、联想等企业；调查启动不等于进口禁令。",
      "why": "专利程序可能影响存储器及整机供应链的交付安排。",
      "reported": "2026-12-11（原发布日；无钟点）",
      "reportedISO": "2026-12-11",
      "event": null,
      "source": {
        "name": "美国国际贸易委员会",
        "url": "https://www.usitc.gov/secretary/fed_reg_notices/337/337_1529_notice12082026sgl.pdf"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：应跟踪调查范围、初裁和可能的排除令。",
      "tags": []
    },
    {
      "id": "s3",
      "sector": "semi",
      "rank": 3,
      "org": "SanDisk（经TrendForce News）",
      "title": "闪迪下调消费端NAND需求展望",
      "fact": "据TrendForce News转引闪迪管理层12月10日会议发言，消费设备需求过去两三个月弱于预期，公司预计2027年消费NAND需求持平或略降。",
      "why": "企业级与消费级存储需求可能继续分化。",
      "reported": "2026-12-11（原发布日；无钟点）",
      "reportedISO": "2026-12-11",
      "event": null,
      "source": {
        "name": "SanDisk（经TrendForce News）",
        "url": "https://www.trendforce.com/news/2026/12/11/news-sandisk-flags-softer-consumer-demand-over-past-2-3-months-sees-flat-to-slightly-lower-bit-demand-in-2027/"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：重点看渠道库存与一季度合约价格。",
      "tags": []
    },
    {
      "id": "s4",
      "sector": "semi",
      "rank": 4,
      "org": "Intel（经TrendForce News）",
      "title": "英特尔槟城先进封装厂计划明年启用",
      "fact": "据TrendForce News转引多家媒体，英特尔槟城先进封装设施接近完工，其PG18厂拟于2027年1月正式启用；EMIB-T首个客户项目已完成流片。",
      "why": "先进封装产能扩张是晶圆制造之外的算力供应约束。",
      "reported": "2026-12-11（原发布日；无钟点）",
      "reportedISO": "2026-12-11",
      "event": null,
      "source": {
        "name": "Intel（经TrendForce News）",
        "url": "https://www.trendforce.com/news/2026/12/11/news-intel-sets-january-opening-for-penang-plant-inside-its-global-advanced-packaging-push/"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：观察产能爬坡与客户量产节奏。",
      "tags": []
    },
    {
      "id": "f1",
      "sector": "fin",
      "rank": 1,
      "org": "美联社",
      "title": "美股周五止跌但周线仍下滑",
      "fact": "美联社报道，12月11日标普500上涨约0.3%，纳斯达克上涨约1.1%，道指下跌约0.3%；标普500全周仍下跌约3.2%。",
      "why": "单日反弹未消除利率与AI资本开支担忧。",
      "reported": "2026-12-12（原发布日；无钟点）",
      "reportedISO": "2026-12-12",
      "event": null,
      "source": {
        "name": "美联社",
        "url": "https://apnews.com/article/wall-street-stocks-dow-nasdaq-33be69a04075b597a0b49321d8698ea1"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：下周需观察债券收益率和科技股反弹能否延续。",
      "tags": []
    },
    {
      "id": "f2",
      "sector": "fin",
      "rank": 2,
      "org": "美联社",
      "title": "布伦特油价回落约6%带动航空股",
      "fact": "美联社报道，12月11日布伦特原油跌约6%至每桶84.77美元；美联航股价当日上涨10.8%，美国航空上涨9.3%。",
      "why": "油价下行改变通胀与运输成本预期。",
      "reported": "2026-12-12（原发布日；无钟点）",
      "reportedISO": "2026-12-12",
      "event": null,
      "source": {
        "name": "美联社",
        "url": "https://apnews.com/article/stocks-markets-inflation-nvidia-oil-rates-c7c4583ff8491399ed73805531756146"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：油价变化能否持续仍取决于供需和地缘局势。",
      "tags": []
    },
    {
      "id": "f3",
      "sector": "fin",
      "rank": 3,
      "org": "Reuters（经MarketScreener）",
      "title": "黄金反弹仍面临周度跌幅",
      "fact": "据Reuters 12月11日报道，现货黄金在美元与美债收益率回落后反弹，19:03 UTC时约为每盎司3726.90美元，但当周仍预计下跌约1.7%。",
      "why": "利率路径仍是贵金属估值的关键变量。",
      "reported": "2026-12-12（原发布日；无钟点）",
      "reportedISO": "2026-12-12",
      "event": null,
      "source": {
        "name": "Reuters（经MarketScreener）",
        "url": "https://in.marketscreener.com/news/gold-rebounds-as-dollar-treasury-yields-retreat-on-track-for-weekly-loss-ce7850d8d08af220"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：观察后续通胀数据与实际收益率，避免以单日反弹推断趋势。",
      "tags": []
    },
    {
      "id": "f4",
      "sector": "fin",
      "rank": 4,
      "org": "CoinDesk",
      "title": "比特币周线连跌纪录待周日收盘确认",
      "fact": "CoinDesk 12月11日报道，比特币已连续九周下跌；若12月13日周线收盘低于46492美元，将出现第十周连跌。该结果截至本简报制作时尚未确认。",
      "why": "加密资产周线关口显示市场对融资和密码安全风险的敏感度。",
      "reported": "2026-12-11（原发布日；无钟点）",
      "reportedISO": "2026-12-11",
      "event": null,
      "source": {
        "name": "CoinDesk",
        "url": "https://www.coindesk.com/markets/2026/12/11/bitcoin-nears-record-losing-streak-as-quantum-computing-ai-selloff-weigh-on-crypto"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：只能将其作为待观察情景，不能提前写成已发生。",
      "tags": []
    },
    {
      "id": "o1",
      "sector": "opt",
      "rank": 1,
      "org": "Applied Optics预刊",
      "title": "飞秒激光实现千赫兹氙流场成像",
      "fact": "Applied Optics 12月11日预刊论文报告，研究者以飞秒光学参量放大器驱动氙气双光子荧光，实现1 kHz单次流场成像，并测量湍流射流混合分数。",
      "why": "将飞秒光源用于定量流动诊断，连接超快光学与工程测量。",
      "reported": "2026-12-11（原发布日；无钟点）",
      "reportedISO": "2026-12-11",
      "event": null,
      "source": {
        "name": "Applied Optics预刊",
        "url": "https://opg.optica.org/ao/upcoming_pdf.cfm?id=610728"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：完整论文受订阅限制，现阶段仅据公开摘要判断。",
      "tags": []
    },
    {
      "id": "o2",
      "sector": "opt",
      "rank": 2,
      "org": "Photonics Research预刊",
      "title": "光子时晶理论提出呼吸式k带隙事件",
      "fact": "Photonics Research 12月11日预刊论文提出，非线性光子时晶中的局域扰动可诱发短暂呼吸式k带隙事件；该结果为理论研究。",
      "why": "为时变光学介质中极端时空波的可控生成提供新机制。",
      "reported": "2026-12-11（原发布日；无钟点）",
      "reportedISO": "2026-12-11",
      "event": null,
      "source": {
        "name": "Photonics Research预刊",
        "url": "https://opg.optica.org/prj/upcoming_pdf.cfm?id=609453"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：需关注后续实验验证与噪声条件下的可重复性。",
      "tags": []
    },
    {
      "id": "o3",
      "sector": "opt",
      "rank": 3,
      "org": "Photonics Research预刊",
      "title": "2微米飞秒涡旋光源实现腔内生成",
      "fact": "Photonics Research 12月8日预刊论文报告，以非共线和环形泵浦在腔内锁模生成2微米波段、低于200飞秒的光学涡旋；属于近期论文补录。",
      "why": "从光源端生成涡旋有望减少外部相位调制带来的色散问题。",
      "reported": "2026-12-08（原发布日；无钟点）",
      "reportedISO": "2026-12-08",
      "event": null,
      "source": {
        "name": "Photonics Research预刊",
        "url": "https://opg.optica.org/prj/upcoming_pdf.cfm?id=619380"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：后续应比较输出稳定性与应用场景中的能量效率。",
      "tags": []
    }
  ],
  "trends": [
    {
      "title": "模型更新速度与治理能力",
      "basis": "OpenAI发布新模型，Anthropic更新风险分级。",
      "refs": [
        "ai1",
        "ai2"
      ],
      "counter": "如果企业采用趋缓，发布节奏未必转化为收入。",
      "watch": "客户迁移、评测与风险披露。"
    },
    {
      "title": "算力资产所有权重排",
      "basis": "英伟达考虑向区域云商出租AI系统。",
      "refs": [
        "s1",
        "s4"
      ],
      "counter": "若正式方案缩小范围，既有采购结构仍占主导。",
      "watch": "租赁合同、许可条件与封装产能。"
    },
    {
      "title": "存储周期分化",
      "basis": "闪迪下调消费NAND需求展望，同时美国启动相关专利调查。",
      "refs": [
        "s2",
        "s3"
      ],
      "counter": "企业级需求可能抵消消费端疲弱。",
      "watch": "合约价、库存与调查进展。"
    },
    {
      "title": "利率与风险资产再定价",
      "basis": "美股周五反弹、黄金仍有周跌幅，比特币周线待确认。",
      "refs": [
        "f1",
        "f3",
        "f4"
      ],
      "counter": "若收益率持续回落，风险偏好可能改善。",
      "watch": "下周收益率、通胀数据及周线收盘。"
    },
    {
      "title": "超快光学走向动态测量",
      "basis": "飞秒氙成像与光子时晶研究分别指向测量和时变介质控制。",
      "refs": [
        "o1",
        "o2"
      ],
      "counter": "预刊摘要与理论结果仍需完整复核和实验验证。",
      "watch": "正式发表、独立复现及实测稳定性。"
    }
  ],
  "disclaimer": "本页“分析”栏为编者综合判断，不构成投资建议；市场有风险，决策需独立核实。"
};
