window.BRIEFING = {
  "date": "2026-12-23",
  "dateLabel": "2026.12.23",
  "cutoff": "08:02",
  "tzLabel": "北京时间（UTC+8）",
  "dates": [
    "2026-12-23",
    "2026-12-22",
    "2026-12-21",
    "2026-12-18",
    "2026-12-17",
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
      "core": "分析：输出长度可能比输入缓存更影响总成本。"
    },
    {
      "id": "semi",
      "num": "02",
      "en": "SEMICONDUCTORS",
      "name": "半导体",
      "core": "分析：盟友对设备限制的异议增加了执行范围的不确定性。"
    },
    {
      "id": "fin",
      "num": "03",
      "en": "GLOBAL MARKETS",
      "name": "世界金融市场",
      "core": "分析：半导体板块承压，道指接近平收。"
    },
    {
      "id": "opt",
      "num": "04",
      "en": "ULTRAFAST OPTICS",
      "name": "超快光学",
      "core": "分析：界面结构可能影响超快激光损伤的起始位置。"
    }
  ],
  "disclaimer": "本页“分析”栏为编者综合判断，不构成投资建议；市场有风险，决策需独立核实。",
  "signals": [
    {
      "title": "模型定价",
      "text": "分析：输出长度可能比输入缓存更影响总成本。",
      "refs": [
        "ai1"
      ]
    },
    {
      "title": "出口管制",
      "text": "分析：盟友对设备限制的异议增加了执行范围的不确定性。",
      "refs": [
        "s1"
      ]
    },
    {
      "title": "美股",
      "text": "分析：半导体板块承压，道指接近平收。",
      "refs": [
        "f1"
      ]
    }
  ],
  "trends": [
    {
      "title": "模型定价",
      "basis": "月之暗面宣布将分批向 Kimi Work、Kimi Code、网页和移动端用户开放新模型。公布的 API 每百万 token 价格为输入2元、输出8元、缓存命中输入0.04元。",
      "counter": "若任务以重复长输入和短回答为主，缓存仍能显著降低单次成本。",
      "watch": "实际缓存命中率、输出长度与每次成功任务的账单",
      "refs": [
        "ai1"
      ]
    },
    {
      "title": "出口管制",
      "basis": "美联社报道，继参议院表决后，美国众议院于当地时间周一通过涉及芯片及制造设备出口的法案。欧盟和荷兰对新限制提出异议。据新浪财经，众议院表决为331票赞成、0票反对。",
      "counter": "若最终规则对产品范围作出明确豁免，部分设备商的订单风险可能下降。",
      "watch": "正式文本、荷兰许可政策和设备商订单指引",
      "refs": [
        "s1"
      ]
    },
    {
      "title": "美股",
      "basis": "美股周二收盘，纳指报24745.98点，标普500跌0.42%至7318.07点，道指跌0.04%至49781.23点。据新浪财经，费城半导体指数跌逾4%，英伟达跌逾4%。",
      "counter": "若后续盈利预期稳定，单日价差可能收窄。",
      "watch": "半导体指数相对纳指表现及分析师盈利预测调整",
      "refs": [
        "f1"
      ]
    }
  ],
  "news": [
    {
      "id": "ai1",
      "sector": "ai",
      "rank": 1,
      "lead": true,
      "org": "财联社",
      "title": "Kimi K3.2 Flash 发布，缓存命中输入费为常规输入的2%",
      "fact": "月之暗面宣布将分批向 Kimi Work、Kimi Code、网页和移动端用户开放新模型。公布的 API 每百万 token 价格为输入2元、输出8元、缓存命中输入0.04元。",
      "why": "重复使用长文档的任务有机会降低输入费用。",
      "reported": "2026-12-22 10:11",
      "reportedISO": "2026-12-22T10:11+08:00",
      "event": "12月22日",
      "source": {
        "name": "财联社",
        "url": "https://www.cls.cn/detail/2568503"
      },
      "moreSources": [
        {
          "name": "新浪科技",
          "url": "https://finance.sina.com.cn/tech/shenji/2026-12-22/doc-inkeypka1858539.shtml"
        }
      ],
      "image": null,
      "opinions": [],
      "analysis": "分析：若输入100万 token，其中80%命中缓存，输入费为0.432元。另生成10万 token 就需0.8元，输出已占总费用近三分之二。",
      "tags": [
        "模型定价"
      ]
    },
    {
      "id": "s1",
      "sector": "semi",
      "rank": 1,
      "lead": false,
      "org": "美联社",
      "title": "美国众议院通过芯片出口管制法案，欧盟与荷兰提出异议",
      "fact": "美联社报道，继参议院表决后，美国众议院于当地时间周一通过涉及芯片及制造设备出口的法案。欧盟和荷兰对新限制提出异议。据新浪财经，众议院表决为331票赞成、0票反对。",
      "why": "设备商需要同时跟踪美国规则与所在国许可制度。",
      "reported": "2026-12-22 16:46",
      "reportedISO": "2026-12-22T16:46+08:00",
      "event": "美国当地12月21日",
      "source": {
        "name": "美联社",
        "url": "https://apnews.com/article/ba1fe950c5155986810fb0067e1c94e3"
      },
      "moreSources": [
        {
          "name": "新浪财经",
          "url": "https://finance.sina.com.cn/stock/usstock/c/2026-12-23/doc-inkfafsx6871774.shtml"
        }
      ],
      "image": null,
      "opinions": [],
      "analysis": "分析：两院通过后，仍需核对签署状态、生效日期和具体适用范围。",
      "tags": [
        "出口管制"
      ]
    },
    {
      "id": "f1",
      "sector": "fin",
      "rank": 1,
      "lead": false,
      "org": "第一财经",
      "title": "纳指跌1.08%，费城半导体指数跌逾4%",
      "fact": "美股周二收盘，纳指报24745.98点，标普500跌0.42%至7318.07点，道指跌0.04%至49781.23点。据新浪财经，费城半导体指数跌逾4%，英伟达跌逾4%。",
      "why": "芯片股回撤明显大于主要股指。",
      "reported": "2026-12-23 05:10",
      "reportedISO": "2026-12-23T05:10+08:00",
      "event": "美国当地12月22日",
      "source": {
        "name": "第一财经",
        "url": "https://www.yicai.com/news/103502319.html"
      },
      "moreSources": [
        {
          "name": "新浪财经",
          "url": "https://finance.sina.com.cn/stock/usstock/c/2026-12-23/doc-inkfafsx6871774.shtml"
        }
      ],
      "image": null,
      "opinions": [
        {
          "who": "标普全球评级（评英伟达，新浪财经转述）",
          "when": "美国当地12月22日",
          "quote": "潜在的出口管制违规行为及持续进行的调查带来了下行信用风险",
          "url": "https://finance.sina.com.cn/stock/usstock/c/2026-12-23/doc-inkfafsx6871774.shtml"
        }
      ],
      "analysis": "分析：同一交易日还出现信用评级调整，仅凭收盘价无法分离出口政策和公司事件各自的影响。",
      "tags": [
        "美股"
      ]
    },
    {
      "id": "o1",
      "sector": "opt",
      "rank": 1,
      "lead": false,
      "org": "arXiv 预印本",
      "title": "研究回顾｜超快激光如何在多层光学膜界面形成吸收层",
      "fact": "Gruzdev 等提出，激光激发的自由载流子扩散并引起电荷分离，形成局部电场。结合 Franz–Keldysh 效应，原先的界面可能转变为数纳米厚的吸收层。作者以平底损伤坑等现象说明单靠孤立缺陷难以解释全部损伤行为。",
      "why": "该模型把界面附近的瞬态吸收纳入高功率激光镀膜损伤分析。",
      "reported": "2026-12-19 06:28",
      "reportedISO": "2026-12-19T06:28+08:00",
      "event": "12月19日提交",
      "source": {
        "name": "arXiv 预印本",
        "url": "https://arxiv.org/abs/2612.31718"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：可在控制驻波场分布和缺陷密度后，对比渐变与突变界面的损伤阈值，检验模型能否预测坑底深度。",
      "tags": [
        "激光损伤"
      ]
    }
  ]
};