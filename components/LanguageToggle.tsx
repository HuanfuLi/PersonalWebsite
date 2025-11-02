'use client'

import { motion } from 'framer-motion'
import { Languages } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage()

  return (
    <motion.button
      onClick={toggleLanguage}
      className="fixed top-6 right-6 z-50 bg-gray-800/80 backdrop-blur-sm text-light-gray hover:text-electric-blue border border-gray-700 hover:border-electric-blue rounded-lg p-3 transition-all duration-300 flex items-center gap-2"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1 }}
    >
      <Languages size={20} />
      <span className="font-medium">
        {language === 'en' ? '中文' : 'EN'}
      </span>
    </motion.button>
  )
}