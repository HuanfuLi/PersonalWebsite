'use client'

import { motion } from 'framer-motion'

interface SectionHeaderProps {
  index: string
  title: string
  inView: boolean
}

/**
 * Mono-label section header: `01 · about` style. The index/eyebrow carries
 * real document structure rather than decoration.
 */
export default function SectionHeader({ index, title, inView }: SectionHeaderProps) {
  return (
    <motion.div
      className="mb-10"
      initial={{ opacity: 0, y: 8 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-baseline gap-3 font-mono text-[11px] tracking-widest text-signal-dim mb-3">
        <span className="text-signal">{index}</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <h2 className="font-mono text-2xl md:text-3xl font-semibold text-text tracking-tight">
        {title}
      </h2>
    </motion.div>
  )
}
