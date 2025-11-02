'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const { t } = useLanguage()

  return (
    <section id="about" className="py-20" ref={ref}>
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <h2 className="text-3xl font-bold text-white mb-6">{t('professionalBackground')}</h2>
          <div className="space-y-4 text-light-gray leading-relaxed">
            <p>{t('aboutProfessional1')}</p>
            <p>{t('aboutProfessional2')}</p>
            <p>{t('aboutProfessional3')}</p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-white mb-6">{t('beyondCode')}</h2>
          <div className="space-y-4 text-light-gray leading-relaxed">
            <p>{t('aboutPersonal1')}</p>
            <p>{t('aboutPersonal2')}</p>
            <p>{t('aboutPersonal3')}</p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}