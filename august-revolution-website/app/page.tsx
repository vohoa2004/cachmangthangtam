"use client"

import { useState, useEffect } from "react"
import { RevolutionScene } from "@/components/revolution-scene"
import { DisclaimerDialog } from "@/components/disclaimer-dialog"
import { DisclaimerFooter } from "@/components/disclaimer-footer"
import { BackgroundMusic } from "@/components/background-music"
import { VictoryEffects } from "@/components/victory-effects"
import { WarEffects } from "@/components/war-effects"
import { Quiz } from "@/components/quiz"
import { scenesData } from "@/data/scenes"

export default function Home() {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [showQuiz, setShowQuiz] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleNextScene = () => {
    if (currentSceneIndex < scenesData.length - 1) {
      setCurrentSceneIndex(currentSceneIndex + 1)
    }
  }

  const handleStartQuiz = () => {
    setShowQuiz(true)
  }

  const handleQuizComplete = () => {
    setShowQuiz(false)
    setCurrentSceneIndex(0)
  }

  const handleRestart = () => {
    setCurrentSceneIndex(0)
    setShowQuiz(false)
  }

  const currentScene = scenesData[currentSceneIndex]

  // Xác định theme cho background
  const isVictoryScene = currentScene.id === "independence-day"
  const isWarScene = currentScene.id === "waiting-room" || 
                     currentScene.id === "decision" || 
                     currentScene.id === "first-victories" || 
                     currentScene.id === "hanoi-uprising" ||
                     currentScene.id === "nationwide-victory" // Thêm scene báo cáo dồn dập

  // Determine music type - chỉ victory scene mới dùng victory theme
  const musicType = isVictoryScene ? "victory" : "war" // Tất cả scene khác đều dùng war theme

  return (
    <main
      className="min-h-screen text-white overflow-hidden relative transition-all duration-1000"
      style={{
        background: isVictoryScene
          ? `
            radial-gradient(circle at 20% 50%, rgba(220, 38, 38, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(234, 179, 8, 0.4) 0%, transparent 50%),
            radial-gradient(circle at 50% 30%, rgba(250, 204, 21, 0.2) 0%, transparent 60%),
            linear-gradient(to bottom, #450a0a, #991b1b, #7c2d12, #450a0a)
          `
          : isWarScene
            ? `
            radial-gradient(circle at 30% 40%, rgba(127, 29, 29, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 70% 60%, rgba(120, 53, 15, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 50% 80%, rgba(28, 25, 23, 0.5) 0%, transparent 40%),
            linear-gradient(to bottom, #000000, #0c0a09, #1c1917, #0c0a09)
          `
            : `
            radial-gradient(circle at 20% 50%, rgba(120, 53, 15, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(69, 26, 3, 0.3) 0%, transparent 50%),
            linear-gradient(to bottom, #1a0f0a, #2d1810, #1a0f0a)
          `,
      }}
    >
      {/* Vintage texture overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
        }}
      ></div>

      {/* Floating particles/stars effect */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-full ${isVictoryScene
                  ? "bg-yellow-400"
                  : isWarScene
                    ? "bg-stone-400"
                    : "bg-amber-400"
                } opacity-20 animate-float`}
              style={{
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 10 + 5}s`,
              }}
            ></div>
          ))}
        </div>
      )}

      {/* Scene-specific effects */}
      {!showQuiz && isVictoryScene && <VictoryEffects />}
      {!showQuiz && isWarScene && <WarEffects />}

      {/* Main content: Quiz or Scene */}
      {showQuiz ? (
        <Quiz onComplete={handleQuizComplete} />
      ) : (
        <RevolutionScene
          scene={currentScene}
          onNext={handleNextScene}
          onRestart={handleRestart}
          onStartQuiz={handleStartQuiz}
          isLastScene={currentSceneIndex === scenesData.length - 1}
        />
      )}

      {/* Info button and disclaimer */}
      <DisclaimerDialog />
      <DisclaimerFooter />

      {/* Background music */}
      <BackgroundMusic sceneType={showQuiz ? "victory" : musicType} />

    </main>
  )
}
