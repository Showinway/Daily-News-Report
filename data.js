window.BRIEFING = {
  "date": "2026-12-22",
  "dateLabel": "2026.12.22",
  "cutoff": "08:36",
  "tzLabel": "北京时间（UTC+8）",
  "dates": [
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
      "core": "分析：模型访问权可能成为企业单独采购的服务。"
    },
    {
      "id": "semi",
      "num": "02",
      "en": "SEMICONDUCTORS",
      "name": "半导体",
      "core": "分析：设备出口规则的执行效果取决于盟友协调。"
    },
    {
      "id": "fin",
      "num": "03",
      "en": "GLOBAL MARKETS",
      "name": "世界金融市场",
      "core": "分析：欧美主要股指同日上涨，涨幅存在差异。"
    },
    {
      "id": "opt",
      "num": "04",
      "en": "ULTRAFAST OPTICS",
      "name": "超快光学",
      "core": "分析：表面形貌可能改变超快声学测量的有效探测范围。"
    }
  ],
  "disclaimer": "本页“分析”栏为编者综合判断，不构成投资建议；市场有风险，决策需独立核实。",
  "signals": [
    {
      "title": "模型授权",
      "text": "分析：模型访问权可能成为企业单独采购的服务。",
      "refs": [
        "ai1"
      ]
    },
    {
      "title": "出口管制",
      "text": "分析：设备出口规则的执行效果取决于盟友协调。",
      "refs": [
        "s1"
      ]
    },
    {
      "title": "贷款定价",
      "text": "分析：LPR 持平与新增企业贷款利率下行可以同时发生。",
      "refs": [
        "f2"
      ]
    }
  ],
  "trends": [
    {
      "title": "模型授权",
      "basis": "据 Axios 援引知情人士报道，OpenAI 正推出 Voyager 计划，包含尚未向公众和普通订阅用户开放的 GPT-Ada。报道还称，OpenAI 与 Anthropic 都曾向潜在伙伴提出付费访问未公开模型的方案。具体成交情况未获确认。",
      "counter": "若模型很快普及，提前访问的价值会下降。",
      "watch": "正式开放时间与合同中的使用限制",
      "refs": [
        "ai1"
      ]
    },
    {
      "title": "出口管制",
      "basis": "据美联社报道，美国参议院于当地时间周日凌晨无异议通过三项法案，涉及先进 AI 芯片和半导体制造设备出口。其中 MATCH 法案要求联邦机构加强与盟友的协调。报道当时众议院仍有后续程序。",
      "counter": "两院文本调整或实施延后可能改变影响范围。",
      "watch": "最终文本、实施日期及设备清单",
      "refs": [
        "s1"
      ]
    },
    {
      "title": "贷款定价",
      "basis": "全国银行间同业拆借中心公布，1年期贷款市场报价利率为3%，5年期以上为3.5%。据中新社报道，11月企业新发放本外币贷款加权平均利率约2.9%，同比低约20个基点。",
      "counter": "若银行负债成本回升，贷款定价下调空间可能收窄。",
      "watch": "新增贷款加权平均利率与银行负债成本",
      "refs": [
        "f2"
      ]
    }
  ],
  "news": [
    {
      "id": "ai1",
      "sector": "ai",
      "rank": 1,
      "lead": true,
      "org": "Axios",
      "title": "OpenAI 拟通过 Voyager 提供 GPT-Ada 访问权",
      "fact": "据 Axios 援引知情人士报道，OpenAI 正推出 Voyager 计划，包含尚未向公众和普通订阅用户开放的 GPT-Ada。报道还称，OpenAI 与 Anthropic 都曾向潜在伙伴提出付费访问未公开模型的方案。具体成交情况未获确认。",
      "why": "企业能否提前试用模型，可能取决于合作协议。",
      "reported": "2026-12-21 21:45",
      "reportedISO": "2026-12-21T21:45+08:00",
      "event": null,
      "source": {
        "name": "Axios",
        "url": "https://www.axios.com/2026/12/21/scoop-openai-anthropic-deals-unreleased-models"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：评估提前访问的价值，需要比较独享期长度、生产部署权限与最低支出。",
      "tags": [
        "模型授权"
      ]
    },
    {
      "id": "s1",
      "sector": "semi",
      "rank": 1,
      "lead": false,
      "org": "美联社",
      "title": "美国参议院通过三项出口管制法案",
      "fact": "据美联社报道，美国参议院于当地时间周日凌晨无异议通过三项法案，涉及先进 AI 芯片和半导体制造设备出口。其中 MATCH 法案要求联邦机构加强与盟友的协调。报道当时众议院仍有后续程序。",
      "why": "设备供应商需要关注不同国家的许可范围。",
      "reported": "2026-12-21 03:46",
      "reportedISO": "2026-12-21T03:46+08:00",
      "event": "美国当地12月20日",
      "source": {
        "name": "美联社",
        "url": "https://apnews.com/article/154d0d0aa1d72b540fdd49ca5e1e7cac"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：参议院通过只是立法进展，不能据此认定新的限制已经生效。",
      "tags": [
        "出口管制"
      ]
    },
    {
      "id": "f1",
      "sector": "fin",
      "rank": 1,
      "lead": false,
      "org": "东方财富 Choice",
      "title": "美股三大指数收涨，纳指收于25017点",
      "fact": "据东方财富收盘汇总，道指上涨0.45%至49799.83点，标普500上涨0.66%至7349.16点，纳指上涨0.52%至25017.28点。欧洲方面，德国 DAX 上涨1.26%，法国 CAC 40 上涨0.82%。",
      "why": "欧美主要股指同日上涨，涨幅存在差异。",
      "reported": "2026-12-22 05:15",
      "reportedISO": "2026-12-22T05:15+08:00",
      "event": "当地12月21日收盘",
      "source": {
        "name": "东方财富 Choice",
        "url": "https://finance.eastmoney.com/a/202612223960607037.html"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：单日指数表现无法说明上涨是否普遍，可结合等权指数和上涨家数判断。",
      "tags": [
        "全球市场"
      ]
    },
    {
      "id": "o1",
      "sector": "opt",
      "rank": 1,
      "lead": false,
      "org": "arXiv 预印本",
      "title": "研究回顾｜二氧化钒薄膜中观测到长寿命布里渊振荡",
      "fact": "据预印本，研究团队在二氧化钒薄膜中激发纵向声脉冲，用高次谐波产生的多波长极紫外超快探针跟踪反射率。尽管吸收长度较短，振荡仍具有较大振幅和较长寿命。模拟将其归因于表面结构尺度与探测波长相近。",
      "why": "表面形貌可能改变超快声学测量的有效探测范围。",
      "reported": "2026-12-18 13:15",
      "reportedISO": "2026-12-18T13:15+08:00",
      "event": "12月18日提交",
      "source": {
        "name": "arXiv 预印本",
        "url": "https://arxiv.org/abs/2612.30052"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：可对比膜厚相同而粗糙度不同的样品，区分形貌效应与声学衰减。",
      "tags": [
        "超快声学"
      ]
    },
    {
      "id": "f2",
      "sector": "fin",
      "rank": 2,
      "lead": false,
      "org": "中国新闻网",
      "title": "12月 LPR 持平，两个期限连续19个月未变",
      "fact": "全国银行间同业拆借中心公布，1年期贷款市场报价利率为3%，5年期以上为3.5%。据中新社报道，11月企业新发放本外币贷款加权平均利率约2.9%，同比低约20个基点。",
      "why": "基准报价稳定期间，企业实际贷款成本仍可能下降。",
      "reported": "2026-12-21 19:07",
      "reportedISO": "2026-12-21T19:07+08:00",
      "event": "12月21日公布",
      "source": {
        "name": "中国新闻网",
        "url": "https://www.chinanews.com.cn/cj/2026/12-21/10752459.shtml"
      },
      "moreSources": [
        {
          "name": "中国证券报（中国经济网转载）",
          "url": "https://finance.ce.cn/bank12/scroll/202612/t20261222_3337484.shtml"
        }
      ],
      "image": null,
      "opinions": [
        {
          "who": "庞溟（中国首席经济学家论坛成员）",
          "when": "12月21日",
          "quote": "尽管年内LPR未作调整，但实体经济融资成本依然保持在较低水平。",
          "url": "https://www.chinanews.com.cn/cj/2026/12-21/10752459.shtml"
        }
      ],
      "analysis": "分析：比较不同月份的贷款成本，还需考虑期限和借款人结构变化。",
      "tags": [
        "贷款定价"
      ]
    }
  ]
};