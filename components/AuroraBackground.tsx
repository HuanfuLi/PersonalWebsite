'use client'

import { useEffect, useRef } from 'react'

export default function AuroraBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Force animation start after component mounts
    if (containerRef.current) {
      const blobs = containerRef.current.querySelectorAll('.aurora-blob')
      blobs.forEach((blob, index) => {
        const element = blob as HTMLElement
        element.style.animationPlayState = 'running'
        // Trigger reflow to ensure animation starts
        element.offsetHeight
      })
    }
  }, [])

  return (
    <div ref={containerRef} className="aurora-container">
      <div className="aurora-blob aurora-blob-1"></div>
      <div className="aurora-blob aurora-blob-2"></div>
      <div className="aurora-blob aurora-blob-3"></div>
    </div>
  )
}