(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/context/LanguageContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
const translations = {
    en: {
        // Sidebar
        'name': 'Huanfu LI',
        'title': 'AI/ML/SDE Full Stack Engineer',
        'about': 'About',
        'experience': 'Experience',
        'projects': 'Projects',
        'skills': 'Skills',
        'techVision': 'Technical Vision',
        'downloadResume': 'Download PDF Resume',
        // Hero
        'heroGreeting': 'Hello, I am Huanfu Li',
        'heroSubtitle': 'I focus on applying machine learning and backend technologies to build efficient, intelligent solutions.',
        'learnMore': 'Learn More',
        // About
        'professionalBackground': 'Professional Background',
        'aboutProfessional1': 'I am a Computer and Information Technology student at Purdue University, with a minor in Political Science. I am passionate about AI/ML and dedicated to applying cutting-edge technology to solve real-world problems.',
        'aboutProfessional2': 'During my internship at Chinasoft International, I developed a time series forecasting model that successfully reduced model loss by 90% and achieved a 30% return on investment. This experience gave me deep insights into machine learning applications in the financial sector.',
        'aboutProfessional3': 'I focus on building efficient, intelligent solutions, excelling at transforming complex algorithms into practical systems. Whether in backend development or machine learning model deployment, I pursue code elegance and system scalability.',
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
        'projectIris': 'Project Iris - Always on XR AI Assistant (WIP)',
        'projectIrisDesc': 'Extended Reality application for Meta Quest 3 featuring an always-on AI assistant using Gemini Live API with Unity C# frontend and Java Android backend. This project is a work in progress, please check the button for video demo.',
        'stockPrediction': 'Bitcoin Price Prediction Model',
        'stockDesc': 'Time series forecasting model based on Transformer architecture, integrating various financial technical indicators, open-sourced under MIT license to aid quantitative trading strategy development',
        'aiDebugAssistant': 'AI Code Debug Assistant',
        'aiDebugDesc': 'Developed a standalone full-stack debugging assistant based on DeepSeek R1 7B LLM, reducing MTTR by 28%',
        // Project highlights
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
        'purdueUniversity': 'Purdue University',
        'bsComputer': 'B.S. in Computer and Information Technology',
        'minorPolitical': 'Minor in Political Science',
        'gpa': 'GPA: 3.81/4.00',
        'deansHonors': 'Dean\'s List & Semester Honors, Fall 2022 – Spring 2025',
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
        'techVisionP6': 'I am convinced that without a robust platform to prove their reliability, such complex systems should not be built at all—they would be too complex to manage and too opaque to trust.'
    },
    zh: {
        // Sidebar
        'name': '李焕夫',
        'title': 'AI/ML/SDE全栈工程师',
        'about': '关于',
        'experience': '经验',
        'projects': '项目',
        'skills': '技能',
        'techVision': '技术愿景',
        'downloadResume': '下载简历',
        // Hero
        'heroGreeting': '你好，我是李焕夫',
        'heroSubtitle': '我专注于应用机器学习与全栈软件开发技术，构建高效、智能的解决方案。',
        'learnMore': '了解更多',
        // About
        'professionalBackground': '专业背景',
        'aboutProfessional1': '我是普渡大学计算机与信息技术专业的学生，辅修政治科学。我对AI/ML领域充满热情，致力于将前沿技术应用到实际问题的解决中。',
        'aboutProfessional2': '在中软国际实习期间，我开发了一个时间序列预测模型，成功将模型损失降低了90%，并实现了30%的投资回报率。这次经历让我深入理解了机器学习在金融领域的应用。',
        'aboutProfessional3': '我专注于构建高效、智能的解决方案，擅长将复杂的算法转化为实用的系统。无论是后端开发还是机器学习模型的部署，我都追求代码的优雅和系统的可扩展性。',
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
        'projectIris': 'Project Iris - 常驻XR AI助手',
        'projectIrisDesc': '为Meta Quest 3开发的扩展现实应用，集成Gemini Live API的常驻AI助手，使用Unity C#前端和Java Android后端',
        'stockPrediction': 'Transformer比特币预测模型',
        'stockDesc': '时间序列预测模型，使用Transformer架构，集成了多种金融技术指标，以MIT协议开源发布，助力量化交易策略开发',
        'aiDebugAssistant': 'AI代码调试助手',
        'aiDebugDesc': '使用Java语言开发了一个独立的全栈调试助手，基于LM Studio部署的本地 DeepSeek R1 7B LLM，将 MTTR 降低了 28%',
        // Project highlights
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
        'purdueUniversity': '普渡大学',
        'bsComputer': '计算机与信息技术学士',
        'minorPolitical': '政治科学辅修',
        'gpa': 'GPA: 3.81/4.00',
        'deansHonors': '院长名单与学期荣誉，2022年秋季 – 2025年春季',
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
        'techVisionP6': '我坚信，如果没有一个强大的平台来证明其可靠性，这种复杂的系统根本不应该被构建——因为它太复杂以至于无法管理，太不透明以至于无法信任。'
    }
};
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function LanguageProvider({ children }) {
    _s();
    const [language, setLanguage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('en');
    const toggleLanguage = ()=>{
        setLanguage((prev)=>prev === 'en' ? 'zh' : 'en');
    };
    const t = (key)=>{
        return translations[language][key] || key;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: {
            language,
            toggleLanguage,
            t
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/LanguageContext.tsx",
        lineNumber: 225,
        columnNumber: 5
    }, this);
}
_s(LanguageProvider, "fVUtOCD1O58HgvMjnE8lxRQa0QA=");
_c = LanguageProvider;
function useLanguage() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
_s1(useLanguage, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "LanguageProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
]);

//# sourceMappingURL=_1bc78716._.js.map