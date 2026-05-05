import { 
  TrendingUp, Globe, BarChart, Cpu, Camera, FileText, Users, Layers, Award
} from 'lucide-react';
import React from 'react';

export const internshipDetails = {
  morfish: {
    title: "上海墨鱼旅行社",
    role: "海外新媒体内容运营",
    period: "2026.01 - 2026.04",
    tags: ["海外增长", "AI 素材生产", "Meta 广告复盘"],
    cover: "https://i.postimg.cc/kgrfVR59/morfish-cover.jpg",
    gallery: [
      { type: "image", src: "https://i.postimg.cc/X7Bs7k4m/morfish-1.jpg" },
      { type: "video", src: "https://res.cloudinary.com/dzoe1ukyu/video/upload/1907_1777881575_rh9dvd.mp4", poster: "https://res.cloudinary.com/dzoe1ukyu/video/upload/1907_1777881575_rh9dvd.jpg" },
      { type: "image", src: "https://i.postimg.cc/X7Bs7k4T/morfish-3.jpg" }
    ],
    description: "负责 meetpanda 出海项目的海外内容运营，围绕 Facebook、Instagram、TikTok 等平台进行短视频策划、拍摄、剪辑与数据复盘，推动主账号增长至 4.9w+，副账号突破 9k+，并结合 Meta 后台数据进行广告素材优化。",
    achievements: [
      { icon: <TrendingUp size={18} />, label: "海外账号增长", text: "助推主账号粉丝增长至 4.9w+，副账号突破 9k+，在账号初期发布的视频总播放量突破200万，多个视频获得2w+点赞，显著提升品牌曝光度和用户互动。" },
      { icon: <Globe size={18} />, label: "跨平台内容运营", text: "围绕外国用户的中国旅行需求，策划景点体验、城市生活等短视频内容。" },
      { icon: <BarChart size={18} />, label: "广告数据复盘", text: "基于 Meta 后台追踪广告花费、覆盖人数与展示次数，结合素材表现进行内容迭代。" },
      { icon: <Cpu size={18} />, label: "AI 素材生产", text: "使用 Coze、SD、Sora 等 AI 工具辅助脚本与背景音乐生产，提升效率。" }
    ]
  },
  xinmin: {
    title: "新民晚报社",
    role: "内容运营与文案创作",
    period: "2025.08 - 2025.12",
    tags: ["外国人采访", "城市内容采写", "百万级传播", "国际媒体转载"],
    cover: "https://i.postimg.cc/4xXzc6p1/Wechat-IMG1890.jpg",
    gallery: [
      "https://i.postimg.cc/CKZF12r1/18911777868781-pic-hd.jpg",
      "https://i.postimg.cc/Wz7VCctj/19021777871285-pic-hd.jpg",
      "https://i.postimg.cc/90B2KH0v/19011777871269-pic-hd.jpg"
    ],
    description: "负责“上海滩上洋掌柜”视频号及小红书账号运营，围绕在沪外国人的生活体验、创业故事与城市观察进行选题策划、采访拍摄、新闻采写与视觉包装。推动多篇稿件全网高传播与海外媒体二次转载。",
    achievements: [
      { icon: <Camera size={18} />, label: "外国人采访与内容策划", text: "围绕外国人在上海的生活展开采访，负责选题构思、现场拍摄协助。" },
      { icon: <FileText size={18} />, label: "新闻采写与平台运营", text: "负责账号内容运营，完成稿件撰写、标题优化、短视频包装与平台适配。" },
      { icon: <TrendingUp size={18} />, label: "全网传播表现", text: "多篇稿件实现百万级阅读与广泛转发，增强栏目在受众中的辨识度。" },
      { icon: <Globe size={18} />, label: "国际媒体转载", text: "部分内容被《北欧时报》等国际媒体转载，展现了跨文化传播的转化能力。" }
    ]
  },
  smg: {
    title: "上海广播电视台",
    role: "国际传播新媒体运营",
    period: "2025.05 - 2025.08",
    tags: ["国际传播", "英文文案", "外采拍摄", "跨文化采访"],
    cover: "https://i.postimg.cc/5yzffKgS/tu-pian3.png",
    gallery: [
      "https://i.postimg.cc/ncXgXSy3/Wechat-IMG1911.jpg",
      "https://i.postimg.cc/j5W3DL1F/Wechat-IMG1912.jpg",
      "https://i.postimg.cc/MHBzz35f/tu-pian1.png"
    ],
    description: "参与上海广播电视台国际传播视频 IP「魔都EYES」的新媒体运营，围绕上海城市热点、文化现场与国际化生活方式进行选题挖掘、外采拍摄与英文文案撰写。",
    achievements: [
      { icon: <Camera size={18} />, label: "外采拍摄与短视频制作", text: "参与上海本地热点选题外采，协助完成短视频拍摄、剪辑及后期包装。" },
      { icon: <FileText size={18} />, label: "英文文案撰写", text: "为系列视频撰写英文文案，结合海外受众习惯调整表达方式，提升传播效果。" },
      { icon: <Users size={18} />, label: "跨文化采访协调", text: "协助记者与外国受访者进行采访前沟通和协调，减少文化差异对内容传达的影响。" },
      { icon: <TrendingUp size={18} />, label: "热点选题与传播策略", text: "关注城市热点，结合平台内容特征提炼更具传播力的视频选题。" }
    ]
  }
};

