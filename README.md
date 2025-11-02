# Personal Portfolio Website

A modern, bilingual portfolio website built with Next.js, TypeScript, and Tailwind CSS, featuring dynamic aurora background effects and smooth animations.

## 🌟 Features

- **Bilingual Support**: English and Chinese language switching
- **Dynamic Aurora Background**: Animated color blobs creating a breathing atmosphere
- **Modern Design**: Dark theme with electric blue accents
- **Responsive Layout**: Fixed sidebar with scrollable content area
- **Interactive Elements**: Hover animations and mouse spotlight effects
- **Language-Specific Downloads**: Resume PDFs in both languages
- **Smooth Animations**: Framer Motion powered transitions

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd PersonalWebsite_NewVersion
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Customization Guide

### 1. Profile Image

#### Replace the "HL" placeholder with your actual photo:

**File**: `components/Hero.tsx`

**Current code** (line 18-22):
```tsx
<div className="w-56 h-56 md:w-64 md:h-64 mx-auto mb-8 rounded-full border-4 border-electric-blue overflow-hidden">
  <div className="w-full h-full bg-gradient-to-br from-electric-blue to-blue-600 flex items-center justify-center">
    <span className="text-7xl md:text-8xl font-bold text-white">HL</span>
  </div>
</div>
```

**Replace with**:
```tsx
<div className="w-56 h-56 md:w-64 md:h-64 mx-auto mb-8 rounded-full border-4 border-electric-blue overflow-hidden">
  <img 
    src="/images/profile.jpg" 
    alt="Your Name"
    className="w-full h-full object-cover"
  />
</div>
```

**Steps**:
1. Add your profile image to `public/images/profile.jpg`
2. Replace the code as shown above
3. Update the `alt` text with your name

### 2. Personal Information

#### Update your basic information:

**File**: `context/LanguageContext.tsx`

**English Version** (lines 12-15):
```typescript
'name': 'Your Full Name',
'title': 'Your Professional Title',
```

**Chinese Version** (lines 100-103):
```typescript
'name': '你的姓名',
'title': '你的职业头衔',
```

#### Social Links:

**File**: `components/Sidebar.tsx`

**Update links** (lines 15-17):
```typescript
const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/yourusername', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/yourprofile', icon: Linkedin },
  { name: 'Email', href: 'mailto:your.email@example.com', icon: Mail },
]
```

### 3. Content Sections

#### About Section:

**File**: `context/LanguageContext.tsx`

**English Content** (lines 20-35):
```typescript
'aboutProfessional1': 'Your professional background paragraph 1...',
'aboutProfessional2': 'Your professional background paragraph 2...',
'aboutProfessional3': 'Your professional background paragraph 3...',
'aboutPersonal1': 'Your personal interests paragraph 1...',
'aboutPersonal2': 'Your personal interests paragraph 2...',
'aboutPersonal3': 'Your personal interests paragraph 3...',
```

**Chinese Content** (lines 120-135):
```typescript
'aboutProfessional1': '你的专业背景第一段...',
'aboutProfessional2': '你的专业背景第二段...',
'aboutProfessional3': '你的专业背景第三段...',
'aboutPersonal1': '你的个人兴趣第一段...',
'aboutPersonal2': '你的个人兴趣第二段...',
'aboutPersonal3': '你的个人兴趣第三段...',
```

#### Experience Section:

**File**: `components/Experience.tsx`

**Update experience data** (lines 8-23):
```typescript
const experiences = [
  {
    titleKey: 'yourJobTitle1',
    companyKey: 'yourCompany1',
    locationKey: 'yourLocation1',
    period: 'MM/YYYY – MM/YYYY',
    descriptionKeys: ['exp1_1', 'exp1_2', 'exp1_3', 'exp1_4']
  },
  // Add more experiences...
]
```

**Then add corresponding translations in** `context/LanguageContext.tsx`:
```typescript
// English
'yourJobTitle1': 'Your Job Title',
'yourCompany1': 'Your Company Name',
'yourLocation1': 'City, Country',
'exp1_1': 'Your achievement or responsibility 1',
'exp1_2': 'Your achievement or responsibility 2',
// ... more descriptions

// Chinese  
'yourJobTitle1': '你的职位',
'yourCompany1': '你的公司名称',
'yourLocation1': '城市，国家',
'exp1_1': '你的成就或职责 1',
'exp1_2': '你的成就或职责 2',
// ... more descriptions
```

#### Projects Section:

**File**: `components/Projects.tsx`

**Update projects** (lines 8-30):
```typescript
const projects = [
  {
    titleKey: 'yourProject1',
    descriptionKey: 'yourProject1Desc',
    tech: ['Technology1', 'Technology2', 'Technology3'],
    highlightKeys: ['proj1_1', 'proj1_2', 'proj1_3'],
    github: 'https://github.com/yourusername/project1',
    live: 'https://yourproject1.com', // or null if no live demo
  },
  // Add more projects...
]
```

