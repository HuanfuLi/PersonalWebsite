'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import SectionHeader from './SectionHeader'

const experiences = [
  {
    titleKey: 'backendMLIntern',
    companyKey: 'chinasoftIntl',
    locationKey: 'shenzhenChina',
    period: '05/2025 – 08/2025',
    descriptionKeys: ['exp1_1', 'exp1_2', 'exp1_3', 'exp1_4'],
  },
  {
    titleKey: 'researcherTitle',
    companyKey: 'datamineProject',
    locationKey: 'westLafayetteUS',
    period: '08/2024 – 12/2024',
    descriptionKeys: ['exp2_1', 'exp2_2', 'exp2_3', 'exp2_4'],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { t } = useLanguage()

  return (
    <section id="experience" className="py-20 scroll-mt-12" ref={ref}>
      <SectionHeader index="02" title={t('experienceResearch')} inView={isInView} />

      <div className="border-l border-line ml-1.5">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="relative pl-7 pb-12 last:pb-0"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
          >
            <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-signal" />

            <div className="border border-line bg-surface/40 p-6 hover:border-signal/50 transition-colors duration-200">
              <div className="flex items-center justify-between gap-4 mb-3 font-mono text-[11px] text-muted">
                <span>{t(exp.locationKey)}</span>
                <span className="text-signal">{exp.period}</span>
              </div>
              <h3 className="font-mono text-base font-semibold text-text mb-1">
                {t(exp.titleKey)}
              </h3>
              <h4 className="font-mono text-sm text-signal mb-4">{t(exp.companyKey)}</h4>

              <ul className="space-y-2 font-sans text-[15px] text-muted leading-relaxed">
                {exp.descriptionKeys.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-signal-dim font-mono mt-1 text-xs shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
