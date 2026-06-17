'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { Camera, Printer, Car } from 'lucide-react'
import SectionHeader from './SectionHeader'

const hobbies = [
  { titleKey: 'photography', descriptionKey: 'photographyDesc', icon: Camera, imageSrc: '/images/hobbies/photography.jpg' },
  { titleKey: '3dPrinting', descriptionKey: '3dPrintingDesc', icon: Printer, imageSrc: '/images/hobbies/3d_printing.jpg' },
  { titleKey: 'racingCars', descriptionKey: 'racingCarsDesc', icon: Car, imageSrc: '/images/hobbies/racing_car.jpg' },
]

export default function Hobbies() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { t } = useLanguage()
  const [loaded, setLoaded] = useState<boolean[]>([false, false, false])

  const handleLoad = (index: number) =>
    setLoaded((prev) => prev.map((v, i) => (i === index ? true : v)))

  return (
    <section id="hobbies" className="py-20 scroll-mt-12" ref={ref}>
      <SectionHeader index="05" title={t('hobbies')} inView={isInView} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {hobbies.map((hobby, index) => (
          <motion.div
            key={hobby.titleKey}
            className="group border border-line bg-surface/40 overflow-hidden hover:border-signal/50 transition-colors duration-200"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
          >
            <div className="relative w-full aspect-[4/3] bg-surface-2 overflow-hidden">
              {!loaded[index] && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <hobby.icon size={40} className="text-signal-dim" strokeWidth={1.5} />
                </div>
              )}
              <Image
                src={hobby.imageSrc}
                alt={t(hobby.titleKey)}
                fill
                className={`object-cover transition-all duration-500 grayscale group-hover:grayscale-0 ${
                  loaded[index] ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => handleLoad(index)}
              />
            </div>

            <div className="p-5">
              <h3 className="font-mono text-base font-semibold text-text mb-2 flex items-center gap-2">
                <span className="text-signal-dim text-xs">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {t(hobby.titleKey)}
              </h3>
              <p className="font-sans text-sm text-muted leading-relaxed">
                {t(hobby.descriptionKey)}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
