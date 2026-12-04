window.BRIEFING = {
  "date": "2026-12-05",
  "dateLabel": "2026.12.05",
  "cutoff": "04:59",
  "tzLabel": "北京时间（UTC+8）",
  "dates": [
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
      "core": "分析：共同治理原则进入公开阶段，实际影响需要由测试与责任机制检验。"
    },
    {
      "id": "semi",
      "num": "02",
      "en": "SEMICONDUCTORS",
      "name": "半导体",
      "core": "分析：美国本土芯片扩张继续推进，施工进度与可交付产能之间仍需逐项验证。"
    },
    {
      "id": "fin",
      "num": "03",
      "en": "GLOBAL MARKETS",
      "name": "世界金融市场",
      "core": "分析：非农与失业率方向分化，政策判断需要结合劳动参与和前值修订。"
    },
    {
      "id": "opt",
      "num": "04",
      "en": "ULTRAFAST OPTICS",
      "name": "超快光学",
      "core": "分析：百瓦级紫外皮秒源的效率与八小时稳定性，为评估实际加工应用提供条件。"
    }
  ],
  "signals": [
    {
      "title": "就业读数出现分化",
      "text": "分析：非农减少与前值下修偏弱，失业率下降需结合劳动供给解释。",
      "refs": [
        "f1"
      ]
    },
    {
      "title": "AI 治理开始接受落地检验",
      "text": "分析：共同原则公开后，应跟踪各机构的测试和责任安排。",
      "refs": [
        "ai1"
      ]
    },
    {
      "title": "产能扩张仍需看交付",
      "text": "分析：晶圆厂施工和激光源实验分别展示投入与技术进展，实际可用性依赖量产或应用验证。",
      "refs": [
        "s1",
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
      "org": "Ditchley Foundation",
      "title": "Dumfries House 原则强调人类对 AI 的问责",
      "fact": "据 Ditchley Foundation 公告，Dumfries House 人工智能原则于 12 月 4 日发布，强调人类问责、前沿研发审慎和公平分配收益与负担。Google DeepMind、OpenAI、Anthropic 等机构代表参与了相关活动。",
      "why": "共同原则能否落实，取决于开发与部署环节的责任安排。",
      "reported": "2026-12-04（英国公告发布日，未标钟点）",
      "reportedISO": "2026-12-04",
      "event": null,
      "source": {
        "name": "Ditchley Foundation",
        "url": "https://www.ditchley.com/news/ditchley-launches-the-dumfries-house-principles-on-ai"
      },
      "moreSources": [],
      "image": null,
      "opinions": [
        {
          "who": "John Lazar（英国皇家工程院院长）",
          "when": "2026-12-04（公告日期）",
          "quote": "需要把这些原则转化为负责任的实践，并明确系统整个生命周期中各阶段的责任。",
          "url": "https://www.ditchley.com/news/ditchley-launches-the-dumfries-house-principles-on-ai"
        }
      ],
      "analysis": "分析：观察签署方是否公布系统测试、持续监测和事故干预的具体机制。",
      "tags": []
    },
    {
      "id": "s1",
      "sector": "semi",
      "rank": 1,
      "org": "美联社",
      "title": "台积电亚利桑那扩张进入第五阶段施工",
      "fact": "据美联社报道，台积电亚利桑那园区开始第五阶段建设，特朗普计划出席当地活动并强调人工智能相关就业。报道列举 Nvidia、Apple、AMD 等为其美国设施的客户。",
      "why": "制造业投资要经过施工、设备和客户认证，才能转化为可用产能。",
      "reported": "2026-12-04 13:01（原报道 05:01 UTC，页面持续更新）",
      "reportedISO": "2026-12-04T13:01+08:00",
      "event": null,
      "source": {
        "name": "美联社",
        "url": "https://apnews.com/article/trump-tsmc-arizona-jensen-huang-nvidia-66ca03be56e2b6c5606e1bb82b4d3b06"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：关注新阶段的量产时间与客户验证，建设启动尚不足以量化短期供给增量。",
      "tags": [
        "AI × 半导体"
      ]
    },
    {
      "id": "f1",
      "sector": "fin",
      "rank": 1,
      "org": "美国劳工统计局",
      "title": "美国 11 月非农减 6000，前值合计下修",
      "fact": "美国劳工统计局发布，11 月非农就业减少 6000 人，失业率从 4.1% 降至 4.0%；9 月与 10 月就业合计下修 7.8 万人。平均时薪环比增长 0.2%、同比增长 3.0%。",
      "why": "就业、劳动力供给和工资提供不同信息，共同影响政策预期。",
      "reported": "2026-12-04 21:30（原发布 08:30 EST）",
      "reportedISO": "2026-12-04T21:30+08:00",
      "event": null,
      "source": {
        "name": "美国劳工统计局",
        "url": "https://www.bls.gov/news.release/empsit.nr0.htm"
      },
      "moreSources": [
        {
          "name": "Reuters（经 MarketScreener）",
          "url": "https://uk.marketscreener.com/news/us-economy-unexpectedly-shed-jobs-in-november-unemployment-rate-falls-to-4-0-ce7851d2dd88f225"
        }
      ],
      "image": null,
      "opinions": [],
      "analysis": "分析：弱非农与失业率下降并存，观察劳动参与率、后续修订及利率反应，单月结果不足以判断趋势反转。",
      "tags": []
    },
    {
      "id": "o1",
      "sector": "opt",
      "rank": 1,
      "org": "Optics Letters",
      "title": "355 纳米皮秒激光输出达到 115.1 瓦",
      "fact": "据 Optics Letters 预发表摘要，研究团队经 LBO 晶体级联倍频与和频，实现 355 nm、115.1 W 紫外输出，基频到紫外效率为 62.7%，脉宽为 11.8 ps。报告的八小时功率均方根波动为 1.35%。",
      "why": "短脉冲紫外源的应用取决于效率、光束质量及长时运行的共同表现。",
      "reported": "2026-12-04（Optica 预发表日，未标时区与钟点）",
      "reportedISO": "2026-12-04",
      "event": null,
      "source": {
        "name": "Optics Letters",
        "url": "https://opg.optica.org/ol/upcoming.cfm"
      },
      "moreSources": [],
      "image": null,
      "opinions": [],
      "analysis": "分析：摘要显示百瓦级运行条件，进一步评估加工价值需要材料实验、热负载及独立重复测量。",
      "tags": []
    }
  ],
  "trends": [
    {
      "title": "就业与政策预期的分歧",
      "basis": "非农下降，失业率下行，前值合计下修。",
      "counter": "后续修订或就业反弹可能削弱单月信号。",
      "watch": "观察劳动参与率、就业修订和短端利率。",
      "refs": [
        "f1"
      ]
    },
    {
      "title": "AI 原则走向机构实践",
      "basis": "新原则提出人类问责与前沿审慎。",
      "counter": "缺少公开实施计划时，承诺的影响可能有限。",
      "watch": "观察公开测试、持续监测和干预职责。",
      "refs": [
        "ai1"
      ]
    },
    {
      "title": "制造投资向实际供给转化",
      "basis": "台积电推进亚利桑那园区新阶段。",
      "counter": "设备或认证进度变化可能延长建设到交付的周期。",
      "watch": "关注量产里程碑与客户认证。",
      "refs": [
        "s1"
      ]
    },
    {
      "title": "高功率紫外短脉冲的应用验证",
      "basis": "研究摘要报告百瓦级输出与八小时稳定性。",
      "counter": "实际加工环境可能增加热漂移和维护负担。",
      "watch": "跟踪材料实验、可靠性和独立复现。",
      "refs": [
        "o1"
      ]
    }
  ],
  "disclaimer": "分析为编者判断，仅供信息参考，不构成投资建议。"
};
