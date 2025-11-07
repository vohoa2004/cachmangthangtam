"use client"

import { useEffect, useState } from "react"

export function VictoryEffects() {
  const [fireworks, setFireworks] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Generate firework positions
    const newFireworks = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 60 + 10,
      delay: Math.random() * 3,
    }))
    setFireworks(newFireworks)
  }, [])

  // Don't render until mounted to avoid hydration mismatch
  if (!mounted) {
    return null
  }

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Rays of light from center */}
      <div className="absolute inset-0 animate-spin-slow">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 origin-left"
            style={{
              transform: `rotate(${i * 30}deg)`,
              width: "50%",
              height: "2px",
            }}
          >
            <div
              className="h-full bg-gradient-to-r from-yellow-500/20 via-yellow-400/40 to-transparent animate-pulse"
              style={{ animationDelay: `${i * 0.1}s` }}
            ></div>
          </div>
        ))}
      </div>

      {/* Golden light burst */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-600/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: "0.5s" }}></div>

      {/* Firework particles */}
      {fireworks.map((fw) => (
        <div
          key={fw.id}
          className="absolute animate-firework"
          style={{
            left: `${fw.x}%`,
            top: `${fw.y}%`,
            animationDelay: `${fw.delay}s`,
          }}
        >
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-yellow-400 rounded-full"
              style={{
                transform: `rotate(${i * 45}deg) translateY(-30px)`,
                boxShadow: "0 0 10px rgba(250, 204, 21, 0.8)",
              }}
            ></div>
          ))}
        </div>
      ))}

      {/* Falling stars */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-12 bg-gradient-to-b from-yellow-300 to-transparent animate-shooting-star opacity-70"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 50}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${Math.random() * 2 + 1}s`,
            transform: `rotate(${Math.random() * 30 - 15}deg)`,
          }}
        ></div>
      ))}
    </div>
  )
}