**Add translations in** `context/LanguageContext.tsx`:
```typescript
// English
'yourProject1': 'Your Project Title',
'yourProject1Desc': 'Brief description of your project...',
'proj1_1': 'Key feature or achievement 1',
'proj1_2': 'Key feature or achievement 2',
'proj1_3': 'Key feature or achievement 3',

// Chinese
'yourProject1': '你的项目标题',
'yourProject1Desc': '项目的简要描述...',
'proj1_1': '主要功能或成就 1',
'proj1_2': '主要功能或成就 2',
'proj1_3': '主要功能或成就 3',
```

#### Skills Section:

**File**: `components/Skills.tsx`

**Update skill categories** (lines 8-20):
```typescript
const skillCategories = [
  {
    titleKey: 'category1',
    skills: ['Skill1', 'Skill2', 'Skill3', 'Skill4']
  },
  {
    titleKey: 'category2', 
    skills: ['Skill5', 'Skill6', 'Skill7', 'Skill8']
  },
  // Add more categories...
]
```

**Add category translations**:
```typescript
// English
'category1': 'Category Name 1',
'category2': 'Category Name 2',

// Chinese
'category1': '分类名称 1',
'category2': '分类名称 2',
```

#### Education Section:

**Update education info in** `context/LanguageContext.tsx`:
```typescript
// English
'purdueUniversity': 'Your University',
'bsComputer': 'Your Degree Program',
'minorPolitical': 'Your Minor/Specialization',
'gpa': 'GPA: X.XX/4.00',
'deansHonors': 'Your honors and achievements',

// Chinese
'purdueUniversity': '你的大学',
'bsComputer': '你的学位专业',
'minorPolitical': '你的辅修/专业方向',
'gpa': 'GPA: X.XX/4.00',
'deansHonors': '你的荣誉和成就',
```

### 4. Resume Files

#### Replace the resume PDFs:

1. **English Resume**: Replace `public/resume-en.pdf` with your English resume
2. **Chinese Resume**: Replace `public/resume-zh.pdf` with your Chinese resume

**File naming requirements**:
- English: `resume-en.pdf`
- Chinese: `resume-zh.pdf`
- Both files must be in the `public/` directory

### 5. Website Metadata

#### Update site information:

**File**: `app/layout.tsx`

```typescript
export const metadata: Metadata = {
  title: 'Your Name - Your Professional Title',
  description: 'Personal portfolio of Your Name, Your Professional Description',
}
```

### 6. Color Customization

#### Main colors are defined in:

**File**: `tailwind.config.ts`

```typescript
colors: {
  'dark-slate': '#1A202C',     // Background color
  'electric-blue': '#00BFFF',  // Primary accent color
  'light-gray': '#E2E8F0',     // Text color
},
```

#### Aurora background colors:

**File**: `app/globals.css` (lines 37-58)

Update the `background` properties in `.aurora-blob-1`, `.aurora-blob-2`, and `.aurora-blob-3` to change aurora colors.

## 🛠 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📁 Project Structure

```
PersonalWebsite_NewVersion/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles including aurora effects
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Main page component
├── components/            # React components
│   ├── About.tsx         # About section
│   ├── AuroraBackground.tsx # Aurora background effect
│   ├── Experience.tsx    # Experience timeline
│   ├── Hero.tsx          # Hero section with profile image
│   ├── LanguageToggle.tsx # Language switching button
│   ├── MouseSpotlight.tsx # Mouse cursor effect
│   ├── Projects.tsx      # Projects grid
│   ├── Sidebar.tsx       # Fixed navigation sidebar
│   └── Skills.tsx        # Skills and education
├── context/
│   └── LanguageContext.tsx # Translation system
├── public/               # Static assets
│   ├── images/          # Image files
│   ├── resume-en.pdf    # English resume
│   └── resume-zh.pdf    # Chinese resume
└── README.md            # This file
```

## 🎨 Customization Tips

1. **Images**: Add all images to `public/images/` and reference them with `/images/filename.ext`
2. **Fonts**: Import custom fonts in `app/layout.tsx`
3. **Animations**: Modify Framer Motion animations in individual components
4. **Responsive**: Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`)
5. **Aurora**: Adjust animation timing and colors in `app/globals.css`

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### GitHub Pages
1. Build the project: `npm run build`
2. Configure for static export in `next.config.js`
3. Deploy the `out/` directory

### Other Platforms
Compatible with any platform supporting Node.js applications (Netlify, Railway, etc.)

## 📞 Support

If you need help customizing the website:

1. Check this README first
2. Review the component files for examples
3. Use the browser developer tools to inspect elements
4. Modify translations in `context/LanguageContext.tsx`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).