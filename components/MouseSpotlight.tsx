'use client'

interface MouseSpotlightProps {
  mousePosition: { x: number; y: number }
}

export default function MouseSpotlight({ mousePosition }: MouseSpotlightProps) {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-20"
      style={{
        background: `radial-gradient(500px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(226, 232, 240, 0.06), transparent 35%)`,
      }}
    />
  )
}