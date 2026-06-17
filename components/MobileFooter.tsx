'use client'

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

/**
 * Mobile-only equivalent of the desktop status panel: keeps navigation,
 * résumé, and social links reachable on small screens where the sidebar
 * is hidden.
 */
export default function MobileFooter() {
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
    <div className="lg:hidden border-t border-line pt-8 mt-4">
      <p className="font-mono text-[11px] text-signal-dim tracking-widest mb-4">
        {'//'} navigate
      </p>
      <nav className="grid grid-cols-2 gap-y-2 mb-8">
        {navigation.map((item) => (
          <a
            key={item.key}
            href={item.href}
            className="group flex items-center gap-2.5 font-mono text-sm text-muted hover:text-text transition-colors duration-200"
          >
            <span className="text-signal-dim">{item.n}</span>
            <span className="text-line group-hover:text-signal transition-colors duration-200">
              ›
            </span>
            {t(item.key)}
          </a>
        ))}
      </nav>

      <button
        onClick={handleDownloadResume}
        className="flex items-center gap-2 border border-line hover:border-signal px-4 py-2.5 font-mono text-xs text-text hover:text-signal transition-colors duration-200 mb-8"
      >
        <ArrowDownToLine size={15} className="text-signal" />
        {t('downloadResume')}
      </button>

      <p className="font-mono text-[11px] text-signal-dim tracking-widest mb-3">
        {'//'} connect
      </p>
      <div className="flex items-center gap-5">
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
    </div>
  )
}
