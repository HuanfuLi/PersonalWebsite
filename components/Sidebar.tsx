'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, FileDown } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

const navigation = [
  { key: 'about', href: '#about' },
  { key: 'experience', href: '#experience' },
  { key: 'projects', href: '#projects' },
  { key: 'skills', href: '#skills' },
  { key: 'hobbies', href: '#hobbies' },
  { key: 'techVision', href: '#techvision' },
]

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/huanfuli', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/huanfu-li', icon: Linkedin },
  { name: 'Email', href: 'mailto:huanfuli4408@gmail.com', icon: Mail },
]

export default function Sidebar() {
  const { t, language } = useLanguage()
  
  const handleDownloadResume = () => {
    const link = document.createElement('a')
    
    if (language === 'zh') {
      link.href = '/resume-zh.pdf'
      link.download = 'Huanfu_Li_Resume_Chinese.pdf'
    } else {
      link.href = '/resume-en.pdf'
      link.download = 'Huanfu_Li_Resume_English.pdf'
    }
    
    link.click()
  }

  return (
    <div className="fixed left-0 top-0 z-40 h-screen w-96 bg-dark-slate border-r border-gray-800 p-8 hidden lg:flex flex-col justify-between">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            {t('name')}
          </h1>
          <h2 className="text-xl text-electric-blue mb-8">
            {t('title')}
          </h2>
        </motion.div>

        <nav className="space-y-4 mb-8">
          {navigation.map((item, index) => (
            <motion.a
              key={item.key}
              href={item.href}
              className="block text-light-gray hover:text-electric-blue transition-colors duration-300 text-lg font-medium"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ x: 10 }}
            >
              {t(item.key)}
            </motion.a>
          ))}
        </nav>

        <motion.button
          onClick={handleDownloadResume}
          className="bg-electric-blue text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-300 flex items-center gap-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FileDown size={20} />
          {t('downloadResume')}
        </motion.button>
      </div>

      <motion.div
        className="flex space-x-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-light-gray hover:text-electric-blue transition-colors duration-300"
          >
            <link.icon size={24} />
          </a>
        ))}
      </motion.div>
    </div>
  )
}