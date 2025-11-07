"use client"

import { useEffect, useState } from "react"
import { Telegram } from "./telegram"
import { MediaGallery } from "./media-gallery"
import { SceneButton } from "./scene-button"
import { useTelegramSound } from "./audio-manager"
import { useSoundEffects } from "@/hooks/use-sound-effects"
import type { Scene } from "@/types/scene"

interface RevolutionSceneProps {
  scene: Scene
  onNext: () => void
  onRestart: () => void
  onStartQuiz: () => void
  isLastScene: boolean
}

export function RevolutionScene({ scene, onNext, onRestart, onStartQuiz, isLastScene }: RevolutionSceneProps) {
  const [showMedia, setShowMedia] = useState(false)
  const [telegramIndex, setTelegramIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  const playTelegramSound = useTelegramSound("/sounds/morse.mp3", 1.5)
  const { playSound } = useSoundEffects()

  // Xác định theme dựa vào scene ID
  const isVictoryScene = scene.id === "independence-day"
  const isWarScene = scene.id === "waiting-room" || 
                     scene.id === "decision" || 
                     scene.id === "first-victories" || 
                     scene.id === "hanoi-uprising" ||
                     scene.id === "nationwide-victory"

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    setShowMedia(false)
    setTelegramIndex(0)
    playTelegramSound()
    
    // Play sound effect only for victory scene to avoid annoying sounds
    if (isVictoryScene) {
      playSound("victory")
    }
    // Removed transition and alert sounds as they can be annoying
  }, [scene, playTelegramSound, playSound, isVictoryScene])

  // Tự động hiện media khi telegram có media
  useEffect(() => {
    if (scene.telegrams[telegramIndex]?.media && scene.telegrams[telegramIndex].media!.length > 0) {
      setShowMedia(true)
    }
  }, [telegramIndex, scene.telegrams])

  const handleViewMedia = () => {
    setShowMedia(true)
  }

  const handleNextTelegram = () => {
    if (telegramIndex < scene.telegrams.length - 1) {
      setShowMedia(false)
      setTelegramIndex(telegramIndex + 1)
      playTelegramSound()
    }
  }

  return (
    <div className="flex flex-col lg:flex-row h-screen gap-6 p-4 lg:p-8 pb-14 animate-fade-in relative">
      {/* Special celebratory particles for Independence Day */}
      {isVictoryScene && mounted && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-yellow-400 opacity-40 animate-float"
              style={{
                width: `${Math.random() * 6 + 3}px`,
                height: `${Math.random() * 6 + 3}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${Math.random() * 8 + 4}s`,
                boxShadow: `0 0 ${Math.random() * 10 + 5}px rgba(250, 204, 21, 0.6)`,
              }}
            ></div>
          ))}
        </div>
      )}

      {/* Left Panel - Telegrams */}
      <div className="flex-1 flex flex-col gap-4 overflow-y-auto scroll-smooth relative z-10">
        <div className={`text-center mb-6 p-6 border-y-2 relative overflow-hidden ${
          isVictoryScene 
            ? "bg-gradient-to-r from-transparent via-red-950/60 to-transparent border-yellow-600/70"
            : isWarScene
            ? "bg-gradient-to-r from-transparent via-stone-900/60 to-transparent border-stone-700/50"
            : "bg-gradient-to-r from-transparent via-amber-950/40 to-transparent border-amber-700/50"
        }`}>
          {/* Animated background effect */}
          {isVictoryScene && (
            <div className="absolute inset-0 opacity-30">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/20 via-red-600/20 to-yellow-600/20 animate-shimmer"></div>
            </div>
          )}
          {isWarScene && (
            <div className="absolute inset-0 bg-stone-950/20 animate-pulse"></div>
          )}
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className={`w-12 h-0.5 ${isVictoryScene ? "bg-gradient-to-r from-transparent to-yellow-500" : "bg-gradient-to-r from-transparent to-red-700"}`}></div>
            <span className={`text-2xl animate-glow ${isVictoryScene ? "text-yellow-400" : "text-red-600"}`}>★</span>
            <div className={`w-12 h-0.5 ${isVictoryScene ? "bg-gradient-to-l from-transparent to-yellow-500" : "bg-gradient-to-l from-transparent to-red-700"}`}></div>
          </div>
          <h1 className={`text-2xl lg:text-5xl font-black font-mono tracking-wider uppercase ${
            isVictoryScene
              ? "text-yellow-300 animate-epic-glow"
              : isWarScene
              ? "text-stone-300 drop-shadow-[0_2px_8px_rgba(120,113,108,0.4)]"
              : "text-amber-200 drop-shadow-[0_2px_8px_rgba(251,191,36,0.5)]"
          }`}>
            {scene.title}
          </h1>
          <p className={`text-base font-mono mt-3 tracking-widest font-bold ${
            isVictoryScene ? "text-yellow-400 animate-glow" : isWarScene ? "text-red-400 animate-pulse" : "text-amber-400"
          }`}>{scene.date}</p>
          <div className="flex items-center justify-center gap-4 mt-3">
            <div className={`w-12 h-0.5 ${isVictoryScene ? "bg-gradient-to-r from-transparent to-yellow-500" : "bg-gradient-to-r from-transparent to-red-700"}`}></div>
            <span className={`text-2xl animate-glow ${isVictoryScene ? "text-yellow-400" : "text-red-600"}`}>★</span>
            <div className={`w-12 h-0.5 ${isVictoryScene ? "bg-gradient-to-l from-transparent to-yellow-500" : "bg-gradient-to-l from-transparent to-red-700"}`}></div>
          </div>
        </div>

        <div className="space-y-4 flex-1">
          {scene.telegrams.map((telegram, index) => (
            <div
              key={index}
              className={`transition-all duration-500 transform ${index <= telegramIndex ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"
                }`}
            >
              <Telegram
                title={telegram.title}
                date={telegram.date}
                content={telegram.content}
                isActive={index === telegramIndex}
                isVictoryScene={isVictoryScene}
                isWarScene={isWarScene}
              />
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-2 mt-4 flex-wrap">
          {telegramIndex < scene.telegrams.length - 1 && (
            <SceneButton onClick={handleNextTelegram} variant="secondary" className="flex-1" isVictoryScene={isVictoryScene} isWarScene={isWarScene}>
              TIẾP THEO
            </SceneButton>
          )}

          {telegramIndex === scene.telegrams.length - 1 && !isLastScene && (
            <SceneButton onClick={onNext} variant="primary" className="flex-1" isVictoryScene={isVictoryScene} isWarScene={isWarScene}>
              {scene.nextButtonLabel || "TIẾP TỤC CHIẾN DỊCH"}
            </SceneButton>
          )}

          {isLastScene && telegramIndex === scene.telegrams.length - 1 && (
            <>
              <SceneButton onClick={onStartQuiz} variant="primary" className="flex-1" isVictoryScene={isVictoryScene} isWarScene={isWarScene}>
                📝 KIỂM TRA KIẾN THỨC
              </SceneButton>
              <SceneButton onClick={onRestart} variant="secondary" className="flex-1" isVictoryScene={isVictoryScene} isWarScene={isWarScene}>
                🔄 TRẢI NGHIỆM LẠI
              </SceneButton>
            </>
          )}
        </div>
      </div>

      {/* Right Panel - Media Gallery */}
      <div className="flex-1 flex items-center justify-center relative z-10">
        {showMedia && scene.telegrams[telegramIndex]?.media && scene.telegrams[telegramIndex].media!.length > 0 ? (
          <MediaGallery media={scene.telegrams[telegramIndex].media!} isVictoryScene={isVictoryScene} />
        ) : (
          <div className={`text-center font-mono p-8 border-4 border-dashed rounded-lg transition-all duration-500 ${
            isVictoryScene
              ? "border-yellow-700/40 bg-red-950/30"
              : isWarScene
              ? "border-stone-800/40 bg-stone-950/30"
              : "border-amber-800/40 bg-stone-900/30"
          }`}>
            <div className="text-7xl mb-6 filter drop-shadow-[0_0_15px_rgba(251,191,36,0.4)] animate-float">📡</div>
            <p className={`text-xl font-bold tracking-wider mb-2 ${
              isVictoryScene ? "text-yellow-300" : isWarScene ? "text-stone-300" : "text-amber-300"
            }`}>CHỜ TÍN HIỆU...</p>
            <p className={`text-sm tracking-wide ${
              isVictoryScene ? "text-yellow-500/70" : isWarScene ? "text-stone-500/70" : "text-amber-500/70"
            }`}>Đang chờ tài liệu...</p>
            <div className="mt-6 flex gap-2 justify-center">
              <span className={`w-2 h-2 rounded-full animate-pulse ${
                isVictoryScene ? "bg-yellow-600" : isWarScene ? "bg-stone-600" : "bg-amber-600"
              }`}></span>
              <span className={`w-2 h-2 rounded-full animate-pulse delay-150 ${
                isVictoryScene ? "bg-yellow-600" : isWarScene ? "bg-stone-600" : "bg-amber-600"
              }`}></span>
              <span className={`w-2 h-2 rounded-full animate-pulse delay-300 ${
                isVictoryScene ? "bg-yellow-600" : isWarScene ? "bg-stone-600" : "bg-amber-600"
              }`}></span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
