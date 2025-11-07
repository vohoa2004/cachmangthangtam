"use client"

import { useState, useEffect, useRef } from "react"
import type { Media } from "@/types/scene"

interface MediaGalleryProps {
  media: Media[]
  isVictoryScene?: boolean
}

export function MediaGallery({ media, isVictoryScene = false }: MediaGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [imageError, setImageError] = useState<string | null>(null)
  const [imageLoaded, setImageLoaded] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Get current media (safe access)
  const currentMedia = media?.[currentIndex]

  // Reset image loaded state when changing media
  useEffect(() => {
    setImageLoaded(false)
    setImageError(null)
  }, [currentIndex])

  // Autoplay video if it's the victory scene
  useEffect(() => {
    if (isVictoryScene && videoRef.current && currentMedia?.type === "video") {
      // Add a small delay before playing to ensure smooth transition
      const timer = setTimeout(() => {
        videoRef.current?.play().catch((err) => {
          console.log("Autoplay prevented:", err)
        })
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [isVictoryScene, currentMedia?.type, currentIndex])

  // Safety check for empty or invalid media (AFTER all hooks)
  if (!media || media.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-amber-400 font-mono">Không có hình ảnh để hiển thị</p>
      </div>
    )
  }

  // Double check current media exists (AFTER all hooks)
  if (!currentMedia) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-amber-400 font-mono">Đang tải...</p>
      </div>
    )
  }

  const handlePrev = () => {
    setImageError(null)
    setCurrentIndex((prev) => (prev === 0 ? media.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setImageError(null)
    setCurrentIndex((prev) => (prev === media.length - 1 ? 0 : prev + 1))
  }

  const handleImageError = () => {
    setImageError(`Không thể tải hình ảnh: ${currentMedia.src}`)
  }

  const handleImageLoad = () => {
    setImageLoaded(true)
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-2">
      {/* Media Display */}
      <div className={`flex-1 w-full min-h-0 flex items-center justify-center rounded-sm overflow-hidden border-4 shadow-2xl bg-gradient-to-br relative ${
        isVictoryScene
          ? "border-yellow-700 shadow-yellow-950/80 from-red-950 to-stone-950"
          : "border-amber-800 shadow-amber-950/80 from-stone-900 to-stone-950"
      }`}>
        {/* Photo frame effect */}
        <div className={`absolute inset-0 border-8 pointer-events-none ${
          isVictoryScene ? "border-yellow-900/40" : "border-amber-900/40"
        }`}></div>
        <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.6)] pointer-events-none"></div>
        
        {imageError ? (
          <div className="text-center p-8">
            <p className="text-red-400 font-mono mb-2">⚠️ Lỗi tải hình ảnh</p>
            <p className="text-amber-400 font-mono text-sm">{imageError}</p>
          </div>
        ) : currentMedia.type === "image" ? (
          <>
            {/* Loading skeleton */}
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className={`w-3/4 h-3/4 rounded-sm ${
                  isVictoryScene ? "bg-red-900/30" : "bg-stone-900/30"
                } animate-pulse flex items-center justify-center`}>
                  <div className={`text-4xl animate-float ${
                    isVictoryScene ? "text-yellow-600" : "text-amber-600"
                  }`}>⏳</div>
                </div>
              </div>
            )}
            <div className={`w-full h-full flex items-center justify-center transition-opacity duration-700 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}>
              <img
                src={currentMedia.src || "/placeholder.svg"}
                alt={currentMedia.caption}
                onError={handleImageError}
                onLoad={handleImageLoad}
                className="w-full h-full object-contain relative z-10 sepia-[0.15] contrast-110 p-2 animate-subtle-zoom"
              />
            </div>
          </>
        ) : (
          <video 
            ref={videoRef}
            src={currentMedia.src} 
            controls 
            autoPlay={isVictoryScene}
            loop={isVictoryScene}
            playsInline
            className="w-full h-full object-contain relative z-10 p-2 animate-fade-in" 
          />
        )}
      </div>

      {/* Caption */}
      <div className={`text-center bg-gradient-to-r from-transparent py-2 px-4 border-y w-full flex-shrink-0 ${
        isVictoryScene
          ? "via-red-950/80 border-yellow-700/60"
          : "via-amber-950/80 border-amber-700/60"
      }`}>
        <p className={`font-mono text-xs tracking-wide font-bold leading-snug ${
          isVictoryScene ? "text-yellow-100" : "text-amber-100"
        }`}>{currentMedia.caption}</p>
      </div>

      {/* Navigation */}
      {media.length > 1 && (
        <div className="flex gap-4 items-center flex-shrink-0 animate-fade-in">
          <button
            onClick={handlePrev}
            className={`px-4 py-2 bg-gradient-to-br font-mono font-bold rounded-sm transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 border-2 text-sm ${
              isVictoryScene
                ? "from-yellow-700 to-yellow-800 hover:from-yellow-600 hover:to-yellow-700 text-red-950 shadow-yellow-900/50 border-yellow-600"
                : "from-amber-700 to-amber-800 hover:from-amber-600 hover:to-amber-700 text-stone-900 shadow-amber-900/50 border-amber-600"
            }`}
          >
            ← TRƯỚC
          </button>
          <span className={`font-mono text-xs font-bold bg-stone-900/50 px-3 py-1.5 rounded border ${
            isVictoryScene
              ? "text-yellow-300 border-yellow-800/50"
              : "text-amber-300 border-amber-800/50"
          }`}>
            {currentIndex + 1} / {media.length}
          </span>
          <button
            onClick={handleNext}
            className={`px-4 py-2 bg-gradient-to-br font-mono font-bold rounded-sm transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 border-2 text-sm ${
              isVictoryScene
                ? "from-yellow-700 to-yellow-800 hover:from-yellow-600 hover:to-yellow-700 text-red-950 shadow-yellow-900/50 border-yellow-600"
                : "from-amber-700 to-amber-800 hover:from-amber-600 hover:to-amber-700 text-stone-900 shadow-amber-900/50 border-amber-600"
            }`}
          >
            SAU →
          </button>
        </div>
      )}
    </div>
  )
}