export const projectDetails = {
  dewu: {
    title: "得物 · 内容产品调研",
    role: "社区发展部｜内容产品调研",
    period: "内容产品 / AI运营 / 社区增长",
    tags: ["内容产品调研", "AI工作流", "精准推送", "用户激励"],
    highlight: "从内容运营工作流切入，观察平台如何通过标签体系、用户圈选和 AI 工具提升内容分发效率。",
    flow: [
      "内容运营工作流",
      "AI 标签纠偏",
      "用户圈选",
      "精准推送",
      "活动复盘"
    ],
    framework: {
      objective: {
        title: "调研目标",
        text: "从得物社区内容运营工作流切入，拆解平台如何通过活动策划、内容标签、用户圈选和数据复盘提升社区活跃度，并进一步思考 AI 在内容分发链路中的优化空间。"
      },
      layers: [
        {
          stage: "01",
          title: "内容运营链路",
          subtitle: "内容从哪里来",
          points: ["活动策划", "UGC 投稿", "内容回捞", "数据复盘"]
        },
        {
          stage: "02",
          title: "AI 介入节点",
          subtitle: "AI 如何提高效率",
          points: ["标签纠偏", "内容分类", "关键词识别", "兴趣匹配"]
        },
        {
          stage: "03",
          title: "用户圈选机制",
          subtitle: "内容推给谁",
          points: ["行为圈选", "标签圈选", "地域圈选", "通知召回"]
        },
        {
          stage: "04",
          title: "精准推送策略",
          subtitle: "如何提升转化",
          points: ["活动触达", "兴趣召回", "分层推送", "转化复盘"]
        }
      ],
      conclusion: {
        title: "产品思考",
        text: "AI 在内容社区中的价值，不只是替代人工生产内容，而是提升平台对内容、用户 and 场景的理解能力，让运营动作从经验驱动转向数据与模型共同驱动。"
      }
    },
    description: "围绕得物社区内容生态展开 product 调研，重点分析平台在活动策划、用户激励、社群运营、内容标签、精准推送和数据复盘等环节的运营逻辑，并进一步思考 AI 如何优化流程。",
    metrics: [
      { value: "1500+", label: "日均标签纠偏参考量" },
      { value: "3k+", label: "单场活动投稿参考" },
      { value: "30%", label: "活动曝光提升思考" }
    ],
    sections: [
      { title: "AI 参与内容回捞与标签纠偏", text: "调研发现，AI 可以辅助识别内容标签误判、修正分类偏差，并提升内容回捞和标签管理效率。" },
      { title: "用户圈选与精准推送机制", text: "分析行为圈选、标签圈选和关键词圈选的使用场景，识别潜在兴趣人群并精准推送。" }
    ]
  },
  songzan: {
    title: "松赞 × 路虎「朝圣之路」",
    role: "品牌顾问助理",
    period: "2025.03 - 2025.06",
    tags: ["品牌跨界", "高端旅行", "宣发计划", "项目协同"],
    highlight: "参与高端旅行品牌与豪华汽车品牌的跨界合作项目，理解品牌调性、内容表达与项目执行之间的关系。",
    cover: "https://i.postimg.cc/ZqFGxBYf/19141777887551-pic-hd.jpg",
    gallery: [
      "https://i.postimg.cc/TY05FQ7D/Wechat-IMG1913.png",
      "https://i.postimg.cc/J7qwSdJs/Wechat-IMG1919.png"
    ],
    flow: [
      "品牌调性理解",
      "传播要点梳理",
      "创意支持",
      "多方沟通",
      "节点落地"
    ],
    description: "协助品牌顾问推进松赞 × 路虎「朝圣之路」项目，围绕旅行线路合作与新车发布需求，参与宣发计划制定、传播要点梳理和创意支持工作。理解高端品牌合作中，如何将产品卖点转化为可传播的内容表达。",
    metrics: [
      { value: "跨界", label: "品牌合作类型" },
      { value: "多方", label: "团队协同对象" },
      { value: "宣发", label: "传播支持重点" }
    ],
    sections: [
      { title: "品牌调性与项目理解", text: "项目需要在传播中同时保留高端、自然、人文和越野探索等品牌关键词。" },
      { title: "宣发计划与多媒体传播要点", text: "协助整理相关的宣发计划，参与提炼项目亮点、传播主题和内容方向。" }
    ]
  },
  quantumCity: {
    title: "量子城市 & 复兴岛大赛",
    role: "小组负责人",
    period: "2025.06 - 2025.10",
    tags: ["城市规划", "IP设计", "中外团队", "展览落地"],
    highlight: "运用生成式 AI 技术制作项目视频，代表同济大学联合跨国团队完成创意策划方案并实现落地。",
    cover: "https://res.cloudinary.com/dzoe1ukyu/video/upload/IMG_9653_lkl09z.jpg",
    coverType: "video",
    videoSrc: "https://res.cloudinary.com/dzoe1ukyu/video/upload/IMG_9653_lkl09z.mp4",
    gallery: [
      "https://i.postimg.cc/mZX4t5rQ/jie-ping2026-05-04-18-50-41.png",
      "https://i.postimg.cc/rwW2ZyNg/jie-ping2026-05-04-18-51-36.png",
      "https://i.postimg.cc/NG64D5SY/tu-pian1.png",
      "https://i.postimg.cc/6q4LdpDb/IMG-4964.jpg"
    ],
    description: "作为负责人代表同济大学联合加泰罗尼亚理工大学团队，提出上海复兴岛创意策划方案，涵盖 IP 设计和广告设计，该方案荣获“设计创想启程奖”及“复赛卓越奖”。",
    metrics: [
      { value: "中外", label: "联合团队" },
      { value: "AI设计", label: "创意与技术结合" },
      { value: "展览", label: "方案落地展示" }
    ],
    sections: [
      { title: "AI 生成视频与视觉创意", text: "在创意策划中，运用生成式 AI 技术制作项目视频，显著提升了视觉效果的创意性与吸引力，成功吸引了国际评审和观众的关注。" },
      { title: "跨国协作与方案落地", text: "该方案在 2025 上海城市空间艺术季展览成功落地，体现了创意策划的前瞻性和 AI 技术的实际应用，展示了团队在跨国合作中的协作能力与创意执行力。" },
      { title: "后续成果与国家级报告", text: "项目后续成果还包括与团队共同产出的国家级报告，深入分析了量子城市与复兴岛的规划与技术实施方案，为相关领域的政策制定提供了数据支持和理论依据，进一步推动了该领域的技术应用和发展。" }
    ]
  },
  adCompetition: {
    title: "第十五届大广赛",
    role: "项目负责人",
    period: "2023.05 - 2023.09",
    tags: ["创意策划", "青年表达", "全国二等奖"],
    highlight: "以年轻化表达完成品牌推广方案与视频广告创作，获全国二等奖及全国优秀奖。",
    cover: "https://i.postimg.cc/FsnDdwwk/jie-ping2026-05-04-19-18-39.png",
    gallery: [
      "https://i.postimg.cc/XNtgn955/jie-ping2026-05-04-19-19-23.png",
      "https://i.postimg.cc/sXq5DRvH/jie-ping2026-05-04-19-19-30.png",
      "https://i.postimg.cc/wBFt3Ybn/jie-ping2026-05-04-19-19-38.png",
      "https://i.postimg.cc/CMnjrd2L/jie-ping2026-05-04-19-19-57.png"
    ],
    description: "策划《摊·玩》创意推广案，以“创意市集 + 青年共创”为核心表达，获得全国二等奖。体现内容创意、用户洞察与传播能力。",
    metrics: [
      { value: "全国", label: "二等奖" },
      { value: "优秀奖", label: "视频广告" },
      { value: "青年", label: "内容表达" }
    ],
    sections: [
      { title: "创意推广方案", text: "围绕青年兴趣场景，将创意市集、社交分享与品牌传播结合完成方案。" }
    ]
  },
  innovation: {
    title: "大学生创新创业项目",
    role: "项目负责人",
    period: "2021.05 - 2022.10",
    tags: ["田野调研", "问卷分析", "市场调研"],
    highlight: "获得省级重点项目并优秀结项，完成大规模调研并分析结果，建立了用户研究基础。",
    cover: "https://i.postimg.cc/wxN41DNM/Wechat-IMG1923.jpg",
    description: "获得省级重点项目并优秀结项。作为负责人带领团队深入3省8市开展田野调研，回收并分析1500+份问卷，相关成果成功发表于省刊，建立了扎实的用户研究与市场调研基础。",
    metrics: [
      { value: "3省8市", label: "田野调研" },
      { value: "1500+", label: "问卷分析" },
      { value: "省刊", label: "成果发表" }
    ],
    sections: [
      { title: "田野调查与样本收集", text: "开展跨地区实地调研，完成问卷设计、样本收集和基础数据整理。" },
      { title: "数据分析与成果输出", text: "基于问卷和访谈资料进行深度分析总结，形成调研报告，并发表于省刊，提升了数据归纳和表达能力。" }
    ]
  }
};

