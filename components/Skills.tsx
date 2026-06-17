'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import SectionHeader from './SectionHeader'

const skillCategories = [
  {
    titleKey: 'aiMachineLearning',
    skills: ['Python', 'PyTorch', 'LLM Agents', 'Multi-Agent Simulation', 'Local LLMs', 'LiteLLM', 'STT/TTS', 'Gemini Live', 'Transformer', 'Optuna'],
  },
  {
    titleKey: 'backendDatabase',
    skills: ['TypeScript', 'Java', 'Python', 'Express', 'FastAPI', 'SQL', 'SQLite', 'Drizzle ORM', 'MySQL', 'Server-Sent Events', 'REST API'],
  },
  {
    titleKey: 'frontendOthers',
    skills: ['JavaScript', 'React', 'Next.js', 'Vite', 'Electron', 'Capacitor', 'Zustand', 'Tailwind CSS', 'Framer Motion', 'Recharts'],
  },
  {
    titleKey: 'toolsPlatforms',
    skills: ['Git', 'Docker', 'Vercel Edge', 'VTube Studio', 'Meta Ray-Ban Display', 'Meta Quest 3', 'Unity', 'Linux', 'Pydantic', 'Kanban'],
  },
]

// Newest first
const education: {
  schoolKey: string
  degreeKey: string
  period: string
  minorKey?: string
  gpaKey?: string
  honorsKey?: string
}[] = [
  {
    schoolKey: 'ucsd',
    degreeKey: 'msComputer',
    period: '09/2026 – present',
  },
  {
    schoolKey: 'purdueUniversity',
    degreeKey: 'bsComputer',
    period: '08/2022 – 05/2026',
    minorKey: 'minorPolitical',
    gpaKey: 'gpa',
    honorsKey: 'deansHonors',
  },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { t } = useLanguage()

  return (
    <section id="skills" className="py-20 scroll-mt-12" ref={ref}>
      <SectionHeader index="04" title={t('techStack')} inView={isInView} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.titleKey}
            className="border border-line bg-surface/40 p-6"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <h3 className="font-mono text-sm font-semibold text-signal mb-4">
              <span className="text-signal-dim mr-2">{'//'}</span>
              {t(category.titleKey)}
            </h3>
            <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[13px] text-muted">
              {category.skills.map((skill, i) => (
                <span
                  key={i}
                  className="hover:text-text transition-colors duration-200"
                >
                  <span className="text-signal-dim mr-1.5">+</span>
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-12"
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.45, delay: 0.3 }}
      >
        <p className="font-mono text-[11px] text-signal-dim tracking-widest mb-4">
          {'//'} {t('education')}
        </p>
        <div className="grid grid-cols-1 gap-px bg-line border border-line">
          {education.map((edu) => (
            <div key={edu.schoolKey} className="bg-ink p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <h4 className="font-mono text-base font-semibold text-text">
                  {t(edu.schoolKey)}
                </h4>
                <span className="font-mono text-xs text-signal">{edu.period}</span>
              </div>
              <p className="font-sans text-[15px] text-muted">{t(edu.degreeKey)}</p>
              {edu.minorKey && (
                <p className="font-sans text-[15px] text-muted">{t(edu.minorKey)}</p>
              )}
              {(edu.gpaKey || edu.honorsKey) && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs mt-3">
                  {edu.gpaKey && <span className="text-signal">{t(edu.gpaKey)}</span>}
                  {edu.gpaKey && edu.honorsKey && <span className="text-line">·</span>}
                  {edu.honorsKey && <span className="text-muted">{t(edu.honorsKey)}</span>}
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
