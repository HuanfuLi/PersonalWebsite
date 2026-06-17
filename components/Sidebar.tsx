'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDownToLine } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

const navigation = [
  { key: 'about', href: '#about', n: '01' },
  { key: 'experience', href: '#experience', n: '02' },
  { key: 'projects', href: '#projects', n: '03' },
  { key: 'skills', href: '#skills', n: '04' },
  { key: 'hobbies', href: '#hobbies', n: '05' },
  { key: 'techVision', href: '#techvision', n: '06' },
]

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/huanfuli', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/huanfu-li', icon: Linkedin },
  { name: 'Email', href: 'mailto:huanfuli4408@gmail.com', icon: Mail },
]

export default function Sidebar() {
  const { t, language } = useLanguage()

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

  return (
    <aside className="fixed left-0 top-9 z-40 h-[calc(100vh-2.25rem)] w-80 bg-ink border-r border-line px-7 py-8 hidden lg:flex flex-col justify-between">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-[11px] text-signal-dim mb-3 tracking-wide">
            {'//'} runtime
          </p>
          <h1 className="font-mono text-2xl font-semibold text-text mb-2 tracking-tight">
            {t('name')}
          </h1>
          <h2 className="font-mono text-sm text-signal mb-8 leading-snug">
            {t('title')}
          </h2>
        </motion.div>

        <nav className="space-y-0.5 mb-8 border-t border-line pt-5">
          {navigation.map((item, index) => (
            <motion.a
              key={item.key}
              href={item.href}
              className="group flex items-center gap-3 py-1.5 font-mono text-sm text-muted hover:text-text transition-colors duration-200"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
            >
              <span className="text-signal-dim group-hover:text-signal transition-colors duration-200">
                {item.n}
              </span>
              <span className="text-line group-hover:text-signal transition-colors duration-200">
                ›
              </span>
              {t(item.key)}
            </motion.a>
          ))}
        </nav>

        <motion.button
          onClick={handleDownloadResume}
          className="group flex items-center gap-2 border border-line hover:border-signal px-4 py-2.5 font-mono text-xs text-text hover:text-signal transition-colors duration-200"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <ArrowDownToLine size={15} className="text-signal" />
          {t('downloadResume')}
        </motion.button>
      </div>

      <motion.div
        className="border-t border-line pt-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        <p className="font-mono text-[11px] text-signal-dim mb-3 tracking-wide">
          {'//'} connect
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="text-muted hover:text-signal transition-colors duration-200"
            >
              <link.icon size={18} strokeWidth={1.75} />
            </a>
          ))}
        </div>
      </motion.div>
    </aside>
  )
}
