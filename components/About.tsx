'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import SectionHeader from './SectionHeader'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { t } = useLanguage()

  const columns = [
    {
      label: 'professional',
      title: t('professionalBackground'),
      body: [t('aboutProfessional1'), t('aboutProfessional2'), t('aboutProfessional3')],
    },
    {
      label: 'personal',
      title: t('beyondCode'),
      body: [t('aboutPersonal1'), t('aboutPersonal2'), t('aboutPersonal3')],
    },
  ]

  return (
    <section id="about" className="py-20 scroll-mt-12" ref={ref}>
      <SectionHeader index="01" title={t('about')} inView={isInView} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-line border border-line">
        {columns.map((col, index) => (
          <motion.div
            key={col.label}
            className="bg-ink p-6 lg:p-7"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
          >
            <p className="font-mono text-[11px] text-signal-dim tracking-widest mb-2">
              {'//'} {col.label}
            </p>
            <h3 className="font-mono text-lg font-semibold text-signal mb-5">
              {col.title}
            </h3>
            <div className="space-y-4 font-sans text-[15px] text-muted leading-relaxed">
              {col.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
