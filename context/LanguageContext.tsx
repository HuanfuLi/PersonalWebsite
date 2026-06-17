'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

type Language = 'en' | 'zh'

interface LanguageContextType {
  language: Language
  toggleLanguage: () => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Sidebar
    'name': 'Huanfu LI',
    'title': 'Local-First AI Systems Engineer',
    'about': 'About',
    'experience': 'Experience',
    'projects': 'Projects',
    'skills': 'Skills',
    'techVision': 'Technical Vision',
    'downloadResume': 'Download PDF Resume',

    // Hero
    'heroGreeting': 'Hello, I am Huanfu Li',
    'heroSubtitle': 'I build local-first AI systems that turn LLMs into reliable products: XR clients, desktop companions, learning engines, and policy simulations.',
    'learnMore': 'Learn More',

    // About
    'professionalBackground': 'Professional Background',
    'aboutProfessional1': 'My work focuses on local-first AI systems that turn LLM capabilities into inspectable products: XR clients, desktop companions, learning engines, and simulation platforms.',
    'aboutProfessional2': 'Across recent projects, I have built Vercel Edge proxies, Electron/Python sidecars, Capacitor mobile apps, SQLite-backed persistence, multi-provider LLM gateways, and deterministic simulation engines.',
    'aboutProfessional3': 'I care about reliability and trust: visible agent sessions, explicit provider consent, privacy boundaries, stock-flow consistency checks, and tests that preserve the behavior users depend on.',
    'beyondCode': 'Beyond the Code',
    'aboutPersonal1': 'Beyond technical work, I have a strong interest in political science, which allows me to think about problems from multiple perspectives and understand the impact of technology on society.',
    'aboutPersonal2': 'I believe my interdisciplinary knowledge background helps me consider more factors in technical decisions, not just technical feasibility, but also social value and ethical implications.',
    'aboutPersonal3': 'In my spare time, I enjoy exploring new technology trends, participating in open source projects, and sharing my learning insights and technical perspectives through blogging.',

    // Experience
    'experienceResearch': 'Experience & Research',
    'backendMLIntern': 'Backend Developer & Machine Learning Engineer Intern',
    'chinasoftIntl': 'Chinasoft International Limited',
    'shenzhenChina': 'Shenzhen, China',
    'researcherTitle': 'Undergraduate Data Science Researcher',
    'datamineProject': 'The Datamine Project – Purdue University',
    'westLafayetteUS': 'West Lafayette, U.S.',

    // Experience descriptions
    'exp1_1': 'Delivered a time series forecasting model using Python (LSTM integrated with Multi-Head Attention and Residual Networks) achieving up to 30% overall investment returns',
    'exp1_2': 'Reduced model average loss by 90% through manual tuning and hyperparameter search using Optuna',
    'exp1_3': 'Integrated early stopping techniques to prevent overfitting and reduced training costs by 40%',
    'exp1_4': 'Improved test coverage by 25% through AI-assisted unit testing generation and code auditing',
    'exp2_1': 'Built a manager coaching tool based on ChatGPT 3.5 Turbo LLM for HUMN Capital to analyze employee engagement and predict turnover risk',
    'exp2_2': 'Used Whisper API to process video content, converting unstructured data to structured text for sentiment analysis',
    'exp2_3': 'Worked as part of an Agile team using Kanban and Tableau to manage software projects and allocate work',
    'exp2_4': 'Utilized Git for efficient version control and seamless collaboration on team repositories',

