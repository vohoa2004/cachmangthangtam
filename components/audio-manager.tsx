"use client"

import { useCallback, useEffect, useRef, useState } from "react"

interface AudioManagerProps {
  backgroundMusicUrl?: string
  onTelegramSound?: () => void
}

export function AudioManager({ backgroundMusicUrl }: AudioManagerProps) {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (backgroundMusicUrl && audioRef.current) {
      audioRef.current.volume = 0.3 // Âm lượng 30%
      if (isMusicPlaying && !isMuted) {
        audioRef.current.play().catch(() => {
        })
      } else {
        audioRef.current.pause()
      }
    }
  }, [isMusicPlaying, isMuted, backgroundMusicUrl])

  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying)
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
    }
  }

  return (
    <>
      {/* Background Music */}
      {backgroundMusicUrl && (
        <audio ref={audioRef} loop muted={isMuted}>
          <source src={backgroundMusicUrl} type="audio/mpeg" />
        </audio>
      )}

      {/* Audio Controls */}
      <div className="fixed bottom-20 right-4 z-40 flex flex-col gap-2">
        {/* Music Toggle */}
        {backgroundMusicUrl && (
          <button
            onClick={toggleMusic}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-700 to-amber-800 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg hover:shadow-xl transition-all hover:scale-110 border-2 border-amber-600 flex items-center justify-center"
            title={isMusicPlaying ? "Tắt nhạc nền" : "Bật nhạc nền"}
          >
            <span className="text-xl">
              {isMusicPlaying ? "🎵" : "🎵"}
            </span>
            {!isMusicPlaying && (
              <span className="absolute text-2xl text-red-600 font-bold rotate-45">|</span>
            )}
          </button>
        )}

        {/* Mute Toggle */}
        <button
          onClick={toggleMute}
          className="w-12 h-12 rounded-full bg-gradient-to-br from-stone-700 to-stone-800 hover:from-stone-600 hover:to-stone-700 text-white shadow-lg hover:shadow-xl transition-all hover:scale-110 border-2 border-stone-600 flex items-center justify-center"
          title={isMuted ? "Bật âm thanh" : "Tắt âm thanh"}
        >
          <span className="text-xl">
            {isMuted ? "🔇" : "🔊"}
          </span>
        </button>
      </div>
    </>
  )
}

// Hook để phát âm thanh điện tín với variation
export function useTelegramSound(soundUrl: string = "/sounds/morse.mp3", duration: number = 1.5) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    audioRef.current = new Audio(soundUrl)
    audioRef.current.volume = 0.4 // Giảm âm lượng xuống 40% để bớt nhức đầu

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [soundUrl])

  const playSound = useCallback(() => {
    if (audioRef.current) {
      // Dừng và reset nếu đang phát
      audioRef.current.pause()
      
      // Random vị trí bắt đầu từ 0 đến 3 giây để tạo variation
      const randomStart = Math.random() * 3
      audioRef.current.currentTime = randomStart
      
      // Random playback rate từ 0.9 đến 1.1 để tạo cao độ khác nhau
      const randomRate = 0.9 + Math.random() * 0.2
      audioRef.current.playbackRate = randomRate
      
      // Phát âm thanh
      audioRef.current.play().catch(() => {
        // Không thể phát âm thanh
      })

      // Dừng sau khoảng thời gian định trước
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      timeoutRef.current = setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.pause()
          audioRef.current.currentTime = 0
          audioRef.current.playbackRate = 1.0 // Reset playback rate
        }
      }, duration * 1000)
    }
  }, [duration])

  return playSound
}

