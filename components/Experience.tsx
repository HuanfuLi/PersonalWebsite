'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'

const experiences = [
  {
    titleKey: 'backendMLIntern',
    companyKey: 'chinasoftIntl',
    locationKey: 'shenzhenChina',
    period: '05/2025 – 08/2025',
    descriptionKeys: ['exp1_1', 'exp1_2', 'exp1_3', 'exp1_4']
  },
  {
    titleKey: 'researcherTitle',
    companyKey: 'datamineProject',
    locationKey: 'westLafayetteUS',
    period: '08/2024 – 12/2024',
    descriptionKeys: ['exp2_1', 'exp2_2', 'exp2_3', 'exp2_4']
  }
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const { t } = useLanguage()

  return (
    <section id="experience" className="py-20" ref={ref}>
      <motion.h2
        className="text-4xl font-bold text-white mb-12 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8 }}
      >
        {t('experienceResearch')}
      </motion.h2>

      <div className="space-y-12">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="relative pl-8 border-l-2 border-electric-blue group"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="absolute -left-2 top-0 w-4 h-4 bg-electric-blue rounded-full"></div>
            
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700 group-hover:border-electric-blue transition-all duration-300">
              <h3 className="text-xl font-bold text-white mb-2">{t(exp.titleKey)}</h3>
              <h4 className="text-electric-blue font-semibold mb-1">{t(exp.companyKey)}</h4>
              <div className="flex justify-between items-center mb-4 text-light-gray">
                <span>{t(exp.locationKey)}</span>
                <span>{exp.period}</span>
              </div>
              
              <ul className="space-y-2 text-light-gray">
                {exp.descriptionKeys.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-electric-blue mr-2 mt-1">•</span>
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