'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Github, ArrowUpRight } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import SectionHeader from './SectionHeader'

const featuredProjects = [
  {
    titleKey: 'mrPilipala',
    descriptionKey: 'mrPilipalaDesc',
    tech: ['Vanilla JS', 'Vercel Edge', 'KV/Redis', 'Web APIs', 'Meta Ray-Ban Display'],
    highlightKeys: ['mrPilipala_1', 'mrPilipala_2', 'mrPilipala_3', 'mrPilipala_4'],
    github: 'https://github.com/HuanfuLi/MR-Pilipala',
    live: 'https://mr-pilipala.vercel.app',
  },
  {
    titleKey: 'trellis',
    descriptionKey: 'trellisDesc',
    tech: ['React 19', 'TypeScript', 'Capacitor', 'SQLite', 'Mind Elixir', 'LLM Providers'],
    highlightKeys: ['trellis_1', 'trellis_2', 'trellis_3', 'trellis_4'],
    github: 'https://github.com/HuanfuLi/Trellis---Curiosity-with-Memory-Retention',
    live: null,
  },
  {
    titleKey: 'policyLab',
    descriptionKey: 'policyLabDesc',
    tech: ['TypeScript', 'React', 'Express', 'SQLite', 'Drizzle', 'Recharts', 'SSE'],
    highlightKeys: ['policyLab_1', 'policyLab_2', 'policyLab_3', 'policyLab_4'],
    github: 'https://github.com/HuanfuLi/PolicyLab',
    live: null,
  },
  {
    titleKey: 'openAgenticVTuber',
    descriptionKey: 'openAgenticVTuberDesc',
    tech: ['Electron', 'React', 'Python', 'FastAPI', 'LiteLLM', 'Pydantic', 'VTube Studio'],
    highlightKeys: ['openAgenticVTuber_1', 'openAgenticVTuber_2', 'openAgenticVTuber_3', 'openAgenticVTuber_4'],
    github: 'https://github.com/HuanfuLi/OpenAgenticVTuber',
    live: null,
  },
  {
    titleKey: 'idealWorld',
    descriptionKey: 'idealWorldDesc',
    tech: ['TypeScript', 'React', 'Express', 'Zustand', 'SQLite', 'SSE'],
    highlightKeys: ['idealWorld_1', 'idealWorld_2', 'idealWorld_3', 'idealWorld_4'],
    github: 'https://github.com/HuanfuLi/IdealWorld',
    live: null,
  },
  {
    titleKey: 'projectIris',
    descriptionKey: 'projectIrisDesc',
    tech: ['C#', 'Unity', 'Java', 'Android', 'Gemini Live API', 'Meta Quest 3'],
    highlightKeys: ['proj1_1', 'proj1_2', 'proj1_3'],
    github: null,
    live: 'https://drive.google.com/file/d/1zAY7bSF2Lcwo9AkYItAkRr9RLYd6cD9S/view?usp=sharing',
  },
]

const earlierProjects = [
  {
    titleKey: 'stockPrediction',
    descriptionKey: 'stockDesc',
    tech: ['Python', 'Transformer', 'PyTorch', 'Optuna'],
    highlightKeys: ['proj2_1', 'proj2_2', 'proj2_3'],
    github: 'https://github.com/HuanfuLi/TransformerBitcoinPrediction',
    live: null,
  },
  {
    titleKey: 'aiDebugAssistant',
    descriptionKey: 'aiDebugDesc',
    tech: ['Java', 'DeepSeek R1', 'MySQL', 'LM Studio'],
    highlightKeys: ['proj3_1', 'proj3_2', 'proj3_3', 'proj3_4'],
    github: 'https://github.com/HuanfuLi/AICodeDebugAssistant',
    live: 'https://drive.google.com/file/d/1uU3Su2DSkXuzQOyj_L147tQO30gEet8-/view?usp=sharing',
  },
]

type Project = (typeof featuredProjects)[number]

function ProjectCard({
  project,
  id,
  inView,
  delay,
}: {
  project: Project
  id: string
  inView: boolean
  delay: number
}) {
  const { t } = useLanguage()

  return (
    <motion.article
      className="group flex flex-col border border-line bg-surface/40 p-6 h-full hover:border-signal/50 transition-colors duration-200"
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.45, delay }}
    >
      <div className="flex items-center justify-between mb-4 font-mono text-[11px] text-signal-dim">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
          {id}
        </span>
        {project.live && <span className="text-ok tracking-widest">live</span>}
      </div>

      <h3 className="font-mono text-lg font-semibold text-text mb-3">
        {t(project.titleKey)}
      </h3>
      <p className="font-sans text-[15px] text-muted leading-relaxed mb-4">
        {t(project.descriptionKey)}
      </p>

      <ul className="space-y-1.5 mb-5 font-sans text-sm text-muted">
        {project.highlightKeys.map((highlight, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="text-signal-dim font-mono mt-0.5 text-xs shrink-0">›</span>
            <span>{t(highlight)}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-x-3 gap-y-1.5 mb-5 mt-auto font-mono text-[11px] text-muted">
        {project.tech.map((tech, i) => (
          <span key={i}>
            <span className="text-signal-dim mr-1">+</span>
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-5 pt-4 border-t border-line font-mono text-xs">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-muted hover:text-signal transition-colors duration-200"
          >
            <Github size={14} /> source
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-muted hover:text-signal transition-colors duration-200"
          >
            live <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { t } = useLanguage()

  return (
    <section id="projects" className="py-20 scroll-mt-12" ref={ref}>
      <SectionHeader index="03" title={t('featuredProjects')} inView={isInView} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.titleKey}
            project={project}
            id={`proc.${String(index + 1).padStart(2, '0')}`}
            inView={isInView}
            delay={index * 0.08}
          />
        ))}
      </div>

      <div className="flex items-baseline gap-3 font-mono text-[11px] tracking-widest text-signal-dim mt-16 mb-8">
        <span className="text-signal">{'//'}</span>
        <span className="text-muted uppercase">{t('earlierProjects')}</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {earlierProjects.map((project, index) => (
          <ProjectCard
            key={project.titleKey}
            project={project}
            id={`proc.${String(featuredProjects.length + index + 1).padStart(2, '0')}`}
            inView={isInView}
            delay={0.1 + index * 0.08}
          />
        ))}
      </div>
    </section>
  )
}
