'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import SectionHeader from './SectionHeader'

export default function TechVision() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { t } = useLanguage()

  // Paragraph keys with the emphasis the original design encoded
  const paragraphs: { key: string; emphasis?: 'strong' | 'signal' }[] = [
    { key: 'techVisionP1' },
    { key: 'techVisionP2' },
    { key: 'techVisionP3', emphasis: 'strong' },
    { key: 'techVisionP4' },
    { key: 'techVisionP5' },
    { key: 'techVisionP6', emphasis: 'signal' },
    { key: 'techVisionP7' },
  ]

  return (
    <section id="techvision" className="py-20 scroll-mt-12" ref={ref}>
      <SectionHeader index="06" title={t('techVisionTitle')} inView={isInView} />

      <motion.div
        className="border-l-2 border-signal/40 pl-6"
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.5 }}
      >
        <div className="space-y-5">
          {paragraphs.map((p, i) => (
            <motion.p
              key={p.key}
              initial={{ opacity: 0, x: -8 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
              className={
                p.emphasis === 'signal'
                  ? 'font-mono text-base text-signal leading-relaxed'
                  : p.emphasis === 'strong'
                    ? 'font-sans text-lg text-text font-medium leading-relaxed'
                    : 'font-sans text-[17px] text-muted leading-relaxed'
              }
            >
              {t(p.key)}
            </motion.p>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
