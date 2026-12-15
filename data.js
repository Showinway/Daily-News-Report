window.BRIEFING = {
  "date": "2026-12-15",
  "dateLabel": "2026.12.15",
  "cutoff": "14:10",
  "tzLabel": "北京时间（UTC+8）",
  "dates": [
    "2026-12-15",
    "2026-12-14",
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
      "core": "分析：智能体开始接管日常操作，节省多少时间取决于用户需要纠错几次。"
    },
    {
      "id": "semi",
      "num": "02",
      "en": "SEMICONDUCTORS",
      "name": "半导体",
      "core": "分析：存储厂商在评估新设备和封装地点，晶圆扩产意愿仍显谨慎。"
    },
    {
      "id": "fin",
      "num": "03",
      "en": "GLOBAL MARKETS",
      "name": "世界金融市场",
      "core": "分析：美股反转后压力传到亚洲，韩国芯片股跌幅尤其突出。"
    },
    {
      "id": "opt",
      "num": "04",
      "en": "ULTRAFAST OPTICS",
      "name": "超快光学",
      "core": "分析：脉冲间隔和失配容限决定了哪些动态过程可以可靠测量。"
    }
  ],
  "signals": [
    {
      "title": "云收入和现金流方向相反",
      "text": "分析：收入增速不足以判断甲骨文下一阶段的融资需求。",
      "refs": [
        "ai1"
      ]
    },
    {
      "title": "韩国股市跌幅超过日股",
      "text": "分析：把盘中跌幅与行业权重一起看，有助于判断芯片股拖累程度。",
      "refs": [
        "f1",
        "f2"
      ]
    },
    {
      "title": "光谱定量需要记录时间门",
      "text": "分析：氧组分测量应同时报告背景抑制效果与信号损失。",
      "refs": [
        "o1"
      ]
    }
  ],
  "news": [
    {
      "id": "ai1",
      "sector": "ai",
      "rank": 1,
      "lead": true,
      "org": "Oracle",
      "title": "甲骨文云收入增长80%，自由现金流为负",
      "fact": "据甲骨文财报，2027财年第二季度云收入同比增长80%至143亿美元，自由现金流为负244亿美元。公司称提前交付数据中心也让资本支出提前发生。",
      "why": "收入增长和现金回收的时间差决定扩建需要多少外部资金。",
      "reported": "2026-12-14（Oracle发布日）",
      "reportedISO": "2026-12-14",
      "event": null,
      "source": {
        "name": "Oracle",
        "url": "https://www.oracle.com/news/announcement/q2fy27-earnings-release-2026-12-14/"
      },
      "moreSources": [
        {
          "name": "Reuters（经TrendForce）：在手合同变化",
          "url": "https://www.trendforce.com/news/2026/12/15/news-oracles-backlog-slips-to-638b-despite-42b-in-new-deals-as-u-s-ai-chip-curbs-bite/"
        }
      ],
      "image": null,
      "opinions": [],
      "analysis": "分析：下一季把经营现金流与资本支出分开看，才能判断缺口是否随投产收窄。",
      "tags": [
        "AI × 金融"
      ]
    },
    {
      "id": "ai2",
      "sector": "ai",
      "rank": 2,
      "lead": false,
      "org": "Google",
      "title": "Gemini 主动整理日程，首批覆盖四国",
      "fact": "据谷歌公告，新版 Gemini 智能体先向美国、加拿大、澳大利亚和韩国的合资格用户开放，可从关联邮箱识别急件、协调日程并处理后台任务。",
      "why": "用户可以在同一段对话里持续安排跨应用任务。",
      "reported": "2026-12-14（Google发布日）",
      "reportedISO": "2026-12-14",
      "event": null,
      "source": {
        "name": "Google",
        "url": "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：衡量节省的时间时，应计入误判紧急程度和改错日程的返工。",
      "tags": []
    },
    {
      "id": "ai3",
      "sector": "ai",
      "rank": 3,
      "lead": false,
      "org": "OpenAI 开发者社区",
      "title": "Skydive 开始在 Mac 上接受语音指令",
      "fact": "据官方社区公告，Skydive 正分批进入 macOS 版 ChatGPT。用户可用语音或文字指挥电脑操作，也能在执行过程中调整任务。",
      "why": "操作者可以在中间步骤纠正方向。",
      "reported": "2026-12-14（OpenAI 开发者社区发布日）",
      "reportedISO": "2026-12-14",
      "event": null,
      "source": {
        "name": "OpenAI 开发者社区",
        "url": "https://community.openai.com/t/meet-skydive-use-your-computer-at-the-speed-of-thought/1431315"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：可用同一组跨窗口任务比较完成率和人工接管次数。",
      "tags": []
    },
    {
      "id": "ai4",
      "sector": "ai",
      "rank": 4,
      "lead": false,
      "org": "Axios",
      "title": "逾200名研究者呼吁放宽密码学研究限制",
      "fact": "据 Axios 报道，逾200名密码学与安全研究者联署公开信，要求 OpenAI 和 Anthropic 放宽使用模型开展密码学研究的限制。",
      "why": "研究访问条件影响第三方独立复核。",
      "reported": "2026-12-14 18:00",
      "reportedISO": "2026-12-14T18:00+08:00",
      "event": null,
      "source": {
        "name": "Axios",
        "url": "https://www.axios.com/2026/12/14/cryptographers-open-letter-openai-anthropic"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：关注两家公司是否公布申请资格与复核时限。",
      "tags": []
    },
    {
      "id": "ai5",
      "sector": "ai",
      "rank": 5,
      "lead": false,
      "org": "Adobe、Shopify（经 TIME）",
      "title": "美国零售网站的 AI 引流增长393%",
      "fact": "据 TIME 转述，Adobe 统计的美国零售网站 AI 引流量增长393%。Shopify 另称，涉及 AI 的订单同比增长560%。",
      "why": "两组数字分别统计访问与订单，不能据此相除推算转化率。",
      "reported": "2026-12-15 01:01",
      "reportedISO": "2026-12-15T01:01+08:00",
      "event": null,
      "source": {
        "name": "Adobe、Shopify（经 TIME）",
        "url": "https://time.com/article/2026/12/14/ai-shopping-holidays-2026/"
      },
      "moreSources": [],
      "image": null,
      "opinions": [
        {
          "who": "Kevin Indig（战略顾问、Growth Memo 作者）",
          "when": "2026年9月接受 TIME 采访，12月15日刊出（北京时间）",
          "quote": "用户拿到答案后，几乎不会再费力核查它是否正确。",
          "url": "https://time.com/article/2026/12/14/ai-shopping-holidays-2026/"
        }
      ],
      "analysis": "分析：观察同一商家、同一周期内的付费转化和退货率。",
      "tags": []
    },
    {
      "id": "s1",
      "sector": "semi",
      "rank": 1,
      "lead": false,
      "org": "日经（经 TrendForce）",
      "title": "SK海力士考虑在日本建后段工厂",
      "fact": "据日经报道，SK海力士正考虑在日本设立半导体后段工厂，拟与日韩政府协调后于2027年公布。投资尚未敲定。",
      "why": "靠近设备和材料供应商可能缩短工艺验证周期。",
      "reported": "2026-12-15（日经（经 TrendForce）发布日）",
      "reportedISO": "2026-12-15",
      "event": null,
      "source": {
        "name": "日经（经 TrendForce）",
        "url": "https://www.trendforce.com/news/2026/12/15/news-sk-hynix-reportedly-eyes-first-japan-chip-plant-for-back-end-processing-targets-2027-announcement/"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：先看选址和预算，暂不把意向计入可用产能。",
      "tags": []
    },
    {
      "id": "s2",
      "sector": "semi",
      "rank": 2,
      "lead": false,
      "org": "Economy Tribune（经 TrendForce）",
      "title": "三星未来一年半至两年或有限扩产 NAND",
      "fact": "据 Economy Tribune 报道，三星向一家投行表示未来18至24个月扩大 NAND 晶圆产能的计划有限。公司尚未公布对应扩产数字。",
      "why": "晶圆投入增速会影响存储库存消化速度。",
      "reported": "2026-12-14（Economy Tribune（经 TrendForce）发布日）",
      "reportedISO": "2026-12-14",
      "event": null,
      "source": {
        "name": "Economy Tribune（经 TrendForce）",
        "url": "https://www.trendforce.com/news/2026/12/14/news-korean-giants-turn-cautious-on-nand-capex-samsung-reportedly-sees-limited-wafer-expansion-for-18-24-months/"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：层数提升仍能增加每片容量，需同时跟踪位元出货量。",
      "tags": []
    },
    {
      "id": "s3",
      "sector": "semi",
      "rank": 3,
      "lead": false,
      "org": "The Elec（经 TrendForce）",
      "title": "海力士评估韩国本土离子注入设备",
      "fact": "据 The Elec 消息人士，SK海力士正在评估 Ninebell 设备，计划2027年装入研发设施，最快2028年才可能用于量产。",
      "why": "研发试装是替代进口设备的早期环节。",
      "reported": "2026-12-15（The Elec（经 TrendForce）发布日）",
      "reportedISO": "2026-12-15",
      "event": null,
      "source": {
        "name": "The Elec（经 TrendForce）",
        "url": "https://www.trendforce.com/news/2026/12/15/news-sk-hynix-reportedly-eyes-2028-ion-implantation-tool-localization-partner-ninebells-china-ties-in-focus/"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：关键证据是连续运行后的良率和维护成本。",
      "tags": []
    },
    {
      "id": "f1",
      "sector": "fin",
      "rank": 1,
      "lead": false,
      "org": "美联社",
      "title": "韩国股市盘中下跌4.3%，日股同步走低",
      "fact": "据美联社盘中报道，韩国综合指数跌4.3%，三星电子跌4.5%，日经225指数跌1.1%。这些数字为报道时行情。",
      "why": "韩国市场跌幅明显大于日本，区域风险并不均匀。",
      "reported": "2026-12-15 12:52",
      "reportedISO": "2026-12-15T12:52+08:00",
      "event": null,
      "source": {
        "name": "美联社",
        "url": "https://apnews.com/article/4f089a26e21e8fa2b92123be84a96381"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：收盘后比较芯片股与其余行业跌幅，检验压力是否扩散。",
      "tags": [
        "金融 × 半导体"
      ]
    },
    {
      "id": "f2",
      "sector": "fin",
      "rank": 2,
      "lead": false,
      "org": "美联社",
      "title": "标普500回吐早盘涨幅，收于7000点下方",
      "fact": "据美联社，标普500早盘一度涨近1%，最终跌1.2%至6984.58点。道指和纳指分别跌1%和1.2%。",
      "why": "日内反转表明早盘买盘未能维持到收盘。",
      "reported": "2026-12-15 05:22",
      "reportedISO": "2026-12-15T05:22+08:00",
      "event": "北京时间12月15日美股收盘",
      "source": {
        "name": "美联社",
        "url": "https://apnews.com/article/e3bcc15def76e6735c90f45b11f08d9e"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：观察后续交易日上涨家数能否随指数一起修复。",
      "tags": []
    },
    {
      "id": "f3",
      "sector": "fin",
      "rank": 3,
      "lead": false,
      "org": "同花顺（经证券之星）",
      "title": "央行隔夜逆回购净回笼1375亿元",
      "fact": "据同花顺，央行开展1815亿元隔夜逆回购，利率维持1.25%，同期限到期3190亿元。两者相减为净回笼1375亿元。",
      "why": "这一口径仅涵盖隔夜操作。",
      "reported": "2026-12-15 09:26",
      "reportedISO": "2026-12-15T09:26+08:00",
      "event": "2026-12-15",
      "source": {
        "name": "同花顺（经证券之星）",
        "url": "https://stock.stockstar.com/KX2026121500008920.shtml"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：结合其他期限投放与银行间回购利率判断实际松紧。",
      "tags": []
    },
    {
      "id": "f4",
      "sector": "fin",
      "rank": 4,
      "lead": false,
      "org": "丰隆银行",
      "title": "日本制造业短观指数升至27",
      "fact": "据丰隆银行晨报，日本四季度制造业短观指数由24升至27，连续七季上升。非制造业指数由35升至36。",
      "why": "企业景气改善为观察日银决策提供需求侧依据。",
      "reported": "2026-12-15（丰隆银行发布日）",
      "reportedISO": "2026-12-15",
      "event": "2026年第四季度",
      "source": {
        "name": "丰隆银行",
        "url": "https://www.hlb.com.my/content/dam/hlb/my/docs/pdf/Global_Markets/daily-market-watch/2026/15-12-2026.pdf#page=1"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：若工资与服务价格没有跟进，单次景气改善对利率路径的指示有限。",
      "tags": []
    },
    {
      "id": "f5",
      "sector": "fin",
      "rank": 5,
      "lead": false,
      "org": "丰隆银行",
      "title": "美元指数升至105.93，金价跌1.43%",
      "fact": "据丰隆银行晨报，上一交易日美元指数上涨0.40%，黄金下跌1.43%至每盎司3667.30美元。",
      "why": "两者同步逆向波动，持有不同计价货币的投资者感受不同。",
      "reported": "2026-12-15（丰隆银行发布日）",
      "reportedISO": "2026-12-15",
      "event": "12月14日交易日",
      "source": {
        "name": "丰隆银行",
        "url": "https://www.hlb.com.my/content/dam/hlb/my/docs/pdf/Global_Markets/daily-market-watch/2026/15-12-2026.pdf#page=1"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：对照实际收益率和本币金价，区分汇率折算与黄金自身变化。",
      "tags": []
    },
    {
      "id": "o1",
      "sector": "opt",
      "rank": 1,
      "lead": false,
      "org": "Optics Letters",
      "title": "飞秒与皮秒混合拉曼光谱同时测量氧原子和氧分子",
      "fact": "据 Konnik 等预刊摘要，团队在最高4000 K的常压氩氧等离子体中，同时探测原子氧和分子氧，并拟合温度与两者摩尔分数比。论文编号 OL.620320。",
      "why": "时间门控抑制非共振背景，让两种组分能在相同条件下比较。",
      "reported": "2026-12-14（Optics Letters发布日）",
      "reportedISO": "2026-12-14",
      "event": null,
      "source": {
        "name": "Optics Letters",
        "url": "https://opg.optica.org/ol/upcoming.cfm"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：复现时应报告门延迟变化引起的浓度偏差。",
      "tags": []
    },
    {
      "id": "o2",
      "sector": "opt",
      "rank": 2,
      "lead": false,
      "org": "JOSA B",
      "title": "时空孤子压缩对克尔失配有多敏感",
      "fact": "据 Kong 等预刊摘要，数值研究显示，在归一化功率0.95、全程恒定失配的模型中，高保真压缩与有界呼吸的分界约为0.81%。论文编号 JOSAB.618348。",
      "why": "这一分界依赖模型条件，无法直接当作光纤制造公差。",
      "reported": "2026-12-14（JOSA B发布日）",
      "reportedISO": "2026-12-14",
      "event": null,
      "source": {
        "name": "JOSA B",
        "url": "https://opg.optica.org/josab/upcoming.cfm"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：值得再测沿程随机扰动能否激发相同的呼吸模式。",
      "tags": []
    },
    {
      "id": "o3",
      "sector": "opt",
      "rank": 3,
      "lead": false,
      "org": "Applied Optics",
      "title": "单次成像跨越纳秒和微秒两个时间尺度",
      "fact": "据预刊 AO.613247 摘要，研究者用两套扫频脉冲序列记录激光诱导前向转移。循环和频提供纳秒帧间隔，电流调制提供微秒帧间隔。",
      "why": "单次事件成像减少了多次激发之间的差异。",
      "reported": "2026-12-14（Applied Optics发布日）",
      "reportedISO": "2026-12-14",
      "event": null,
      "source": {
        "name": "Applied Optics",
        "url": "https://opg.optica.org/ao/upcoming.cfm"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：比较快慢序列时，需要校准各波长通道的响应和时间零点。",
      "tags": []
    }
  ],
  "trends": [
    {
      "title": "云扩张的现金代价",
      "basis": "甲骨文云收入增八成，提前交付也提前消耗了现金。",
      "counter": "后续回款加快可能缩短融资窗口。",
      "watch": "经营现金流与资本支出之差。",
      "refs": [
        "ai1",
        "s1"
      ]
    },
    {
      "title": "智能体如何影响购买决定",
      "basis": "Gemini 开始主动处理事务，零售商也记录到更多 AI 引流。",
      "counter": "用户可能只用模型比价，仍自行下单。",
      "watch": "同一商家的成交率、退款率与人工纠错次数。",
      "refs": [
        "ai2",
        "ai3",
        "ai5"
      ]
    },
    {
      "title": "存储厂商把钱花在哪里",
      "basis": "日本后段设厂和韩国设备验证仍在规划期，三星据报谨慎扩充晶圆产能。",
      "counter": "消费端订单恢复可能加快扩产。",
      "watch": "设备验收、正式预算及位元出货。",
      "refs": [
        "s1",
        "s2",
        "s3"
      ]
    },
    {
      "title": "测量精度取决于时间标定",
      "basis": "混合拉曼利用时间门控，转移成像用不同脉冲序列分帧。",
      "counter": "背景抑制也可能牺牲有效信号。",
      "watch": "门延迟扫描、跨帧串扰和重复测量误差。",
      "refs": [
        "o1",
        "o3"
      ]
    }
  ],
  "disclaimer": "本页“分析”栏为编者综合判断，不构成投资建议；市场有风险，决策需独立核实。"
};