    // Projects
    'featuredProjects': 'Featured Projects',
    'earlierProjects': 'Earlier Projects',
    'mrPilipala': 'MR.Pilipala - Meta Ray-Ban Display Client',
    'mrPilipalaDesc': 'A glasses-native Pilipala web client for Meta Ray-Ban Display, built around a 600x600 HUD, D-pad navigation, Neural Band control, and Vercel Edge media proxying.',
    'trellis': 'Trellis - Privacy-First Mobile Knowledge Engine',
    'trellisDesc': 'A local-first mobile learning platform that turns fragmented information into a living knowledge garden through AI Q&A, visual mapping, spaced repetition, discovery feeds, and podcasts.',
    'policyLab': 'PolicyLab - Multi-Agent Policy Simulation',
    'policyLabDesc': 'A local-first platform for policy experimentation, combining LLM-driven citizen cognition with deterministic banking, capital markets, fiscal policy, inflation, and real-world data bootstrap.',
    'openAgenticVTuber': 'OpenAgenticVTuber - Local-First AI Companion',
    'openAgenticVTuberDesc': 'A desktop companion for VTube Studio Live2D avatars with an Electron/React shell, Python sidecar, streaming LLM, configurable voice, plugin motion, and local-agent supervision direction.',
    'idealWorld': 'IdealWorld - LLM Micro-Society Simulator',
    'idealWorldDesc': 'A local-first simulator for designing, running, reflecting on, and comparing LLM-driven micro-societies with deterministic markets, physiology, persistence, and telemetry.',
    'projectIris': 'Project Iris - Always-On XR AI Assistant (WIP)',
    'projectIrisDesc': 'Extended Reality application for Meta Quest 3 featuring an always-on AI assistant using Gemini Live API with Unity C# frontend and Java Android backend. Please check the button for video demo.',
    'stockPrediction': 'Bitcoin Price Prediction Model',
    'stockDesc': 'Time series forecasting model based on Transformer architecture, integrating various financial technical indicators, open-sourced under MIT license to aid quantitative trading strategy development',
    'aiDebugAssistant': 'AI Code Debug Assistant',
    'aiDebugDesc': 'Developed a standalone full-stack debugging assistant based on DeepSeek R1 7B LLM, reducing MTTR by 28%',

    // Project highlights
    'mrPilipala_1': 'Built a 600x600 HUD interface for D-pad and Neural Band navigation',
    'mrPilipala_2': 'Implemented Vercel Edge proxying with WBI signing, Referer forwarding, and stream caching',
    'mrPilipala_3': 'Added QR device login, per-device httpOnly sessions, Watch Later, comments, and danmaku',
    'mrPilipala_4': 'Protected public deployment with KV-backed bandwidth and request rate limiting',
    'trellis_1': 'Built local-first SQLite/Capacitor storage with privacy-preserving provider boundaries',
    'trellis_2': 'Implemented web-augmented Ask flow with autonomous search decisions, citations, and persistent navigation state',
    'trellis_3': 'Created knowledge graph and Trellis health states with harvest, heal, re-plant, and prune actions',
    'trellis_4': 'Added discovery feed styles, YouTube/news generation, daily podcast, and token analytics',
    'policyLab_1': 'Forked IdealWorld into a policy-focused platform with World Bank bootstrap for real locations',
    'policyLab_2': 'Built deterministic economic engines for banking, capital markets, fiscal policy, inflation, and SFC accounting',
    'policyLab_3': 'Added scenario builder, configuration diffs, real-time economic dashboards, and SSE progress',
    'policyLab_4': 'Maintained modular TypeScript architecture with 195 Vitest checks across mechanics and data pipelines',
    'openAgenticVTuber_1': 'Electron/React desktop shell supervises a Python FastAPI sidecar',
    'openAgenticVTuber_2': 'Streams LLM responses through sentence buffering, configurable TTS/STT, and VTube Studio motion control',
    'openAgenticVTuber_3': 'Built avatar catalogs, rig capabilities, plugin body motion, HUD parameter discovery, and persisted sessions',
    'openAgenticVTuber_4': 'Explored user-approved local-agent routing with visible sessions, approval surfaces, and supervisor verdicts',
    'idealWorld_1': 'Designed full session lifecycle from idea input through simulation, reflection, review, and comparison',
    'idealWorld_2': 'Combined LLM-generated citizen intent with deterministic mechanics for markets, MET metabolism, and allostatic load',
    'idealWorld_3': 'Implemented local SQLite persistence, Drizzle schema, SSE simulation updates, and import/export flows',
    'idealWorld_4': 'Laid the simulation foundation that later became PolicyLab\'s policy-focused fork',
    'proj1_1': 'Unity C# frontend with immersive XR interface design',
    'proj1_2': 'Java Android backend with real-time API integration',
    'proj1_3': 'Gemini Live API for natural conversation capabilities',
    'proj2_1': 'Reduced model average loss by 90%',
    'proj2_2': 'Integrated early stopping to prevent overfitting',
    'proj2_3': 'Introduced feature engineering to enhance model performance',
    'proj3_1': 'Implemented strategy design pattern for database interfaces',
    'proj3_2': 'Designed bidirectional duplex server for concurrent connections',
    'proj3_3': 'Used FileStream for direct source file manipulation',
    'proj3_4': 'Deployed MySQL database for data management and user Auth',

