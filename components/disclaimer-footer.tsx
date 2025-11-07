"use client"

import { useState } from "react"

export function DisclaimerFooter() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-stone-900/95 via-amber-950/95 to-stone-900/95 border-t-2 border-amber-700/50 backdrop-blur-sm z-40">
      <div className="max-w-7xl mx-auto px-4 py-2">
        {isExpanded ? (
          <div className="flex items-start gap-3 text-xs text-amber-300/90">
            <span className="text-base flex-shrink-0 mt-0.5">ℹ️</span>
            <div className="leading-relaxed flex-1">
              <span className="font-semibold text-amber-200">Lưu ý:</span> Đây là trang web tái hiện
              (dramatization) các sự kiện Cách mạng Tháng Tám 1945. Các bức điện tín được mô phỏng và rút
              gọn dựa trên tư liệu lịch sử để mang lại trải nghiệm nhập vai. Nội dung không phản ánh
              nguyên văn các bức điện tín gốc (nếu có).
            </div>
            <button 
              onClick={() => setIsExpanded(false)}
              className="text-amber-400 hover:text-amber-200 transition-colors flex-shrink-0"
            >
              ✕
            </button>
          </div>
        ) : (
          <button
            onClick={() => setIsExpanded(true)}
            className="flex items-center gap-2 text-xs text-amber-300/90 hover:text-amber-200 transition-colors w-full"
          >
            <span className="text-base">ℹ️</span>
            <span className="font-semibold">Lưu ý về nội dung</span>
            <span className="ml-auto">▲</span>
          </button>
        )}
      </div>
    </div>
  )
}

