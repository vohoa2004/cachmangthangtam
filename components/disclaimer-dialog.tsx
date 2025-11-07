"use client"

import { useState } from "react"

export function DisclaimerDialog() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Info Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-110 border-2 border-amber-400 flex items-center justify-center"
        aria-label="Thông tin về trang web"
        title="Giới thiệu"
      >
        ?
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100 rounded-lg shadow-2xl max-w-2xl w-full border-4 border-amber-700 relative p-8"
            onClick={(e) => e.stopPropagation()}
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
            {/* Corner decorations */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-red-700"></div>
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-red-700"></div>
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-red-700"></div>
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-red-700"></div>

            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-red-700 hover:bg-red-600 text-white font-bold transition-colors"
              aria-label="Đóng"
            >
              ×
            </button>

            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b-2 border-amber-700">
                <span className="text-2xl">ℹ️</span>
                <h2 className="text-2xl font-bold text-red-800 font-mono uppercase">
                  Giới Thiệu
                </h2>
              </div>

              <div className="space-y-4 text-white leading-relaxed">
                <p className="font-semibold text-base">
                  Đây là một trang web tái hiện các sự kiện của{" "}
                  <span className="text-red-700 font-bold">Cách mạng Tháng Tám 1945</span>.
                </p>

                <p className="text-sm">
                  Các bức điện tín đã được <span className="font-semibold">mô phỏng và rút gọn</span> dựa
                  trên các tư liệu lịch sử có thật để mang lại trải nghiệm nhập vai. Nội dung không phản ánh
                  nguyên văn các bức điện tín gốc.
                </p>

                <div className="bg-amber-100/80 border-l-4 border-red-700 p-4 rounded">
                  <p className="text-sm font-semibold text-red-900">
                    📜 Mục đích: Giúp người trải nghiệm hiểu rõ hơn về dòng chảy lịch sử và không khí
                    cách mạng thời kỳ Tháng Tám 1945 thông qua hình thức tương tác hiện đại.
                  </p>
                </div>

                <p className="text-xs text-amber-900 italic text-center pt-2">
                  Hình ảnh và nội dung được sưu tầm từ các nguồn tư liệu lịch sử.
                </p>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="w-full mt-6 px-6 py-3 bg-gradient-to-br from-red-700 to-red-800 hover:from-red-600 hover:to-red-700 text-white font-mono font-bold rounded-sm transition-all shadow-lg hover:shadow-xl hover:scale-105 border-2 border-amber-600 uppercase tracking-wider"
              >
                Đã Hiểu
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