    // Skills
    'techStack': 'Tech Stack',
    'aiMachineLearning': 'AI & Machine Learning',
    'backendDatabase': 'Backend & Database',
    'frontendOthers': 'Frontend & Others',
    'toolsPlatforms': 'Tools & Platforms',
    'education': 'Education',
    'ucsd': 'University of California, San Diego',
    'msComputer': 'M.S. in Computer Science',
    'purdueUniversity': 'Purdue University',
    'bsComputer': 'B.S. in Computer and Information Technology',
    'minorPolitical': 'Minor in Political Science',
    'gpa': 'GPA: 3.85/4.00',
    'deansHonors': 'Dean\'s List & Semester Honors, Fall 2022 – Spring 2026',

    // Hobbies
    'hobbies': 'Hobbies & Interests',
    'photography': 'Photography',
    'photographyDesc': 'I enjoy documentary and landscape photography, as well as film photography. I aim to capture contemporary life through the lens, reflecting the spirit of our times.',
    '3dPrinting': '3D Printing',
    '3dPrintingDesc': 'Designing and fabricating prototypes using 3D modeling and additive manufacturing techniques. The ground effect vehicle model in the picture is designed and printed by me, aiming to explore efficient low-altitude flight technology.',
    'racingCars': 'Racing Cars',
    'racingCarsDesc': 'Passionate about automotive engineering and competitive racing, constantly seeking to improve driving skills and vehicle performance.',

