"use client"

import { useEffect, useState } from "react"

export function WarEffects() {
  const [flashes, setFlashes] = useState<Array<{ id: number; x: number; y: number }>>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    // Generate random flash positions
    const generateFlash = () => {
      const newFlash = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100,
      }
      setFlashes((prev) => [...prev, newFlash])

      // Remove flash after animation
      setTimeout(() => {
        setFlashes((prev) => prev.filter((f) => f.id !== newFlash.id))
      }, 1000)
    }

    // Generate flashes at random intervals
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        generateFlash()
      }
    }, 2000)

    return () => clearInterval(interval)
  }, [mounted])

  // Don't render until mounted to avoid hydration mismatch
  if (!mounted) {
    return null
  }

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Smoke/fog effect */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-stone-900/20 blur-3xl animate-drift"
            style={{
              width: `${Math.random() * 300 + 200}px`,
              height: `${Math.random() * 300 + 200}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 2}s`,
              animationDuration: `${Math.random() * 20 + 20}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Vignette effect */}
      <div className="absolute inset-0 bg-radial-vignette"></div>

      {/* Random flashes (like distant explosions) */}
      {flashes.map((flash) => (
        <div
          key={flash.id}
          className="absolute w-2 h-2 animate-flash"
          style={{
            left: `${flash.x}%`,
            top: `${flash.y}%`,
          }}
        >
          <div className="w-full h-full bg-red-600 rounded-full blur-sm"></div>
          <div className="absolute inset-0 w-8 h-8 -translate-x-1/3 -translate-y-1/3 bg-orange-500/50 rounded-full blur-md"></div>
        </div>
      ))}

      {/* Vertical scan lines for old film effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-repeat animate-scan-lines"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(255, 255, 255, 0.03) 2px,
              rgba(255, 255, 255, 0.03) 4px
            )`,
          }}
        ></div>
      </div>

      {/* Red alert pulse at edges */}
      <div className="absolute inset-0 border-2 border-red-900/0 animate-alert-pulse"></div>
    </div>
  )
}

