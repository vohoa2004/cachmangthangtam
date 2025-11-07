"use client"

import type React from "react"

interface SceneButtonProps {
  onClick: () => void
  children: React.ReactNode
  variant?: "primary" | "secondary"
  className?: string
  isVictoryScene?: boolean
  isWarScene?: boolean
}

export function SceneButton({ onClick, children, variant = "primary", className = "", isVictoryScene = false, isWarScene = false }: SceneButtonProps) {
  const baseStyles = "px-6 py-3 font-mono font-bold rounded-sm transition-all duration-200 border-3 tracking-wider text-sm uppercase"

  const getPrimaryStyle = () => {
    if (isVictoryScene) {
      return "bg-gradient-to-br from-yellow-600 to-yellow-700 hover:from-yellow-500 hover:to-yellow-600 text-red-950 border-yellow-500 hover:border-yellow-400 shadow-lg shadow-yellow-900/50 hover:shadow-xl hover:shadow-yellow-800/60 hover:scale-105"
    }
    if (isWarScene) {
      return "bg-gradient-to-br from-stone-700 to-stone-800 hover:from-stone-600 hover:to-stone-700 text-stone-50 border-stone-600 hover:border-stone-400 shadow-lg shadow-stone-900/50 hover:shadow-xl hover:shadow-stone-800/60 hover:scale-105"
    }
    return "bg-gradient-to-br from-red-700 to-red-800 hover:from-red-600 hover:to-red-700 text-amber-50 border-amber-600 hover:border-amber-400 shadow-lg shadow-red-900/50 hover:shadow-xl hover:shadow-red-800/60 hover:scale-105"
  }

  const getSecondaryStyle = () => {
    if (isVictoryScene) {
      return "bg-gradient-to-br from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-yellow-50 border-red-600 hover:border-red-400 shadow-lg shadow-red-900/50 hover:shadow-xl hover:shadow-red-800/60 hover:scale-105"
    }
    if (isWarScene) {
      return "bg-gradient-to-br from-stone-800 to-stone-900 hover:from-stone-700 hover:to-stone-800 text-stone-50 border-stone-600 hover:border-stone-400 shadow-lg shadow-stone-900/50 hover:shadow-xl hover:shadow-stone-800/60 hover:scale-105"
    }
    return "bg-gradient-to-br from-amber-800 to-amber-900 hover:from-amber-700 hover:to-amber-800 text-amber-50 border-amber-600 hover:border-amber-400 shadow-lg shadow-amber-900/50 hover:shadow-xl hover:shadow-amber-800/60 hover:scale-105"
  }

  const variantStyles = {
    primary: getPrimaryStyle(),
    secondary: getSecondaryStyle(),
  }

  return (
    <button onClick={onClick} className={`${baseStyles} ${variantStyles[variant]} ${className} relative overflow-hidden group active:scale-95`}>
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 bg-gradient-to-t from-white/0 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <div 
          className="absolute inset-0 animate-shimmer"
          style={{
            backgroundImage: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)',
            backgroundSize: '200% 100%'
          }}
        ></div>
      </div>
    </button>
  )
}
