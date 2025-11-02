module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/context/LanguageContext.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
const translations = {
    en: {
        // Sidebar
        'name': 'Huanfu LI',
        'title': 'AI/Machine Learning Engineer',
        'about': 'About',
        'experience': 'Experience',
        'projects': 'Projects',
        'skills': 'Skills',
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
        'aiDebugAssistant': 'AI Code Debug Assistant',
        'aiDebugDesc': 'Developed a standalone full-stack debugging assistant based on DeepSeek R1 7B LLM, reducing MTTR by 28%',
        'stockPrediction': 'Stock Price Prediction Model',
        'stockDesc': 'Time series forecasting model integrated with Multi-Head Attention and Residual Networks, achieving 30% investment returns',
        'managerTool': 'Manager Coaching Tool',
        'managerDesc': 'Manager coaching tool based on ChatGPT 3.5 Turbo to analyze employee engagement and turnover probability',
        // Project highlights
        'proj1_1': 'Implemented strategy design pattern for database interfaces',
        'proj1_2': 'Designed bidirectional duplex server for concurrent connections',
        'proj1_3': 'Used FileStream for direct source file manipulation',
        'proj2_1': 'Reduced model average loss by 90%',
        'proj2_2': 'Integrated early stopping to prevent overfitting',
        'proj2_3': 'Used finBERT for sentiment analysis',
        'proj3_1': 'Processed video content to structured text',
        'proj3_2': 'Implemented sentiment analysis and feature engineering',
        'proj3_3': 'Used Kanban for agile development management',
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
        'photographyDesc': 'Capturing moments and exploring creative perspectives through digital and film photography.',
        '3dPrinting': '3D Printing',
        '3dPrintingDesc': 'Designing and prototyping innovative solutions using additive manufacturing technology.',
        'racingCars': 'Racing Cars',
        'racingCarsDesc': 'Passionate about automotive engineering and the thrill of competitive motorsports.'
    },
    zh: {
        // Sidebar
        'name': '李焕福',
        'title': 'AI/机器学习工程师',
        'about': '关于',
        'experience': '经验',
        'projects': '项目',
        'skills': '技能',
        'downloadResume': '下载 PDF 简历',
        // Hero
        'heroGreeting': '你好，我是李焕福',
        'heroSubtitle': '我专注于应用机器学习与后端技术，构建高效、智能的解决方案。',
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
        'aiDebugAssistant': 'AI Code Debug Assistant',
        'aiDebugDesc': '开发了一个独立的全栈调试助手，基于 DeepSeek R1 7B LLM，将 MTTR 降低了 28%',
        'stockPrediction': 'Stock Price Prediction Model',
        'stockDesc': '时间序列预测模型，集成了 Multi-Head Attention 和 Residual Networks，实现 30% 投资回报',
        'managerTool': 'Manager Coaching Tool',
        'managerDesc': '基于 ChatGPT 3.5 Turbo 的经理辅导工具，分析员工敬业度和离职概率',
        // Project highlights
        'proj1_1': '为数据库接口实现了策略设计模式',
        'proj1_2': '设计了双向双工服务器管理并发连接',
        'proj1_3': '使用 FileStream 直接操作源文件',
        'proj2_1': '模型平均损失降低 90%',
        'proj2_2': '集成早期停止技术防止过拟合',
        'proj2_3': '使用 finBERT 进行情感分析',
        'proj3_1': '处理视频内容转换为结构化文本',
        'proj3_2': '实现情感分析和特征工程',
        'proj3_3': '使用 Kanban 敏捷开发管理',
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
        'photographyDesc': '通过数字和胶片摄影捕捉瞬间，探索创意视角。',
        '3dPrinting': '3D打印',
        '3dPrintingDesc': '使用增材制造技术设计和制作创新解决方案的原型。',
        'racingCars': '赛车',
        'racingCarsDesc': '对汽车工程和竞技赛车运动的激情与热爱。'
    }
};
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function LanguageProvider({ children }) {
    const [language, setLanguage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('en');
    const toggleLanguage = ()=>{
        setLanguage((prev)=>prev === 'en' ? 'zh' : 'en');
    };
    const t = (key)=>{
        return translations[language][key] || key;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: {
            language,
            toggleLanguage,
            t
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/LanguageContext.tsx",
        lineNumber: 202,
        columnNumber: 5
    }, this);
}
function useLanguage() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__12683e43._.js.map