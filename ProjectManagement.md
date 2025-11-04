# Personal Website Project Management Document

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Component Architecture](#component-architecture)
5. [Language System](#language-system)
6. [Styling and Design](#styling-and-design)
7. [How to Extend the Project](#how-to-extend-the-project)
8. [How to Shrink/Remove Sections](#how-to-shrinkremove-sections)
9. [Configuration Guide](#configuration-guide)
10. [Development Workflow](#development-workflow)
11. [Best Practices](#best-practices)
12. [Troubleshooting](#troubleshooting)

---

## Project Overview

This is a **personal portfolio website** built with Next.js 16, React 18, and TypeScript. The website features:
- Bilingual support (English/Chinese)
- Modern, animated UI with Framer Motion
- Responsive design with mobile support
- Interactive visual effects (Aurora background, mouse spotlight)
- Multiple portfolio sections (About, Experience, Projects, Skills, Hobbies, Technical Vision)

**Live URL**: http://localhost:3000 (development)

---

## Technology Stack

### Core Framework
- **Next.js 16.0.1** - React framework with App Router
- **React 18** - UI library
- **TypeScript 5** - Type-safe JavaScript

### Styling & Animation
- **Tailwind CSS 3.4.1** - Utility-first CSS framework
- **Framer Motion 11** - Animation library
- **Custom CSS** - Aurora background animations

### Icons & UI
- **Lucide React 0.446.0** - Icon library
- **Next/Image** - Optimized image handling

### Development Tools
- **ESLint 9** - Code linting
- **PostCSS 8** - CSS processing
- **Autoprefixer 10** - CSS vendor prefixing

---

## Project Structure

```
PersonalWebsite_NewVersion/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout (metadata, fonts, icons)
│   ├── page.tsx                 # Home page (main layout)
│   └── globals.css              # Global styles & animations
│
├── components/                   # React components
│   ├── About.tsx                # About section (professional & personal)
│   ├── AuroraBackground.tsx     # Animated background effect
│   ├── Experience.tsx           # Work experience timeline
│   ├── Hero.tsx                 # Landing section with profile
│   ├── Hobbies.tsx              # Hobbies & interests section
│   ├── LanguageToggle.tsx       # EN/中文 switcher button
│   ├── MouseSpotlight.tsx       # Mouse-following gradient effect
│   ├── Projects.tsx             # Featured projects showcase
│   ├── Sidebar.tsx              # Fixed navigation sidebar
│   ├── Skills.tsx               # Tech stack & education
│   └── TechVision.tsx           # Technical vision statement
│
├── context/                      # React Context
│   └── LanguageContext.tsx      # Bilingual translation system
│
├── public/                       # Static assets
│   ├── images/
│   │   ├── icons/               # Favicons & PWA icons
│   │   ├── hobbies/             # Hobby section images
│   │   └── profile.png          # Profile photo
│   ├── resume-en.pdf            # English resume
│   └── resume-zh.pdf            # Chinese resume
│
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
├── package.json                 # Dependencies & scripts
└── ProjectManagement.md         # This document
```

---

## Component Architecture

### Core Layout Components

#### 1. **app/layout.tsx**
- **Purpose**: Root layout wrapper for entire application
- **Responsibilities**:
  - Defines global metadata (title, description)
  - Configures favicons and PWA icons
  - Applies Inter font
  - Wraps app in LanguageProvider
- **Key Configuration**:
  ```typescript
  export const metadata: Metadata = {
    title: 'Huanfu Li - AI/Machine Learning Engineer',
    icons: { ... },  // Favicon configuration
    manifest: '/images/icons/site.webmanifest'
  }
  ```

#### 2. **app/page.tsx**
- **Purpose**: Main page composition and layout
- **Responsibilities**:
  - Manages mouse position state
  - Composes all sections in correct order
  - Integrates background effects
- **Component Order**:
  1. AuroraBackground (full-screen effect)
  2. MouseSpotlight (cursor effect)
  3. LanguageToggle (top-right button)
  4. Sidebar (left navigation)
  5. Main content sections (Hero → TechVision)

### Content Components

#### 3. **Hero.tsx**
- **Purpose**: Landing section with profile image and greeting
- **Features**:
  - Profile image with fallback (initials "HL")
  - Animated entrance with staggered timing
  - "Learn More" CTA button scrolling to About
- **Translations Used**: `heroGreeting`, `heroSubtitle`, `learnMore`

#### 4. **About.tsx**
- **Purpose**: Two-column about section
- **Features**:
  - Professional Background (left column)
  - Beyond the Code (right column)
  - Responsive grid layout
- **Translations Used**: `professionalBackground`, `beyondCode`, `aboutProfessional1-3`, `aboutPersonal1-3`

#### 5. **Experience.tsx**
- **Purpose**: Work experience timeline
- **Features**:
  - Timeline design with electric-blue accent
  - Hover animations
  - Bullet-point achievements
- **Data Structure**:
  ```typescript
  const experiences = [
    {
      titleKey: 'backendMLIntern',
      companyKey: 'chinasoftIntl',
      locationKey: 'shenzhenChina',
      period: '05/2025 – 08/2025',
      descriptionKeys: ['exp1_1', 'exp1_2', ...]
    }
  ]
  ```
- **How to Add Experience**:
  1. Add entry to `experiences` array
  2. Add translations to `LanguageContext.tsx`

#### 6. **Projects.tsx**
- **Purpose**: Showcase featured projects
- **Features**:
  - Grid layout (responsive: 1/2/3 columns)
  - Technology tags
  - GitHub and Live Demo links
- **Data Structure**:
  ```typescript
  const projects = [
    {
      titleKey: 'projectIris',
      descriptionKey: 'projectIrisDesc',
      tech: ['C#', 'Unity', 'Java'],
      highlightKeys: ['proj1_1', 'proj1_2'],
      github: 'https://github.com/...',
      live: 'https://...'
    }
  ]
  ```

#### 7. **Skills.tsx**
- **Purpose**: Display technical skills and education
- **Features**:
  - 4 skill categories in 2x2 grid
  - Education section below
  - Interactive hover effects
- **Data Structure**:
  ```typescript
  const skillCategories = [
    {
      titleKey: 'aiMachineLearning',
      skills: ['Python', 'TensorFlow', ...]
    }
  ]
  ```

#### 8. **Hobbies.tsx**
- **Purpose**: Personal interests showcase
- **Features**:
  - Image-based cards with fallback icons
  - 3-column grid layout
  - Image loading states
- **Assets Required**: `/public/images/hobbies/*.jpg`

#### 9. **TechVision.tsx**
- **Purpose**: Display technical philosophy and vision
- **Features**:
  - Single-column centered layout
  - Lightbulb icon header
  - 6 paragraphs with staggered animations
  - Special styling for key points (P3, P6)
- **Translations Used**: `techVisionTitle`, `techVisionP1-P6`

### UI Enhancement Components

#### 10. **Sidebar.tsx**
- **Purpose**: Fixed navigation menu (desktop only)
- **Features**:
  - Navigation links with translations
  - Resume download button (language-aware)
  - Social media links (GitHub, LinkedIn, Email)
  - Hidden on mobile (< lg breakpoint)
- **Navigation Items**:
  ```typescript
  const navigation = [
    { key: 'about', href: '#about' },
    { key: 'experience', href: '#experience' },
    // ...
  ]
  ```

#### 11. **LanguageToggle.tsx**
- **Purpose**: Switch between English and Chinese
- **Location**: Fixed top-right corner (z-index: 50)
- **Features**:
  - Shows "中文" when English active
  - Shows "EN" when Chinese active
  - Animated entrance and hover effects

#### 12. **AuroraBackground.tsx**
- **Purpose**: Animated gradient background effect
- **Features**:
  - 3 floating colored blobs
  - CSS keyframe animations
  - Reduced motion support
- **Styling**: Defined in `app/globals.css` (lines 15-108)

#### 13. **MouseSpotlight.tsx**
- **Purpose**: Follow cursor with subtle radial gradient
- **Features**:
  - 500px radius spotlight effect
  - Non-interactive (pointer-events: none)
  - Z-index: 20 (above aurora, below content)

---

## Language System

### LanguageContext.tsx

**Purpose**: Centralized translation management

**Structure**:
```typescript
const translations = {
  en: {
    'key': 'English text',
    // ...
  },
  zh: {
    'key': '中文文本',
    // ...
  }
}
```

**Translation Categories**:
1. **Sidebar** (lines 15-23, 103-120)
2. **Hero** (lines 24-27, 111-114)
3. **About** (lines 29-37, 116-124)
4. **Experience** (lines 39-56, 126-143)
5. **Projects** (lines 58-77, 145-164)
6. **Skills** (lines 79-91, 167-178)
7. **Hobbies** (lines 92-100, 180-198)
8. **Technical Vision** (lines 102-109, 200-207)

**Usage in Components**:
```typescript
const { t, language, toggleLanguage } = useLanguage()
return <h1>{t('heroGreeting')}</h1>
```

---

## Styling and Design

### Color Scheme
Defined in `tailwind.config.ts`:
- **dark-slate**: `#1A202C` - Main background
- **electric-blue**: `#00BFFF` - Primary accent color
- **light-gray**: `#E2E8F0` - Text color

### Common Patterns

**Card Styling**:
```tsx
className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700 hover:border-electric-blue transition-all duration-300"
```

**Section Header**:
```tsx
className="text-4xl font-bold text-white mb-12 text-center"
```

**Animation Pattern**:
```tsx
initial={{ opacity: 0, y: 50 }}
animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
transition={{ duration: 0.8, delay: index * 0.2 }}
```

### Responsive Design
- **Sidebar**: Hidden below `lg` breakpoint (1024px)
- **Grid Layouts**:
  - Projects: `grid-cols-1 lg:grid-cols-2 xl:grid-cols-3`
  - Hobbies: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
  - Skills: `grid-cols-1 lg:grid-cols-2`
- **Main Content**: `ml-0 lg:ml-96` (offset for sidebar)

---

## How to Extend the Project

### Adding a New Section

**Example: Adding a "Certifications" section**

#### Step 1: Create Component
```bash
# Create new file
components/Certifications.tsx
```

```typescript
'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { Award } from 'lucide-react'

const certifications = [
  {
    titleKey: 'cert1Title',
    issuerKey: 'cert1Issuer',
    date: '2024',
    credentialUrl: 'https://...'
  }
]

export default function Certifications() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const { t } = useLanguage()

  return (
    <section id="certifications" className="py-20" ref={ref}>
      <motion.h2
        className="text-4xl font-bold text-white mb-12 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8 }}
      >
        {t('certifications')}
      </motion.h2>

      <div className="space-y-6">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700 hover:border-electric-blue transition-all duration-300"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
          >
            <div className="flex items-start gap-4">
              <Award className="text-electric-blue" size={32} />
              <div>
                <h3 className="text-xl font-bold text-white">{t(cert.titleKey)}</h3>
                <p className="text-light-gray">{t(cert.issuerKey)}</p>
                <p className="text-sm text-light-gray">{cert.date}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
```

#### Step 2: Add Translations
Edit `context/LanguageContext.tsx`:

```typescript
// In en object
'certifications': 'Certifications',
'cert1Title': 'AWS Certified Solutions Architect',
'cert1Issuer': 'Amazon Web Services',

// In zh object
'certifications': '认证证书',
'cert1Title': 'AWS认证解决方案架构师',
'cert1Issuer': '亚马逊网络服务',
```

#### Step 3: Add to Sidebar
Edit `components/Sidebar.tsx`:

```typescript
const navigation = [
  { key: 'about', href: '#about' },
  { key: 'experience', href: '#experience' },
  { key: 'projects', href: '#projects' },
  { key: 'skills', href: '#skills' },
  { key: 'certifications', href: '#certifications' },  // ADD THIS
  { key: 'hobbies', href: '#hobbies' },
  { key: 'techVision', href: '#techvision' },
]
```

#### Step 4: Import and Add to Page
Edit `app/page.tsx`:

```typescript
import Certifications from '@/components/Certifications'

// Inside main content:
<Skills />
<Certifications />  {/* ADD THIS */}
<Hobbies />
```

### Adding New Project

Edit `components/Projects.tsx`:

```typescript
const projects = [
  // ... existing projects
  {
    titleKey: 'newProjectTitle',
    descriptionKey: 'newProjectDesc',
    tech: ['React', 'Node.js', 'MongoDB'],
    highlightKeys: ['newProj_1', 'newProj_2', 'newProj_3'],
    github: 'https://github.com/username/repo',
    live: 'https://demo-url.com'
  }
]
```

Add translations to `context/LanguageContext.tsx`:
```typescript
'newProjectTitle': 'My New Project',
'newProjectDesc': 'Description of the project',
'newProj_1': 'First highlight',
'newProj_2': 'Second highlight',
```

### Adding New Experience

Edit `components/Experience.tsx`:

```typescript
const experiences = [
  // Add to beginning of array (most recent first)
  {
    titleKey: 'newJobTitle',
    companyKey: 'newCompany',
    locationKey: 'newLocation',
    period: '01/2026 – 05/2026',
    descriptionKeys: ['newExp_1', 'newExp_2', 'newExp_3']
  },
  // ... existing experiences
]
```

### Adding New Skills

Edit `components/Skills.tsx`:

```typescript
const skillCategories = [
  {
    titleKey: 'aiMachineLearning',
    skills: ['Python', 'TensorFlow', 'NewSkill']  // Add to existing array
  },
  // OR add new category
  {
    titleKey: 'cloudPlatforms',
    skills: ['AWS', 'Azure', 'GCP']
  }
]
```

### Changing Color Scheme

Edit `tailwind.config.ts`:

```typescript
colors: {
  'dark-slate': '#1A202C',
  'electric-blue': '#00FF00',  // Change to green
  'light-gray': '#E2E8F0',
  // Add new color
  'accent-purple': '#9333EA',
}
```

Then update components to use new colors:
```tsx
className="text-accent-purple hover:text-electric-blue"
```

---

## How to Shrink/Remove Sections

### Removing a Complete Section

**Example: Remove TechVision section**

#### Step 1: Remove from Page
Edit `app/page.tsx`:
```typescript
// Remove import
// import TechVision from '@/components/TechVision'

// Remove from JSX
<Hobbies />
{/* <TechVision /> */}  // Comment out or delete
```

#### Step 2: Remove from Sidebar
Edit `components/Sidebar.tsx`:
```typescript
const navigation = [
  { key: 'about', href: '#about' },
  { key: 'experience', href: '#experience' },
  { key: 'projects', href: '#projects' },
  { key: 'skills', href: '#skills' },
  { key: 'hobbies', href: '#hobbies' },
  // { key: 'techVision', href: '#techvision' },  // Remove this line
]
```

#### Step 3: (Optional) Remove Translations
Edit `context/LanguageContext.tsx`:
```typescript
// Remove or comment out:
// 'techVision': 'Technical Vision',
// 'techVisionTitle': 'My Technical Vision',
// 'techVisionP1': '...',
// ... etc
```

#### Step 4: (Optional) Delete Component File
```bash
rm components/TechVision.tsx
```

### Removing Individual Items

**Remove a Project**:
```typescript
// components/Projects.tsx
const projects = [
  // Delete or comment out the project object
  // {
  //   titleKey: 'aiDebugAssistant',
  //   ...
  // }
]
```

**Remove a Skill Category**:
```typescript
// components/Skills.tsx
const skillCategories = [
  // Comment out category
  // {
  //   titleKey: 'toolsPlatforms',
  //   skills: ['Git', 'Unity', ...]
  // }
]
```

### Removing Visual Effects

**Remove Aurora Background**:
```typescript
// app/page.tsx
// <AuroraBackground />  // Comment out

// (Optional) Delete files:
// - components/AuroraBackground.tsx
// - globals.css lines 15-108
```

**Remove Mouse Spotlight**:
```typescript
// app/page.tsx
// Remove state
// const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

// Remove event listener
// useEffect(() => { ... }, [])

// Remove component
// <MouseSpotlight mousePosition={mousePosition} />
```

### Simplifying Layout

**Make Sidebar Responsive/Mobile-Friendly**:

Currently sidebar is desktop-only. To show on mobile:
```typescript
// components/Sidebar.tsx
// Change:
className="fixed left-0 top-0 z-40 h-screen w-96 bg-dark-slate border-r border-gray-800 p-8 hidden lg:flex flex-col justify-between"

// To:
className="fixed left-0 top-0 z-40 h-screen w-full lg:w-96 bg-dark-slate border-r border-gray-800 p-8 flex flex-col justify-between"

// And update main content:
// app/page.tsx
className="flex-1 ml-0 relative z-30"  // Remove lg:ml-96
```

---

## Configuration Guide

### Favicon and PWA Icons

Icons are located in `/public/images/icons/`:
- `favicon.ico` - Main favicon
- `favicon-16x16.png` - Small favicon
- `favicon-32x32.png` - Medium favicon
- `apple-touch-icon.png` - iOS home screen icon
- `android-chrome-192x192.png` - Android small icon
- `android-chrome-512x512.png` - Android large icon
- `site.webmanifest` - PWA manifest

Configuration in `app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  icons: {
    icon: [
      { url: '/images/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      // ...
    ],
  },
  manifest: '/images/icons/site.webmanifest',
}
```

### Resume Files

Location: `/public/resume-en.pdf` and `/public/resume-zh.pdf`

Download logic in `components/Sidebar.tsx`:
```typescript
const handleDownloadResume = () => {
  const link = document.createElement('a')
  if (language === 'zh') {
    link.href = '/resume-zh.pdf'
    link.download = 'Huanfu_Li_Resume_Chinese.pdf'
  } else {
    link.href = '/resume-en.pdf'
    link.download = 'Huanfu_Li_Resume_English.pdf'
  }
  link.click()
}
```

To update resumes:
1. Replace PDF files in `/public/`
2. Keep same filenames OR update `Sidebar.tsx` paths

### Social Media Links

Edit `components/Sidebar.tsx`:
```typescript
const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/huanfuli', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/huanfu-li', icon: Linkedin },
  { name: 'Email', href: 'mailto:huanfuli4408@gmail.com', icon: Mail },
]
```

To add more platforms:
1. Import icon from `lucide-react`
2. Add to `socialLinks` array

### Profile Image

Location: `/public/images/profile.png`

Fallback behavior in `components/Hero.tsx`:
- Shows initials "HL" if image fails to load
- Gradient background: `from-electric-blue to-blue-600`

To change:
1. Replace `/public/images/profile.png`
2. Update fallback initials in `Hero.tsx` line 35

### Google Fonts

Current font: **Inter**

Configuration in `app/layout.tsx`:
```typescript
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

// Applied in body:
<body className={inter.className}>
```

To change font:
```typescript
import { Roboto } from 'next/font/google'
const roboto = Roboto({ weight: ['400', '700'], subsets: ['latin'] })
```

---

## Development Workflow

### Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

### Development Server

- **Local**: http://localhost:3000
- **Network**: Available on local network
- **Hot Reload**: Enabled (Turbopack in Next.js 16)

### File Watching

Next.js automatically watches:
- `/app/**/*.tsx`
- `/components/**/*.tsx`
- `/context/**/*.tsx`
- `tailwind.config.ts`
- `globals.css`

Changes trigger automatic recompilation.

### Adding Dependencies

```bash
# Add production dependency
npm install package-name

# Add dev dependency
npm install --save-dev package-name
```

Common additions:
- Icons: `npm install lucide-react`
- Animations: `npm install framer-motion`
- Forms: `npm install react-hook-form`
- State: `npm install zustand`

---

## Best Practices

### Component Structure

1. **Always use 'use client' directive** for interactive components
2. **Import order**:
   - React/Next.js imports
   - Third-party libraries
   - Local components/utilities
   - Styles
3. **Define data outside component** (e.g., `const projects = [...]`)
4. **Use TypeScript interfaces** for props

Example:
```typescript
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/context/LanguageContext'

interface MyComponentProps {
  title: string
  items: string[]
}

const data = [/* ... */]

export default function MyComponent({ title, items }: MyComponentProps) {
  // Component logic
}
```

### Animation Patterns

**Standard entrance animation**:
```typescript
const ref = useRef(null)
const isInView = useInView(ref, { once: true })

<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
  transition={{ duration: 0.8 }}
>
```

**Staggered items**:
```typescript
{items.map((item, index) => (
  <motion.div
    key={index}
    transition={{ duration: 0.8, delay: index * 0.2 }}
  >
))}
```

### Translation Management

1. **Use semantic keys**: `aboutProfessional1` not `text1`
2. **Group by section**: Organize translations logically
3. **Keep translations in sync**: Always add both EN and ZH
4. **Use consistent punctuation**: Match quotes and apostrophes

### Image Handling

1. **Always provide fallbacks** (see Hero.tsx, Hobbies.tsx)
2. **Use Next/Image** for optimization
3. **Set priority** for above-fold images
4. **Handle loading states**:
   ```typescript
   const [imageLoaded, setImageLoaded] = useState(false)
   <Image onLoad={() => setImageLoaded(true)} />
   ```

### Responsive Design

1. **Mobile-first approach**: Start with mobile styles
2. **Use Tailwind breakpoints**:
   - `sm:` - 640px
   - `md:` - 768px
   - `lg:` - 1024px
   - `xl:` - 1280px
3. **Test at multiple breakpoints**
4. **Hide non-essential elements on mobile** (e.g., sidebar)

---

## Troubleshooting

### Common Issues

#### Port Already in Use
```
⚠ Port 3000 is in use by process 26883
```
**Solution**:
```bash
# Find and kill process
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

#### Module Not Found
```
Cannot find module '@/components/MyComponent'
```
**Solution**:
1. Check file exists in `/components/`
2. Verify import path uses `@/` prefix
3. Restart dev server

#### Translation Key Missing
Component shows key instead of text (e.g., "heroGreeting")

**Solution**:
1. Check `LanguageContext.tsx` has key in both `en` and `zh`
2. Verify exact key spelling
3. Check console for errors

#### Images Not Loading
**Solution**:
1. Verify file exists in `/public/images/`
2. Check file path (case-sensitive)
3. Ensure file extensions match (`.jpg` vs `.png`)
4. Check image optimization settings

#### Aurora Background Not Animating
**Solution**:
1. Check `globals.css` includes aurora animations
2. Verify `AuroraBackground.tsx` imported in `page.tsx`
3. Check browser doesn't have `prefers-reduced-motion`
4. Clear `.next` cache: `rm -rf .next`

#### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

#### TypeScript Errors
```bash
# Check for type errors
npx tsc --noEmit

# Common fixes:
# 1. Add type annotations
# 2. Install missing @types packages
# 3. Check tsconfig.json settings
```

---

## Deployment Checklist

### Before Deploying

- [ ] Update all translations (EN + ZH)
- [ ] Test both language versions
- [ ] Verify all images load
- [ ] Check resume PDFs are current
- [ ] Update social media links
- [ ] Test on mobile devices
- [ ] Run `npm run lint`
- [ ] Run `npm run build` successfully
- [ ] Test production build locally (`npm start`)
- [ ] Update metadata in `app/layout.tsx`
- [ ] Optimize images (compress large files)

### Deployment Platforms

**Vercel (Recommended)**:
```bash
npm install -g vercel
vercel
```

**Netlify**:
```bash
npm run build
# Deploy /out directory
```

**Custom Server**:
```bash
npm run build
npm start
# Use PM2 or similar for process management
```

### Environment Variables

If needed, create `.env.local`:
```
NEXT_PUBLIC_API_URL=https://...
```

Access in code:
```typescript
const apiUrl = process.env.NEXT_PUBLIC_API_URL
```

---

## Maintenance Guide

### Regular Updates

**Monthly**:
- Update dependencies: `npm update`
- Check for security vulnerabilities: `npm audit`
- Review and update content

**Quarterly**:
- Update major dependencies
- Review and optimize images
- Check analytics and performance

**Annually**:
- Update resume PDFs
- Refresh project showcase
- Update experience section
- Review technical vision

### Performance Optimization

1. **Image Optimization**:
   ```bash
   # Use next-gen formats (WebP, AVIF)
   # Compress images before upload
   # Use appropriate sizes
   ```

2. **Code Splitting**:
   ```typescript
   // Use dynamic imports for large components
   const HeavyComponent = dynamic(() => import('@/components/Heavy'))
   ```

3. **Font Optimization**:
   - Use `font-display: swap`
   - Subset fonts if possible
   - Consider variable fonts

---

## Contact & Support

**Website Owner**: Huanfu Li
- GitHub: https://github.com/huanfuli
- LinkedIn: https://linkedin.com/in/huanfu-li
- Email: huanfuli4408@gmail.com

**Framework Documentation**:
- Next.js: https://nextjs.org/docs
- React: https://react.dev
- Framer Motion: https://www.framer.com/motion
- Tailwind CSS: https://tailwindcss.com/docs

---

## Version History

- **v1.0.0** (2025-11-03)
  - Initial project setup
  - All core sections implemented
  - Bilingual support (EN/ZH)
  - Full responsive design
  - Technical Vision section added
  - Project Management documentation created

---

**Last Updated**: November 3, 2025
**Document Version**: 1.0
**Next Review Date**: February 2026
