'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()
  const [showFallback, setShowFallback] = useState(true)

  // Status readout lines — the "boot" that dramatizes local-first
  const readout: [string, string][] = [
    ['runtime', 'local-first'],
    ['projects', '8 shipped'],
    ['inference', 'on-device'],
    ['cloud calls', '0'],
    ['status', 'available'],
  ]

  return (
    <section className="min-h-[calc(100vh-2.25rem)] flex flex-col justify-center py-20">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-5 mb-10"
      >
        <div className="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-sm border border-line overflow-hidden relative">
          {showFallback && (
            <div className="w-full h-full bg-surface-2 flex items-center justify-center">
              <span className="font-mono text-2xl md:text-3xl font-semibold text-signal">
                HL
              </span>
            </div>
          )}
          <Image
            src="/images/profile.png"
            alt="Huanfu Li"
            fill
            className={`object-cover transition-opacity duration-300 ${
              !showFallback ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setShowFallback(false)}
            onError={() => setShowFallback(true)}
            priority
          />
        </div>
        <div className="font-mono text-[11px] text-signal-dim tracking-widest leading-relaxed">
          <p>{'//'} session</p>
          <p className="text-muted">
            <span className="text-ok">●</span> connected
          </p>
        </div>
      </motion.div>

      <motion.h1
        className="font-mono text-4xl lg:text-6xl font-semibold text-text mb-6 tracking-tight"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        {t('heroGreeting')}
      </motion.h1>

      <motion.p
        className="font-sans text-lg lg:text-xl text-muted max-w-2xl mb-10 leading-relaxed"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {t('heroSubtitle')}
      </motion.p>

      {/* Status readout — reveals line by line on load */}
      <motion.div
        className="border border-line bg-surface/60 p-5 mb-10 font-mono text-sm max-w-md"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
      >
        {readout.map(([label, value], i) => (
          <motion.div
            key={label}
            className="flex items-center justify-between py-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.6 + i * 0.12 }}
          >
            <span className="text-signal-dim">
              <span className="text-signal mr-2">›</span>
              {label}
            </span>
            <span className="text-text">{value}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.2 }}
      >
        <a
          href="#about"
          className="inline-flex items-center gap-2 border border-signal/60 hover:border-signal hover:bg-signal/10 text-signal px-5 py-2.5 font-mono text-sm transition-colors duration-200"
        >
          ./about
          <span className="animate-blink">_</span>
        </a>
      </motion.div>
    </section>
  )
}
