'use client'

import Sidebar from '@/components/Sidebar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Hobbies from '@/components/Hobbies'
import TechVision from '@/components/TechVision'
import LanguageToggle from '@/components/LanguageToggle'
import MobileFooter from '@/components/MobileFooter'

export default function Home() {
  return (
    <div className="min-h-screen bg-ink relative">
      {/* Runtime status bar — the signature frame */}
      <div className="fixed top-0 left-0 right-0 z-50 h-9 border-b border-line bg-ink/90 backdrop-blur-sm flex items-center justify-between px-4 font-mono text-[11px] tracking-wide text-muted">
        <div className="flex items-center gap-2">
          <span className="text-signal">huanfu.li</span>
          <span className="text-line">/</span>
          <span>local</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-ok animate-pulse-dot" aria-hidden />
          <span className="hidden sm:inline">on-device</span>
          <LanguageToggle />
        </div>
      </div>

      <div className="flex pt-9">
        {/* Fixed left status panel */}
        <Sidebar />

        {/* Scrollable content */}
        <main className="flex-1 ml-0 lg:ml-80 relative">
          <div className="max-w-3xl mx-auto px-5 lg:px-12">
            <Hero />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Hobbies />
            <TechVision />
            <MobileFooter />
            <footer className="border-t border-line py-8 font-mono text-[11px] text-muted">
              <span className="text-signal-dim">{'//'}</span> built local-first · no
              trackers · {new Date().getFullYear()}
            </footer>
          </div>
        </main>
      </div>
    </div>
  )
}