    // Technical Vision
    'techVisionTitle': 'My Technical Vision',
    'techVisionP1': 'I believe software is the architecture of the 21st century. Our future social systems—from public services to financial compliance—will be built on code. However, we currently build this critical infrastructure using \'manual workshop\' methods.',
    'techVisionP2': 'This bottleneck doesn\'t just slow innovation; it makes building the transparent, fair, and efficient systems we need to replace outdated bureaucracies almost impossible. My goal as a Responsible Systems Architect is to build the next generation of AI Governance Systems.',
    'techVisionP3': 'But this vision faces a critical barrier: Trustworthiness. How can we verify that a system managing millions of lines of code is fair, secure, and aligned with human rules?',
    'techVisionP4': 'My mission is twofold: First, to develop the foundation: an \'AI for Code\' platform that acts as an \'AI Auditor.\' This isn\'t just about speed; it\'s about Trust-by-Design. By leveraging Formal Verification, this AI will automatically validate that code is secure, reliable, and compliant with ethical rules before it\'s deployed.',
    'techVisionP5': 'Second, to apply this foundation to build Reliable & Human-Centered AI systems that can accurately translate human policies (like law or regulations) into auditable, executable logic.',
    'techVisionP6': 'I am convinced that without a robust platform to prove their reliability, such complex systems should not be built at all—they would be too complex to manage and too opaque to trust.',
    'techVisionP7': 'This vision now appears across my recent systems: PolicyLab and IdealWorld explore auditable policy and economic simulations, OpenAgenticVTuber explores inspectable human-agent delegation, Trellis focuses on privacy-preserving learning, and MR.Pilipala adapts real services to constrained emerging hardware.',
  },
  zh: {
    // Sidebar
    'name': '李焕夫',
    'title': '本地优先 AI 系统工程师',
    'about': '关于',
    'experience': '经验',
    'projects': '项目',
    'skills': '技能',
    'techVision': '技术愿景',
    'downloadResume': '下载简历',

    // Hero
    'heroGreeting': '你好，我是李焕夫',
    'heroSubtitle': '我构建本地优先的 AI 系统，将大模型能力落地为可靠产品：XR 客户端、桌面陪伴体、学习引擎与政策仿真平台。',
    'learnMore': '了解更多',

    // About
    'professionalBackground': '专业背景',
    'aboutProfessional1': '我的工作聚焦于本地优先的 AI 系统，把大模型能力落地为可检查、可运行的产品：XR 客户端、桌面陪伴体、学习引擎与仿真平台。',
    'aboutProfessional2': '在近期项目中，我构建了 Vercel Edge 代理、Electron/Python sidecar、Capacitor 移动端、SQLite 持久化、多提供商 LLM 网关和确定性仿真引擎。',
    'aboutProfessional3': '我重视可靠性与可信度：可见的 agent 会话、显式云服务授权、隐私边界、存量-流量一致性检查，以及能守住关键行为的测试。',
    'beyondCode': '工作之外',
    'aboutPersonal1': '除了技术工作，我对政治科学也有浓厚兴趣，这让我能够从多个角度思考问题，理解技术对社会的影响。',
    'aboutPersonal2': '我相信跨学科的知识背景帮助我在技术决策中考虑更多的因素，不仅仅是技术的可行性，还有其社会价值和伦理影响。',
    'aboutPersonal3': '在空闲时间，我喜欢探索新的技术趋势，参与开源项目，并通过博客分享自己的学习心得和技术见解。',

    // Experience
    'experienceResearch': '经验与研究',
    'backendMLIntern': '后端开发与机器学习工程师实习生',
    'chinasoftIntl': '中软国际',
    'shenzhenChina': '深圳，中国',
    'researcherTitle': '本科生数据科学研究员',
    'datamineProject': 'The Datamine Project – 普渡大学',
    'westLafayetteUS': '西拉法叶，美国',

    // Experience descriptions
    'exp1_1': '使用 Python 交付了一个时间序列预测模型（LSTM 集成了 Multi-Head Attention 和 Residual Networks），实现了高达 30% 的整体投资回报',
    'exp1_2': '通过手动调整和使用 Optuna 进行超参数搜索，将模型的平均损失降低了 90%',
    'exp1_3': '集成了早期停止技术以防止过拟合，并将训练成本降低了 40%',
    'exp1_4': '通过 AI 辅助工具进行单元测试生成和代码审计，将测试覆盖率提高了 25%',
    'exp2_1': '构建了一个基于 ChatGPT 3.5 Turbo LLM 的经理辅导工具，为 HUMN Capital 分析员工敬业度并预测离职风险',
    'exp2_2': '使用 Whisper API 处理视频内容，将非结构化数据转换为结构化文本以进行情感分析',
    'exp2_3': '作为敏捷团队的一部分，使用 Kanban 和 Tableau 管理软件项目并分配工作',
    'exp2_4': '利用 Git 进行高效的版本控制和团队协作',

    // Projects
    'featuredProjects': '精选项目',
    'earlierProjects': '早期项目',
    'mrPilipala': 'MR.Pilipala - Meta Ray-Ban Display 客户端',
    'mrPilipalaDesc': '为 Meta Ray-Ban Display 打造的 Pilipala 眼镜端网页客户端，围绕 600x600 HUD、方向键导航、Neural Band 控制与 Vercel Edge 媒体代理构建。',
    'trellis': 'Trellis - 隐私优先的移动知识引擎',
    'trellisDesc': '本地优先的移动学习平台，通过 AI 问答、可视化图谱、间隔复习、发现信息流和播客，把碎片信息转化为持续生长的知识花园。',
    'policyLab': 'PolicyLab - 多智能体政策仿真平台',
    'policyLabDesc': '面向政策实验的本地优先平台，将 LLM 驱动的公民认知与确定性的银行、资本市场、财政政策、通胀和真实世界数据引导流程结合。',
    'openAgenticVTuber': 'OpenAgenticVTuber - 本地优先 AI 陪伴体',
    'openAgenticVTuberDesc': '面向 VTube Studio Live2D 角色的桌面陪伴应用，包含 Electron/React 外壳、Python sidecar、流式 LLM、可配置语音、插件化动作和本地 agent 监督方向。',
    'idealWorld': 'IdealWorld - LLM 微型社会仿真器',
    'idealWorldDesc': '本地优先的 LLM 微型社会仿真器，支持设计、运行、反思和比较人工社会，并结合确定性市场、生理机制、持久化与遥测。',
    'projectIris': 'Project Iris - 常驻 XR AI 助手',
    'projectIrisDesc': '为 Meta Quest 3 开发的扩展现实应用，集成 Gemini Live API 的常驻 AI 助手，使用 Unity C# 前端和 Java Android 后端。可通过按钮查看视频演示。',
    'stockPrediction': 'Transformer比特币预测模型',
    'stockDesc': '时间序列预测模型，使用Transformer架构，集成了多种金融技术指标，以MIT协议开源发布，助力量化交易策略开发',
    'aiDebugAssistant': 'AI代码调试助手',
    'aiDebugDesc': '使用Java语言开发了一个独立的全栈调试助手，基于LM Studio部署的本地 DeepSeek R1 7B LLM，将 MTTR 降低了 28%',

    // Project highlights
    'mrPilipala_1': '构建适配方向键与 Neural Band 的 600x600 HUD 交互界面',
    'mrPilipala_2': '实现带 WBI 签名、Referer 转发和流缓存的 Vercel Edge 代理',
    'mrPilipala_3': '加入二维码设备登录、按设备隔离的 httpOnly 会话、稍后再看、评论和弹幕',
    'mrPilipala_4': '使用 KV 支撑带宽预算与请求限流，保护公开部署入口',
    'trellis_1': '构建本地优先的 SQLite/Capacitor 存储，并保留清晰的隐私与 provider 边界',
    'trellis_2': '实现可自主决定联网搜索的 Ask 流程，包含引用、来源链接和跨页面持久状态',
    'trellis_3': '构建知识图谱与 Trellis 健康状态，支持 harvest、heal、re-plant 和 prune 操作',
    'trellis_4': '加入多样式发现信息流、YouTube/新闻生成、每日播客和 token 分析',
    'policyLab_1': '从 IdealWorld 分叉出政策实验方向，并加入基于 World Bank 的真实地点引导',
    'policyLab_2': '构建银行、资本市场、财政政策、通胀和 SFC 会计的确定性经济引擎',
    'policyLab_3': '加入场景构建器、配置差异、实时经济仪表盘和 SSE 进度流',
    'policyLab_4': '维护模块化 TypeScript 架构，并覆盖 195 个 Vitest 检查项',
    'openAgenticVTuber_1': 'Electron/React 桌面外壳负责监督 Python FastAPI sidecar',
    'openAgenticVTuber_2': '通过句子缓冲、可配置 TTS/STT 和 VTube Studio 动作控制实现流式对话',
    'openAgenticVTuber_3': '构建角色目录、rig 能力、插件化身体动作、HUD 参数发现和持久化会话',
    'openAgenticVTuber_4': '探索带用户审批的本地 agent 路由、可见会话、审批界面和监督结论',
    'idealWorld_1': '设计从想法输入到仿真、反思、评审和比较的完整会话生命周期',
    'idealWorld_2': '将 LLM 生成的公民意图与市场、MET 代谢和 allostatic load 等确定性机制结合',
    'idealWorld_3': '实现本地 SQLite 持久化、Drizzle schema、SSE 仿真更新和导入/导出流程',
    'idealWorld_4': '为后续 PolicyLab 的政策仿真方向奠定了核心基础',
    'proj1_1': 'Unity C# 前端设计沉浸式XR界面',
    'proj1_2': 'Java Android 后端实现实时API集成',
    'proj1_3': 'Gemini Live API 提供自然对话能力',
    'proj2_1': '模型平均损失降低 90%',
    'proj2_2': '集成早期停止技术防止过拟合',
    'proj2_3': '引入特征工程提升模型性能',
    'proj3_1': '为数据库接口实现了策略设计模式',
    'proj3_2': '设计了双向双工服务器管理并发连接',
    'proj3_3': '使用 FileStream 直接操作源文件',
    'proj3_4': '部署 MySQL 数据库进行数据管理和用户认证',


    // Skills
    'techStack': '技术栈',
    'aiMachineLearning': 'AI & 机器学习',
    'backendDatabase': '后端 & 数据库',
    'frontendOthers': '前端 & 其他',
    'toolsPlatforms': '工具 & 平台',
    'education': '教育背景',
    'ucsd': '加州大学圣地亚哥分校',
    'msComputer': '计算机科学硕士',
    'purdueUniversity': '普渡大学',
    'bsComputer': '计算机与信息技术学士',
    'minorPolitical': '政治科学辅修',
    'gpa': 'GPA: 3.85/4.00',
    'deansHonors': '院长名单与学期荣誉，2022年秋季 – 2026年春季',

    // Hobbies
    'hobbies': '兴趣爱好',
    'photography': '摄影',
    'photographyDesc': '我爱好人文纪实摄影与风光摄影，并且爱好胶卷创作。我希望通过镜头记录当代的生活，反应我们时代的精神面貌。',
    '3dPrinting': '3D打印',
    '3dPrintingDesc': '我喜欢通过3D建模和增材制造技术设计和制作创新解决方案的原型。图中的地效飞行器模型是我设计并打印的，旨在探索高效的低空飞行技术。',
    'racingCars': '赛车',
    'racingCarsDesc': '我对汽车工程和竞技赛车运动充满激情与热爱。我研究汽车的机械构造与原理，亲自动手改装车辆，并且驾驶赛车取得金卡纳比赛的优异成绩。',

    // Technical Vision
    'techVisionTitle': '我的技术愿景',
    'techVisionP1': '我坚信"软件是21世纪的建筑学"。我们未来的社会系统——从公共服务到金融合规——都将构建在代码之上。然而，我们目前仍在使用"手工作坊"式的方法来建造这些关键的基础设施。',
    'techVisionP2': '这个瓶颈不仅拖慢了创新，更使得构建透明、公平、高效的系统来取代过时的官僚体系变得几乎不可能。作为一名"负责任的系统架构师"，我的目标是构建下一代的"AI治理系统"。',
    'techVisionP3': '但这个愿景面临一个核心障碍："可信度"（Trustworthiness）。我们如何验证一个管理着数百万行代码的系统是公平、安全且符合人类规则的？',
    'techVisionP4': '我的使命是双重的：首先，开发基石：一个充当"AI审计师"（AI Auditor）的"AI for Code"平台。这不仅是为了速度，更是为了"设计即可信"（Trust-by-Design）。通过利用形式化验证（Formal Verification），这个AI将在代码部署前自动验证其安全性、可靠性，并确保其符合伦理规范。',
    'techVisionP5': '其次，应用这一基础来构建"可靠且以人为本的AI"（Reliable & Human-Centered AI）系统，使其能够准确地将人类政策（如法律法规）转译为可被审计的、可执行的逻辑。',
    'techVisionP6': '我坚信，如果没有一个强大的平台来证明其可靠性，这种复杂的系统根本不应该被构建——因为它太复杂以至于无法管理，太不透明以至于无法信任。',
    'techVisionP7': '这一愿景已经体现在我近期的系统中：PolicyLab 和 IdealWorld 探索可审计的政策与经济仿真，OpenAgenticVTuber 探索可检查的人机 agent 协作，Trellis 聚焦隐私保护的学习系统，MR.Pilipala 则展示了如何把真实服务适配到受限的新型硬件上。',
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'zh' : 'en')
  }

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
