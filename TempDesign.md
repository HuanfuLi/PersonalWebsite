#### 1. 主题与理念 (Theme & Concept)

* **主题:** “交互式智能档案” (Interactive Intelligence Portfolio)。
* **理念:** 网站的设计灵感来源于“代码编辑器”和“数据可视化界面”。它不仅是简历的数字版，更是一个能与访问者（招聘官、教授）互动的动态空间。

#### 2. 视觉风格与配色 (Visual Style & Colors)

* **基调:** 暗黑模式 (Dark Mode)。
* **背景:** **深空灰 (Dark Slate Gray)** (`#1A202C`)。比纯黑更柔和，有层次感。
* **主色 (交互):** **科技蓝 (Electric Blue)** (`#00BFFF`)。用于链接、按钮和悬停效果。
* **文本 (正文):** **亮灰色 (Light Gray)** (`#E2E8F0`)。
* **文本 (标题):** **亮白色 (Bright White)** (`#FFFFFF`)。用于你的名字和主要版块标题，形成强烈对比。

#### 3. 布局 (Layout) - (参考 Brittany Chiang 风格)

我们将放弃传统的顶部导航栏，转而采用更现代、更专业的**“左侧固定 + 右侧滚动”**布局。

* **左侧列 (固定):**
    * **Huanfu LI (你的名字):** 放在最顶部，使用最大号字体。
    * **核心定位:** 名字下方是你的核心身份：“AI/机器学习工程师”。
    * **锚点导航 (Anchor Nav):** 简洁的垂直导航菜单（例如：关于、经验、项目），点击后右侧内容平滑滚动到相应位置。
    * **社交链接 (Q9):** 放在左侧列的**最底部**，作为固定的图标（LinkedIn, GitHub, Email）。
* **右侧列 (可滚动内容区):**
    * 这是网站的主体，所有内容（关于、项目等）将在这里垂直展示。

#### 4. 全局交互 (Global Interactions) - (新增)

* **鼠标聚光灯效果 (Mouse Spotlight):**
    * 整个网站的背景（仅限右侧内容区）将有一个**大型的、柔和的径向渐变 (Radial Gradient)**。
    * 这个渐变的中心会实时跟随用户的鼠标指针。
    * 渐变颜色从半透明的**亮灰色** (`rgba(226, 232, 240, 0.1)`) 过渡到完全透明，创造出一种鼠标所到之处，背景被“照亮”的聚光灯效果。

#### 5. 页面组件详解 (Page Component Details)

**A. 首页 (Hero / 屏幕第一屏)**

* **布局:** 右侧内容区的顶部。
* **视觉:** **你的专业照片 (Q4:A)**。照片使用柔和的边缘处理，与深色背景融为一体。
* **文案:**
    * 标题 (H1): “你好，我是李焕福 (Huanfu LI)。”
    * 副标题 (H2): “我专注于应用机器学习与后端技术，构建高效、智能的解决方案。”
    * **CTA (Q9):** 一个非常显眼的、带有“科技蓝”主色的按钮：“**下载 PDF 简历**”。

**B. 关于 (About)**

* **动画 (Q7:B):** 当滚动到此区域时，标题和文本从底部**平滑升入 (Fade-in-up)**。
* **内容:** 分为两栏。
    * **左栏 (专业):** 2-3段话，提炼自你的简历。强调你对AI/ML的热情、你的学术背景（普渡大学）、以及你解决问题的核心能力（例如：将在中软国际实习中将模型损失降低90%）。
    * **右栏 (个人 - 新增):** 一个简短的部分，标题为“工作之外 (Beyond the Code)”。这里可以简述你的个人爱好，展现你的多面性（例如：辅修政治科学）。

**C. 经验与研究 (Experience & Research)**

* **布局:** 一个清晰的、垂直的时间轴。
* **内容:**
    * 中软国际 (Backend & ML Intern)
    * Purdue Datamine 项目 (Data Science Researcher)
    * 将简历中的关键职责 (e.g., "Shipped a time-series forecasting model", "Built a manager coaching tool") 作为核心点列出。

**D. 精选项目 (Featured Projects)**

* **布局:** **卡片网格 (Q5:A)**，每行2-3个项目。
* **卡片设计:**
    * **背景:** 采用“玻璃拟态 (Glassmorphism)”效果，卡片背景是半透明的毛玻璃。
    * **内容:** 项目标题（例如：AI Code Debug Assistant）、1-2句核心成果描述（例如：“降低 MTTR 28%”）、以及所用技术的标签 (Tags)（例如：Java, DeepSeek R1, MySQL）。
    * **链接:** 提供指向 GitHub 或（如果可能的话）Live Demo 的链接。
* **悬停动画 (Q8:B):** 鼠标悬停时，卡片**轻微放大 (scale: 1.05)**，同时卡片的边框或背景**玻璃质感更明显**。

**E. 技术栈 (Skills)**

* **布局:** **分组列表 (Q6:A)**。这是最清晰、最受招聘官欢迎的方式。
* **分组:**
    * **AI & 机器学习:** Python, TensorFlow, PyTorch, Scikit-learn, LLM (ChatGPT, DeepSeek)
    * **后端 & 数据库:** Java, C, C++, SpringBoot, SQL, MySQL, Docker
    * **前端 & 其他:** JavaScript, React, C++, Kotlin, Git, vSphere, Linux

#### 6. 技术栈建议 (Tech Stack Recommendation)

为了实现上述所有效果（特别是玻璃拟态、聚光灯和流畅的滚动动画），我推荐使用现代前端框架：

* **框架 (Framework):** **Next.js** (或 **React**)。
    * *理由：* Next.js 性能极佳 (SEO友好)，React 生态丰富，非常适合构建这种单页应用。
* **动画库 (Animation):** **Framer Motion**。
    * *理由：* 这是实现“Fade-in-up”滚动动画和“scale”悬停效果的最简单、最强大的工具。
* **样式 (Styling):** **Tailwind CSS** (或 **Styled-Components**)。
    * *理由：* Tailwind CSS 非常适合快速构建这种定制化的暗黑模式UI。
* **部署 (Deployment):** Github Pages