'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'

const skillCategories = [
  {
    titleKey: 'aiMachineLearning',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'On-Device LLM', 'Gemini Live','LSTM', 'Transformer', 'Optuna']
  },
  {
    titleKey: 'backendDatabase',
    skills: ['Java', 'C', 'C++', 'C#','SpringBoot', 'SQL', 'MySQL', 'Docker', 'REST API']
  },
  {
    titleKey: 'frontendOthers',
    skills: ['JavaScript', 'React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion']
  },
  {
    titleKey: 'toolsPlatforms',
    skills: ['Git', 'Unity', 'Linux', 'vSphere', 'Jupyter Notebook', 'Tableau', 'Kanban']
  }
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const { t } = useLanguage()

  return (
    <section id="skills" className="py-20" ref={ref}>
      <motion.h2
        className="text-4xl font-bold text-white mb-12 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8 }}
      >
        {t('techStack')}
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
          >
            <h3 className="text-xl font-bold text-white mb-4">{t(category.titleKey)}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, i) => (
                <motion.span
                  key={i}
                  className="px-3 py-2 bg-electric-blue/10 text-light-gray rounded-md border border-electric-blue/30 hover:bg-electric-blue/20 hover:text-electric-blue transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-16 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <h3 className="text-2xl font-bold text-white mb-6">{t('education')}</h3>
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700 max-w-2xl mx-auto">
          <h4 className="text-xl font-bold text-electric-blue mb-2">{t('purdueUniversity')}</h4>
          <p className="text-light-gray mb-1">{t('bsComputer')}</p>
          <p className="text-light-gray mb-1">{t('minorPolitical')}</p>
          <p className="text-light-gray mb-2">08/2022 – 05/2026</p>
          <p className="text-white font-semibold">{t('gpa')}</p>
          <p className="text-light-gray text-sm">{t('deansHonors')}</p>
        </div>
      </motion.div>
    </section>
  )
}