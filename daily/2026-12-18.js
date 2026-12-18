window.BRIEFING = {
  "date": "2026-12-18",
  "dateLabel": "2026.12.18",
  "cutoff": "10:28",
  "tzLabel": "北京时间（UTC+8）",
  "dates": ["2026-12-18","2026-12-17","2026-12-15","2026-12-14","2026-12-13","2026-12-10","2026-12-09","2026-12-08","2026-12-05","2026-12-04","2026-12-03","2026-12-02","2026-12-01"],
  "sectors": [
    {"id":"ai","num":"01","en":"AI DEVELOPMENT","name":"AI 发展","core":"分析：AI 竞争从通用对话转向企业代理、算力商业模式与内存系统协同，商业化路径开始分化。"},
    {"id":"semi","num":"02","en":"SEMICONDUCTORS","name":"半导体","core":"分析：存储需求与 HBM 架构研究升温，但财报口径、产能承诺与系统级验证仍需分开判断。"},
    {"id":"fin","num":"03","en":"GLOBAL MARKETS","name":"世界金融市场","core":"分析：美股与商品反弹、美元回落，但英美欧央行路径分化，紧缩风险尚未解除。"},
    {"id":"opt","num":"04","en":"ULTRAFAST OPTICS","name":"超快光学","core":"分析：电光梳、散斑统计与双光子成像分别推进光源可编程性、测量模型和量子态表征。"}
  ],
  "disclaimer": "本页“分析”栏为编者综合判断，不构成投资建议；市场有风险，决策需独立核实。",
  "signals": [
    {"title":"企业 AI 从助手走向代理入口","text":"分析：Meta 拟推企业版 Muse 并允许第三方商业代理接入 WhatsApp；英伟达则尝试以服务器所有权和收入分成绑定云客户。两者都在重新定义 AI 服务如何交付与收费。","refs":["ai1","ai2"]},
    {"title":"HBM 竞争进入系统协同阶段","text":"分析：美光称 2027 日历年 HBM 产能售罄，SK 海力士展示面向不同 AI 服务的系统协同优化平台。竞争不再只是单颗芯片带宽，也包括内存架构与服务器能效。","refs":["s1","s2"]},
    {"title":"央行同步紧缩出现裂痕","text":"分析：欧洲央行继续加息，英国央行意外按兵不动，美联储官员仍预期 2027 年继续加息。政策分化将同时影响美元、美债与风险资产。","refs":["f1","f2"]}
  ],
  "trends": [
    {"title":"AI 商业模式：卖模型还是卖基础设施","basis":"Meta 寻求企业订阅与代理入口，英伟达拟保留海外服务器所有权并参与云收入分成。","counter":"若企业代理付费意愿不足，或云厂商不愿让渡收入，平台化尝试可能退回传统授权模式。","watch":"企业版 Muse 的定价与销售伙伴、英伟达收入分成条款的最终签署范围。","refs":["ai1","ai2"]},
    {"title":"HBM 紧缺能否转化为系统优势","basis":"美光报告 HBM 产能预订与强劲营收，SK 海力士以 STCO 平台研究内存架构对 AI 服务能效的影响。","counter":"产能过度扩张、客户集中或架构收益不及预期，都会削弱紧缺叙事。","watch":"HBM4 出货、良率、长期协议价格，以及 STCO 结果能否进入实际产品设计。","refs":["s1","s2"]},
    {"title":"政策分化下的紧缩交易","basis":"英国央行维持 4% 并下调通胀预期，欧洲央行加息至 2.75%，美联储官员仍暗示继续加息。","counter":"若能源价格回落且工资压力缓解，欧洲与英国可能更快暂停；反之美联储加息将强化美元。","watch":"英美欧通胀分项、工资增速与 2027 年利率期货定价。","refs":["f1","f2","f3"]}
  ],
  "news": [
    {
      "id":"ai1","sector":"ai","rank":1,"lead":true,"org":"The Information（经鞭牛士）",
      "title":"Meta 拟于明年上半年推出 Muse 企业版",
      "fact":"据 The Information 报道，Meta 在首席产品官 Chris Cox 的内部备忘录中计划于 2027 年上半年推出面向大型企业的 Muse for Enterprise，并计划与埃森哲、德勤和 IBM 等咨询公司合作部署；WhatsApp 也将扩展第三方商业代理功能。Meta 尚未回复路透社置评请求，产品细节与销售模式未公布。",
      "why":"消费级 AI 助手开始被纳入企业销售与代理接入体系。",
      "reported":"2026-12-18 07:18","reportedISO":"2026-12-18T07:18+08:00","event":"2027年上半年（计划）",
      "source":{"name":"鞭牛士（经网易）","url":"https://m.163.com/dy/article/LEDP57HU0511A6N9.html"},
      "moreSources":[{"name":"财联社：Meta 企业版计划","url":"https://m.163.com/dy/article/LEDR79MI0550B1DU.html"}],
      "image":null,"opinions":[],
      "analysis":"分析：企业版仍处计划阶段，不能按已发布产品评估。关键不在助手数量，而在权限、审计、付费主体和咨询伙伴的实施成本。",
      "tags":["企业 AI","AI 代理"]
    },
    {
      "id":"ai2","sector":"ai","rank":2,"lead":false,"org":"格隆汇（经网易）",
      "title":"英伟达拟保留海外服务器所有权并分享云收入",
      "fact":"格隆汇援引知情人士称，英伟达提出在美国以外保留数据中心服务器所有权，与云服务商分享收入，并要求多年使用最新 Vera Rubin 200 芯片。提议包括每小时约 5 美元的首笔收入、云商保留至约 8 美元的收入，以及超出部分分成；条款尚未成为已签署合同。",
      "why":"AI 芯片供应商可能从出售设备进一步走向基础设施经营。",
      "reported":"2026-12-18 08:32","reportedISO":"2026-12-18T08:32+08:00","event":"2026-12-18（报道日）",
      "source":{"name":"格隆汇（经网易）","url":"https://m.163.com/dy/article/LEDTCR0H05198ETO.html"},
      "moreSources":[],"image":null,"opinions":[],
      "analysis":"分析：匿名消息人士提供的定价细节需等待合同验证。该模式可能提高客户绑定，也会把芯片周期、利用率与折旧风险转移给英伟达。",
      "tags":["AI × 金融","算力"]
    },
    {
      "id":"s1","sector":"semi","rank":1,"lead":false,"org":"Micron（经格隆汇）",
      "title":"美光季度营收创高，称 2027 年 HBM 产能售罄",
      "fact":"Micron 2027 财年第一季度营收同比增长 366% 至 636.1 亿美元，调整后每股收益 39.93 美元、调整后毛利率 87%；第二财季营收指引 680 亿美元。公司称 2027 日历年 HBM 产能已全部售罄，价格与供应量已敲定，并预计 2027 年初 HBM4 比特出货量将超过 HBM3E。",
      "why":"存储供需与 HBM 代际切换成为 AI 基础设施的瓶颈变量。",
      "reported":"2026-12-18 08:32","reportedISO":"2026-12-18T08:32+08:00","event":"2026-12-17（财报日）",
      "source":{"name":"格隆汇（经网易）","url":"https://m.163.com/dy/article/LEDTCR0H05198ETO.html"},
      "moreSources":[{"name":"金融界：全球财经早餐","url":"https://www.sohu.com/a/1116417958_114984"}],
      "image":null,"opinions":[],
      "analysis":"分析：366% 是营收同比增速，87% 是调整后毛利率，不能混为其他利润指标。HBM 售罄支持需求可见度，但客户集中与资本开支仍是风险。",
      "tags":["HBM","存储","财报"]
    },
    {
      "id":"s2","sector":"semi","rank":2,"lead":false,"org":"SK hynix（经格隆汇）",
      "title":"SK 海力士展示 HBM 系统协同优化平台",
      "fact":"SK 海力士联合佐治亚理工学院、加州大学圣迭戈分校，在 IEDM 2026 展示下一代 HBM 系统与技术协同优化（STCO）平台。研究比较不同 AI 服务对响应速度和并发处理的要求，模拟器件设计对服务器性能与能效的影响，称可将数周至数月的设计验证缩短至数天。",
      "why":"内存优化正从器件指标转向与 AI 工作负载共同设计。",
      "reported":"2026-12-18 08:32","reportedISO":"2026-12-18T08:32+08:00","event":"2026-12-17（披露日）",
      "source":{"name":"格隆汇（经网易）","url":"https://m.163.com/dy/article/LEDTCR0H05198ETO.html"},
      "moreSources":[],"image":null,"opinions":[],
      "analysis":"分析：STCO 是设计验证平台，不等于新产品已经量产。需要检查模拟器校准、不同负载的覆盖率，以及能否在真实 HBM4 系统中复现能效收益。",
      "tags":["HBM","AI × 半导体","IEDM"]
    },
    {
      "id":"f1","sector":"fin","rank":1,"lead":false,"org":"智通财经",
      "title":"英国央行意外维持利率，欧洲央行继续加息",
      "fact":"英国央行以 5 比 4 维持基准利率 4% 不变，市场原本预期加息 25 个基点，2027 年通胀预期由 5% 下调至 4%。欧洲央行则加息 25 个基点至 2.75%，为年内第三次加息，并重申逐次会议决定；克利夫兰联储主席哈马克预计 2027 年还需加息数次。",
      "why":"主要央行从同步紧缩转向不同节奏，跨资产定价将更依赖本国通胀数据。",
      "reported":"2026-12-18 08:50","reportedISO":"2026-12-18T08:50+08:00","event":"2026-12-17（英国央行决议）",
      "source":{"name":"智通财经","url":"https://www.zhitongcaijing.com/content/detail/1539635.html"},
      "moreSources":[{"name":"格隆汇（经网易）：央行决议摘要","url":"https://m.163.com/dy/article/LEDTCR0H05198ETO.html"}],
      "image":null,
      "opinions":[{"who":"Huw Pill（英国央行首席经济学家）","when":"2026-12-17（英国央行决议日）","quote":"暂停加息是抵御通胀风险的一次“错失机会”。","url":"https://www.zhitongcaijing.com/content/detail/1539635.html"}],
      "analysis":"分析：英国央行并未承诺停止加息，声明仍保留 2 月加息可能；欧洲央行的风险措辞较均衡也不等于降息信号。政策分化可能放大汇率与跨境资本波动。",
      "tags":["央行","利率","通胀"]
    },
    {
      "id":"f2","sector":"fin","rank":2,"lead":false,"org":"金十财经（经金融界）",
      "title":"美股科技股领涨，美债收益率与美元走势分化",
      "fact":"美股收盘纳指涨 4.14%、标普 500 涨 3.19%、道指涨 2.21%，费城半导体指数涨 8.65%。10 年期美债收益率上升 9.90 个基点至 4.994%，2 年期上升 10.40 个基点至 4.817%；美元指数则回落 0.51% 至 106.07。",
      "why":"风险偏好修复与借贷成本上行并存，不能简单视为全面流动性宽松。",
      "reported":"2026-12-18 08:36","reportedISO":"2026-12-18T08:36+08:00","event":"2026-12-17（美股收盘）",
      "source":{"name":"金融界（经搜狐）","url":"https://www.sohu.com/a/1116417958_114984"},
      "moreSources":[{"name":"格隆汇（经网易）：美股收盘","url":"https://m.163.com/dy/article/LEDTCR0H05198ETO.html"}],
      "image":null,"opinions":[],
      "analysis":"分析：半导体权重股涨幅突出，但单日反弹不足以确认 AI 交易见底。若收益率继续上行而盈利预期未改善，估值仍会承压。",
      "tags":["美股","美债","美元"]
    },
    {
      "id":"f3","sector":"fin","rank":3,"lead":false,"org":"格隆汇（经网易）",
      "title":"原油期货连续第二日大涨，航运风险升温",
      "fact":"WTI 1 月合约上涨 4.05% 收于 81.51 美元/桶，布伦特 2 月合约上涨 4.04% 收于 89.66 美元/桶。报道称伊朗革命卫队表示两艘油轮在霍尔木兹海峡附近触雷爆炸；金融界早报另引述单日至少八艘油轮遇袭的说法，袭击范围与细节未获独立核实。",
      "why":"能源供应风险重新进入通胀预期，但事件本身仍存在信息不对称。",
      "reported":"2026-12-18 08:32","reportedISO":"2026-12-18T08:32+08:00","event":"2026-12-17（期货结算）",
      "source":{"name":"格隆汇（经网易）","url":"https://m.163.com/dy/article/LEDTCR0H05198ETO.html"},
      "moreSources":[{"name":"金融界（经搜狐）：油轮袭击说法","url":"https://www.sohu.com/a/1116417958_114984"}],
      "image":null,"opinions":[],
      "analysis":"分析：两份媒体汇总的原油价格口径不同，本条只采用明确合约的结算价。袭击数量、责任与供应损失均需独立核实，不能直接当作确定性供给冲击。",
      "tags":["原油","通胀","地缘"]
    },
    {
      "id":"f4","sector":"fin","rank":4,"lead":false,"org":"金十财经（经金融界）",
      "title":"现货黄金反弹，A 股收盘窄幅分化",
      "fact":"现货黄金收涨 0.98% 至 3694.85 美元/盎司，盘中最高 3718.39 美元；COMEX 黄金期货另报涨 2.07% 至 3714.20 美元。A 股沪指跌 0.17%、深成指涨 0.07%、创业板指涨 0.31%，沪深两市成交额超过 1.3 万亿元，全市场超过 2700 只个股上涨。",
      "why":"贵金属与亚洲股市修复，但 A 股广度改善尚未转化为指数普涨。",
      "reported":"2026-12-18 08:36","reportedISO":"2026-12-18T08:36+08:00","event":"2026-12-17（黄金与A股收盘）",
      "source":{"name":"金融界（经搜狐）","url":"https://www.sohu.com/a/1116417958_114984"},
      "moreSources":[{"name":"格隆汇（经网易）：COMEX 与 A 股","url":"https://m.163.com/dy/article/LEDTCR0H05198ETO.html"}],
      "image":null,"opinions":[],
      "analysis":"分析：现货与期货、盘中与收盘必须分开记录。黄金反弹发生在收益率上行背景下，后续仍需观察实际利率与央行购金是否提供持续支撑。",
      "tags":["黄金","A 股","亚洲股市"]
    },
    {
      "id":"o1","sector":"opt","rank":1,"lead":false,"org":"中国科学技术大学",
      "title":"自参考剪切干涉实现双光子时空波包三维成像",
      "fact":"中国科学技术大学团队在 Nature Communications 发表研究，利用光子晶体光纤中的交叉相位调制对双光子光谱施加恒定频移，再通过自参考剪切干涉与空间后选择，重建联合空间—光谱复振幅。实验观测到 SPDC 双光子的空间—空间、光谱—光谱及时空关联；实测泵浦 GDD 为 -2.66×10⁵ fs²，与光栅对理论值 -2.59×10⁵ fs² 接近。",
      "why":"在单光子水平上联合测量空间与频谱，为量子光源表征提供新路径。",
      "reported":"2026-12-17（Nature Communications发布日）","reportedISO":"2026-12-17","event":null,
      "source":{"name":"Nature Communications","url":"https://www.nature.com/articles/s41467-026-80410-1"},
      "moreSources":[{"name":"arXiv：v1 全文","url":"https://arxiv.org/html/2601.21250v1"},{"name":"Crossref：出版元数据","url":"https://api.crossref.org/works/10.1038/s41467-026-80410-1"}],
      "image":null,"opinions":[],
      "analysis":"分析：arXiv v1 发布于 2026 年 1 月 29 日，期刊在线发表于 12 月 17 日，两者是不同版本节点。剪切干涉避免外置参考脉冲，但测量效率、相位重建误差和复杂泵浦场仍需进一步验证。",
      "tags":["量子光学","干涉测量","SPDC"]
    },
    {
      "id":"o2","sector":"opt","rank":2,"lead":false,"org":"Photonics Research预刊",
      "title":"多音调制电光频梳实现 242 条谱线",
      "fact":"Photonics Research 预刊论文展示可编程宽带电光频梳：以多个相干射频音调建立不同频率步长的并行调制通道，并用混合梯度优化联合调参。20 个射频音调在 30 dB 动态范围内产生 242 条梳线，较单音驱动增强 22 倍；薄膜铌酸锂平台带宽提升 1.6 倍。",
      "why":"并行调制与联合优化为宽带、可扩展频梳提供新方案。",
      "reported":"2026-12-15（预刊上线日）","reportedISO":"2026-12-15","event":null,
      "source":{"name":"Photonics Research Early Posting","url":"https://opg.optica.org/prj/upcoming.cfm"},
      "moreSources":[{"name":"论文 PDF 入口","url":"https://opg.optica.org/prj/upcoming_pdf.cfm?id=618861"},{"name":"Crossref：出版元数据","url":"https://api.crossref.org/works/10.1364/PRJ.618861"}],
      "image":null,"opinions":[],
      "analysis":"分析：242 条谱线与 22 倍增强是论文实验口径，不能直接等同于长期稳定度或相干性指标。实际应用还要看相位噪声、功耗及控制复杂度。",
      "tags":["频率梳","电光调制","薄膜铌酸锂"]
    },
    {
      "id":"o3","sector":"opt","rank":3,"lead":false,"org":"Photonics Research预刊",
      "title":"空间光调制器散斑统计框架覆盖相位与振幅调制",
      "fact":"研究提出从像素化空间光调制器预测成像散斑强度统计的二阶框架，覆盖二值与连续、相位与振幅调制，推导对比度和空间自协方差的闭式表达，并以高斯理论作为极限情形。数值模拟与二值相位、二值振幅调制器实验相互验证。",
      "why":"为复杂调制下的散斑控制提供可计算的统计模型。",
      "reported":"2026-12-15（预刊上线日）","reportedISO":"2026-12-15","event":null,
      "source":{"name":"Photonics Research Early Posting","url":"https://opg.optica.org/prj/upcoming.cfm"},
      "moreSources":[{"name":"论文 PDF 入口","url":"https://opg.optica.org/prj/upcoming_pdf.cfm?id=606243"},{"name":"HAL：全文","url":"https://hal.science/hal-05620987v1/document"}],
      "image":null,"opinions":[],
      "analysis":"分析：二阶统计适合描述平均对比度与相关长度，但不包含完整高阶相干信息。模型是否可推广到动态调制和非理想器件，需要更多实验。",
      "tags":["散斑","空间光调制","成像"]
    }
  ]
};
