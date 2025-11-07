"use client"

interface TelegramProps {
  title: string
  date: string
  content: string
  isActive: boolean
  isVictoryScene?: boolean
  isWarScene?: boolean
}

export function Telegram({ title, date, content, isActive, isVictoryScene = false, isWarScene = false }: TelegramProps) {
  return (
    <div
      className={`relative border-4 p-6 rounded-sm transition-all duration-500 shadow-2xl hover:shadow-3xl hover:scale-[1.01] ${
        isVictoryScene 
          ? isActive
            ? "border-yellow-600 bg-gradient-to-br from-red-950 via-red-900 to-red-950 shadow-yellow-900/60 scale-[1.02]"
            : "border-yellow-700 bg-gradient-to-br from-stone-900 via-red-950/80 to-stone-900 shadow-stone-900/40"
          : isWarScene
          ? isActive
            ? "border-stone-500 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 shadow-stone-900/60 scale-[1.02]"
            : "border-stone-600 bg-gradient-to-br from-stone-950 via-stone-900/80 to-stone-950 shadow-stone-900/40"
          : isActive
          ? "border-amber-600 bg-gradient-to-br from-amber-950 via-amber-900 to-amber-950 shadow-amber-900/60 scale-[1.02]"
          : "border-amber-700 bg-gradient-to-br from-stone-950 via-amber-950/80 to-stone-950 shadow-stone-900/40"
      }`}
      style={{
        backgroundImage: `
          repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(139, 69, 19, 0.03) 2px,
            rgba(139, 69, 19, 0.03) 4px
          )
        `,
      }}
    >
      {/* Shimmer effect for active telegrams */}
      {isActive && (
        <div className="absolute inset-0 overflow-hidden rounded-sm pointer-events-none">
          <div className="absolute inset-0 animate-shimmer"></div>
        </div>
      )}

      {/* Corner decorations with glow effect */}
      <div className={`absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 transition-all ${
        isVictoryScene ? "border-yellow-500" : isWarScene ? "border-stone-500" : "border-amber-500"
      } ${isActive ? "animate-glow" : ""}`}></div>
      <div className={`absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 transition-all ${
        isVictoryScene ? "border-yellow-500" : isWarScene ? "border-stone-500" : "border-amber-500"
      } ${isActive ? "animate-glow" : ""}`}></div>
      <div className={`absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 transition-all ${
        isVictoryScene ? "border-yellow-500" : isWarScene ? "border-stone-500" : "border-amber-500"
      } ${isActive ? "animate-glow" : ""}`}></div>
      <div className={`absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 transition-all ${
        isVictoryScene ? "border-yellow-500" : isWarScene ? "border-stone-500" : "border-amber-500"
      } ${isActive ? "animate-glow" : ""}`}></div>

      <div className="font-mono relative">
        <div className={`flex items-center gap-2 mb-3 pb-2 border-b-2 ${
          isVictoryScene ? "border-yellow-400/60" : isWarScene ? "border-stone-400/60" : "border-orange-400/60"
        }`}>
          <span className={`text-xs font-bold tracking-widest ${
            isVictoryScene ? "text-yellow-400" : isWarScene ? "text-stone-300" : "text-orange-400"
          }`}>⚡ ĐIỆN BÁO ⚡</span>
        </div>
        <div className={`font-black text-lg mb-2 tracking-wide uppercase ${
          isVictoryScene ? "text-yellow-300 animate-glow" : isWarScene ? "text-stone-200" : "text-amber-300"
        }`}>{title}</div>
        <div className={`text-xs mb-4 font-bold tracking-wider border-l-4 pl-2 ${
          isVictoryScene ? "text-yellow-200 border-yellow-500" : isWarScene ? "text-stone-300 border-stone-500" : "text-amber-200 border-amber-500"
        }`}>
          {date}
        </div>
        <div className={`whitespace-pre-wrap leading-relaxed font-bold text-sm tracking-wide ${
          isVictoryScene ? "text-yellow-100" : isWarScene ? "text-stone-100" : "text-amber-100"
        }`}>
          {content}
        </div>

        {/* Stamp effect for active telegrams */}
        {isActive && (
          <div className={`absolute top-4 right-4 w-16 h-16 border-4 rounded-full flex items-center justify-center rotate-12 opacity-60 animate-float ${
            isVictoryScene ? "border-yellow-400" : isWarScene ? "border-stone-400" : "border-red-400"
          }`}>
            <span className={`text-xs font-bold animate-glow ${
              isVictoryScene ? "text-yellow-400" : isWarScene ? "text-stone-400" : "text-red-400"
            }`}>KHẨN</span>
          </div>
        )}
      </div>
    </div>
  )
}
