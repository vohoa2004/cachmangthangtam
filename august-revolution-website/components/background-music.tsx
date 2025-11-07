"use client"

import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"

interface BackgroundMusicProps {
  sceneType: "war" | "victory" | "neutral"
}

export function BackgroundMusic({ sceneType }: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true) // Default to playing
  const [volume, setVolume] = useState(0.3)
  const [showVolumeSlider, setShowVolumeSlider] = useState(false)

  // Initialize audio element once on mount
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio()
      audioRef.current.loop = true
      audioRef.current.volume = 0.3 // Initial volume
      
      // Handle errors (e.g., file not found)
      audioRef.current.addEventListener('error', (e) => {
        console.log("⚠️ Không tìm thấy file nhạc. Vui lòng xem hướng dẫn tại /public/sounds/MUSIC_README.md")
        setIsPlaying(false)
      })
      
      // Set initial source
      audioRef.current.src = "/sounds/war-theme.mp3"
      audioRef.current.load()
      
      // Try to autoplay immediately
      const playPromise = audioRef.current.play()
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log("✅ Nhạc nền đã tự động phát")
          })
          .catch((error) => {
            console.log("⚠️ Autoplay bị chặn bởi browser. Click vào trang để phát nhạc.")
            setIsPlaying(false)
            
            // Try to play on first user interaction
            const enableAutoplay = () => {
              if (audioRef.current && !audioRef.current.paused) return
              
              audioRef.current?.play().then(() => {
                setIsPlaying(true)
                console.log("✅ Nhạc đã phát sau user interaction")
              }).catch(() => {})
              
              // Remove listeners after first play
              document.removeEventListener('click', enableAutoplay)
              document.removeEventListener('keydown', enableAutoplay)
              document.removeEventListener('touchstart', enableAutoplay)
            }
            
            // Listen for any user interaction
            document.addEventListener('click', enableAutoplay, { once: true })
            document.addEventListener('keydown', enableAutoplay, { once: true })
            document.addEventListener('touchstart', enableAutoplay, { once: true })
          })
      }
    }
    
    return () => {
      // Cleanup on unmount
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ""
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // Only run once on mount

  // Handle scene changes and play/pause state
  useEffect(() => {
    if (!audioRef.current) return

    const audio = audioRef.current
    
    // Update volume
    audio.volume = volume
    audio.muted = isMuted

    // Map scene types to music themes
    const musicMap = {
      war: "/sounds/war-theme.mp3",
      victory: "/sounds/victory-theme.mp3",
      neutral: "/sounds/neutral-theme.mp3",
    }

    // Change music based on scene type
    const newSrc = musicMap[sceneType]
    const fullNewSrc = window.location.origin + newSrc
    
    // Only change if src is different
    if (audio.src !== fullNewSrc) {
      audio.src = newSrc
      audio.load()
      
      // Continue playing if it was playing
      if (isPlaying && !isMuted) {
        audio.play().catch((error) => {
          console.log("Play failed:", error)
          setIsPlaying(false)
        })
      }
    } else {
      // Same src, just control play/pause
      if (isPlaying && !isMuted) {
        if (audio.paused) {
          audio.play().catch((error) => {
            console.log("Play failed:", error)
            setIsPlaying(false)
          })
        }
      } else {
        audio.pause()
      }
    }
  }, [sceneType, isPlaying, isMuted, volume])

  const togglePlay = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play().catch(() => {
        console.log("Playback failed")
      })
      setIsPlaying(true)
    }
  }

  const toggleMute = () => {
    if (!audioRef.current) return
    
    const newMuted = !isMuted
    audioRef.current.muted = newMuted
    setIsMuted(newMuted)
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
    // Unmute if volume is changed
    if (isMuted && newVolume > 0) {
      setIsMuted(false)
      if (audioRef.current) {
        audioRef.current.muted = false
      }
    }
  }

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-2">
      <button
        onClick={togglePlay}
        className="p-3 bg-stone-900/80 hover:bg-stone-800/90 border-2 border-amber-700/50 hover:border-amber-600 rounded-sm transition-all shadow-lg hover:shadow-amber-900/50 hover:scale-110 active:scale-95"
        title={isPlaying ? "Tạm dừng nhạc" : "Phát nhạc"}
      >
        {isPlaying ? (
          <div className="w-5 h-5 flex gap-1 items-center justify-center">
            <div className="w-1.5 h-5 bg-amber-400"></div>
            <div className="w-1.5 h-5 bg-amber-400"></div>
          </div>
        ) : (
          <div className="w-5 h-5 flex items-center justify-center">
            <div
              className="w-0 h-0 border-l-[12px] border-l-amber-400 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent"
              style={{ marginLeft: "2px" }}
            ></div>
          </div>
        )}
      </button>

      <div className="relative">
        <button
          onClick={() => setShowVolumeSlider(!showVolumeSlider)}
          onMouseEnter={() => setShowVolumeSlider(true)}
          className="p-3 bg-stone-900/80 hover:bg-stone-800/90 border-2 border-amber-700/50 hover:border-amber-600 rounded-sm transition-all shadow-lg hover:shadow-amber-900/50 hover:scale-110 active:scale-95"
          title={isMuted ? "Bật âm thanh" : `Âm lượng: ${Math.round(volume * 100)}%`}
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="w-5 h-5 text-amber-400" />
          ) : (
            <Volume2 className="w-5 h-5 text-amber-400" />
          )}
        </button>
        
        {/* Volume Slider */}
        {showVolumeSlider && (
          <div 
            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-stone-900/95 border-2 border-amber-700/50 rounded-sm p-3 shadow-xl"
            onMouseLeave={() => setShowVolumeSlider(false)}
          >
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolumeChange}
                className="w-32 h-2 bg-stone-700 rounded-lg appearance-none cursor-pointer slider-thumb"
                style={{
                  background: `linear-gradient(to right, #f59e0b 0%, #f59e0b ${volume * 100}%, #44403c ${volume * 100}%, #44403c 100%)`
                }}
              />
              <span className="text-amber-400 font-mono text-sm font-bold min-w-[3ch]">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

