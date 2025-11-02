'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import Image from 'next/image'
import { Camera, Printer, Car } from 'lucide-react'

const hobbies = [
  {
    titleKey: 'photography',
    descriptionKey: 'photographyDesc',
    icon: Camera,
    imageSrc: '/images/hobbies/photography.jpg'
  },
  {
    titleKey: '3dPrinting',
    descriptionKey: '3dPrintingDesc',
    icon: Printer,
    imageSrc: '/images/hobbies/3d_printing.jpg'
  },
  {
    titleKey: 'racingCars',
    descriptionKey: 'racingCarsDesc',
    icon: Car,
    imageSrc: '/images/hobbies/racing_car.jpg'
  }
]

export default function Hobbies() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const { t } = useLanguage()
  const [imageLoadStates, setImageLoadStates] = useState<boolean[]>([false, false, false])

  const handleImageLoad = (index: number) => {
    console.log(`Hobby image ${index} loaded successfully`)
    setImageLoadStates(prev => {
      const newStates = [...prev]
      newStates[index] = true
      return newStates
    })
  }

  const handleImageError = (index: number) => {
    console.log(`Hobby image ${index} failed to load`)
    setImageLoadStates(prev => {
      const newStates = [...prev]
      newStates[index] = false
      return newStates
    })
  }

  return (
    <section id="hobbies" className="py-20" ref={ref}>
      <motion.h2
        className="text-4xl font-bold text-white mb-12 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.8 }}
      >
        {t('hobbies')}
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {hobbies.map((hobby, index) => (
          <motion.div
            key={index}
            className="group relative"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 h-full hover:border-electric-blue transition-all duration-300">
              {/* Image Container */}
              <div className="relative w-full aspect-square mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-electric-blue/20 to-purple-600/20 border-2 border-gray-600 group-hover:border-electric-blue/50 transition-all duration-300">
                {/* Fallback/Loading State */}
                {!imageLoadStates[index] && (
                  <>
                    {/* Placeholder Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 to-cyan-500/10"></div>
                    
                    {/* Icon Placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <hobby.icon 
                        size={64} 
                        className="text-electric-blue/70 group-hover:text-electric-blue transition-colors duration-300" 
                      />
                    </div>
                  </>
                )}
                
                {/* Actual Image */}
                <Image
                  src={hobby.imageSrc}
                  alt={t(hobby.titleKey)}
                  fill
                  className={`object-cover transition-opacity duration-300 ${
                    imageLoadStates[index] ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => handleImageLoad(index)}
                  onError={() => handleImageError(index)}
                />
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-electric-blue transition-colors duration-300">
                  {t(hobby.titleKey)}
                </h3>
                <p className="text-light-gray leading-relaxed group-hover:text-white transition-colors duration-300">
                  {t(hobby.descriptionKey)}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}