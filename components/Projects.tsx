'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Github, ExternalLink } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

const projects = [
  {
    titleKey: 'projectIris',
    descriptionKey: 'projectIrisDesc',
    tech: ['C#', 'Unity', 'Java', 'Android', 'Gemini Live API', 'Meta Quest 3'],
    highlightKeys: ['proj1_1', 'proj1_2', 'proj1_3'],
    // github: 'https://github.com/huanfuli',
    live: 'https://drive.google.com/file/d/1zAY7bSF2Lcwo9AkYItAkRr9RLYd6cD9S/view?usp=sharing'
  },
  {
    titleKey: 'stockPrediction',
    descriptionKey: 'stockDesc',
    tech: ['Python', 'Transformer', 'PyTorch', 'Optuna'],
    highlightKeys: ['proj2_1', 'proj2_2', 'proj2_3'],
    github: 'https://github.com/HuanfuLi/TransformerBitcoinPrediction',
    live: null
  },
  {
    titleKey: 'aiDebugAssistant',
    descriptionKey: 'aiDebugDesc',
    tech: ['Java', 'DeepSeek R1', 'MySQL', 'LM Studio'],
    highlightKeys: ['proj3_1', 'proj3_2', 'proj3_3', 'proj3_4'],
    github: 'https://github.com/HuanfuLi/AICodeDebugAssistant',
    live: 'https://drive.google.com/file/d/1uU3Su2DSkXuzQOyj_L147tQO30gEet8-/view?usp=sharing'
  }
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const { t } = useLanguage()

  return (
    <section id="projects" className="py-20" ref={ref}>
      <motion.h2
        className="text-4xl font-bold text-white mb-12 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8 }}
      >
        {t('featuredProjects')}
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="group relative"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 border border-gray-700 h-full hover:border-electric-blue transition-all duration-300">
              <h3 className="text-xl font-bold text-white mb-3">{t(project.titleKey)}</h3>
              <p className="text-light-gray mb-4">{t(project.descriptionKey)}</p>
              
              <ul className="space-y-1 mb-4 text-sm text-light-gray">
                {project.highlightKeys.map((highlight, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-electric-blue mr-2 mt-1">•</span>
                    <span>{t(highlight)}</span>
                  </li>
                ))}
              </ul>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs bg-electric-blue/20 text-electric-blue rounded-full border border-electric-blue/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-light-gray hover:text-electric-blue transition-colors"
                  >
                    <Github size={20} />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-light-gray hover:text-electric-blue transition-colors"
                  >
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}