export const espfData = [
  {
    id: "01",
    title: "Endless Searching For Passion",
    cnTitle: "无休止地寻找激情",
    desc: "我相信热爱是一种持续的寻找。它让我在创作与表达中不断靠近那些让我真正心动的事物。",
    img: "https://i.postimg.cc/d33KPBny/Wechat-IMG1926.jpg",
    tag: "Passion"
  },
  {
    id: "02",
    title: "Exist Simply For Perspective",
    cnTitle: "活着只是为了从另一个视角体验",
    desc: "我对世界保持好奇，愿意从不同的视角去看待事物，重新审视那些我们日常忽略的细节。",
    img: "https://i.postimg.cc/2y7TGRnq/Wechat-IMG1934.jpg",
    tag: "Perspective"
  },
  {
    id: "03",
    title: "Enthusiasm Shines Forth Positively",
    cnTitle: "热情散发出积极的光芒",
    desc: "我相信，真正的热情不会掩藏，它会散发出积极的光芒，让所有人都感受到它的存在。",
    img: "https://i.postimg.cc/4xDtY29R/Wechat-IMG1929.jpg",
    tag: "Positivity"
  },
  {
    id: "04",
    title: "Energetic Souls Fuel Parties",
    cnTitle: "活力四射的灵魂点燃派对",
    desc: "活力和能量是我和周围人交流、分享和创造的核心。我愿意带着这样的能量去点燃每一场派对。",
    img: "https://i.postimg.cc/bvRJqm0H/Wechat-IMG1927.jpg",
    tag: "Energy"
  }
];
