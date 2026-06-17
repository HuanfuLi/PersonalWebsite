'use client'

import { useLanguage } from '@/context/LanguageContext'

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage()

  return (
    <button
      onClick={toggleLanguage}
      className="font-mono text-[11px] tracking-wide text-muted hover:text-signal transition-colors duration-200 ml-1"
      aria-label={language === 'en' ? 'Switch to Chinese' : 'Switch to English'}
    >
      <span className={language === 'en' ? 'text-signal' : ''}>EN</span>
      <span className="text-line mx-1">/</span>
      <span className={language === 'zh' ? 'text-signal' : ''}>中文</span>
    </button>
  )
}
