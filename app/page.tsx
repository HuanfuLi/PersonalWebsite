'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Sidebar from '@/components/Sidebar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Hobbies from '@/components/Hobbies'
import TechVision from '@/components/TechVision'
import MouseSpotlight from '@/components/MouseSpotlight'
import LanguageToggle from '@/components/LanguageToggle'
import AuroraBackground from '@/components/AuroraBackground'

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', updateMousePosition)
    return () => window.removeEventListener('mousemove', updateMousePosition)
  }, [])

  return (
    <div className="min-h-screen bg-dark-slate relative">
      <AuroraBackground />
      <MouseSpotlight mousePosition={mousePosition} />
      <LanguageToggle />
      
      <div className="flex">
        {/* Fixed Left Sidebar */}
        <Sidebar />
        
        {/* Scrollable Right Content */}
        <main className="flex-1 ml-0 lg:ml-96 relative z-30">
          <div className="max-w-4xl mx-auto px-6 lg:px-12">
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Hobbies />
            <TechVision />
          </div>
        </main>
      </div>
    </div>
  )
}