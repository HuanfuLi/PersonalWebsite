'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()
  const [showFallback, setShowFallback] = useState(true)

  const handleImageLoad = () => {
    console.log('Profile image loaded successfully')
    setShowFallback(false)
  }

  const handleImageError = (e: any) => {
    console.log('Profile image failed to load:', e)
    setShowFallback(true)
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="w-56 h-56 md:w-64 md:h-64 mx-auto mb-8 rounded-full border-4 border-electric-blue overflow-hidden relative">
            {/* Fallback State */}
            {showFallback && (
              <div className="w-full h-full bg-gradient-to-br from-electric-blue to-blue-600 flex items-center justify-center">
                <span className="text-7xl md:text-8xl font-bold text-white">HL</span>
              </div>
            )}
            
            {/* Profile Image */}
            <Image
              src="/images/profile.png"
              alt="Huanfu Li"
              fill
              className={`object-cover transition-opacity duration-300 ${
                !showFallback ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={handleImageLoad}
              onError={handleImageError}
              priority
            />
          </div>
        </motion.div>

        <motion.h1
          className="text-5xl lg:text-7xl font-bold text-white mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {t('heroGreeting')}
        </motion.h1>

        <motion.h2
          className="text-xl lg:text-2xl text-light-gray max-w-3xl mx-auto mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {t('heroSubtitle')}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="#about"
            className="inline-block bg-electric-blue text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 transition-colors duration-300"
          >
            {t('learnMore')}
          </a>
        </motion.div>
      </div>
    </section>
  )
}