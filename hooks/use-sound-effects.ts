"use client"

import { useCallback, useRef } from "react"

export function useSoundEffects() {
  const audioContextRef = useRef<AudioContext | null>(null)

  const playSound = useCallback((type: "transition" | "victory" | "alert") => {
    // Initialize AudioContext on first use
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    }

    const ctx = audioContextRef.current
    if (!ctx) return

    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    const now = ctx.currentTime

    switch (type) {
      case "transition":
        // Epic whoosh sound
        oscillator.type = "sawtooth"
        oscillator.frequency.setValueAtTime(400, now)
        oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.5)
        gainNode.gain.setValueAtTime(0.2, now)
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5)
        oscillator.start(now)
        oscillator.stop(now + 0.5)
        break

      case "victory":
        // Triumphant fanfare
        oscillator.type = "sine"
        oscillator.frequency.setValueAtTime(523.25, now) // C5
        oscillator.frequency.setValueAtTime(659.25, now + 0.1) // E5
        oscillator.frequency.setValueAtTime(783.99, now + 0.2) // G5
        gainNode.gain.setValueAtTime(0.15, now)
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.4)
        oscillator.start(now)
        oscillator.stop(now + 0.4)
        break

      case "alert":
        // Alert beep
        oscillator.type = "square"
        oscillator.frequency.setValueAtTime(800, now)
        gainNode.gain.setValueAtTime(0.1, now)
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1)
        oscillator.start(now)
        oscillator.stop(now + 0.1)
        break
    }
  }, [])

  return { playSound }
}

