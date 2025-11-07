"use client"

import { useState } from "react"
import { SceneButton } from "./scene-button"

interface QuizQuestion {
  id: number
  question: string
  options: { label: string; text: string }[]
  correctAnswer: string
  explanation?: string
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Những địa phương giành được chính quyền sớm nhất trong cả nước trong Tổng khởi nghĩa tháng Tám năm 1945 là:",
    options: [
      { label: "A", text: "Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam." },
      { label: "B", text: "Thái Nguyên, Bắc Giang, Hải Dương, Hà Nội." },
      { label: "C", text: "Hà Nội, Huế, Sài Gòn, Quảng Nam, Đà Nẵng." },
      { label: "D", text: "Cao Bằng, Hà Giang, Bắc Giang, Hải Dương." },
    ],
    correctAnswer: "A",
    explanation: "4 tỉnh giành chính quyền sớm nhất là Bắc Giang, Hải Dương, Hà Tĩnh và Quảng Nam.",
  },
  {
    id: 2,
    question: "Ngày 13/8/1945, Trung ương Đảng và Tổng bộ Việt Minh đã thông qua quyết định nào dưới đây?",
    options: [
      { label: "A", text: "Quyết định khởi nghĩa ở Hà Nội." },
      { label: "B", text: "Đã phát động cao trào kháng Nhật." },
      { label: "C", text: "Thống nhất lực lượng vũ trang Việt Nam." },
      { label: "D", text: "Phát lệnh Tổng khởi nghĩa trên cả nước." },
    ],
    correctAnswer: "D",
    explanation: "Ngày 13/8/1945, Quân lệnh số 1 phát động Tổng khởi nghĩa trên cả nước.",
  },
  {
    id: 3,
    question: "Sự kiện nào sau đây đánh dấu nước Việt Nam Dân chủ Cộng hòa được thành lập?",
    options: [
      { label: "A", text: "Hồ Chí Minh đọc Tuyên ngôn độc lập (2/9/1945)." },
      { label: "B", text: "Đại hội quốc dân họp ở Tân Trào (8/1945)." },
      { label: "C", text: "Hội nghị đại biểu toàn quốc của Đảng (8/1945)" },
      { label: "D", text: "Tiến hành Tổng tuyển cử bầu Quốc hội (1/1946)." },
    ],
    correctAnswer: "A",
    explanation: "Nước Việt Nam Dân chủ Cộng hòa ra đời ngày 2/9/1945 với Tuyên ngôn độc lập.",
  },
  {
    id: 4,
    question: "Nội dung nào dưới đây là điều kiện khách quan thuận lợi cho Cách mạng tháng Tám nổ ra?",
    options: [
      { label: "A", text: "Chiến tranh thế giới thứ hai bùng nổ." },
      { label: "B", text: "Phát xít Đức đầu hàng Đồng minh." },
      { label: "C", text: "Mỹ ném bom nguyên tử xuống Nhật Bản." },
      { label: "D", text: "Nhật đầu hàng Đồng minh vô điều kiện." },
    ],
    correctAnswer: "D",
    explanation: "Nhật Bản đầu hàng vô điều kiện tạo cơ hội cho Việt Nam nổi dậy giành chính quyền.",
  },
  {
    id: 5,
    question: "Chiều ngày 16-8-1945, theo lệnh của Ủy ban khởi nghĩa, một đơn vị Giải phóng quân do Võ Nguyên Giáp chỉ huy, xuất phát từ Tân Trào tiến về giải phóng:",
    options: [
      { label: "A", text: "thị xã Cao Bằng." },
      { label: "B", text: "thị xã Thái Nguyên." },
      { label: "C", text: "thị xã Tuyên Quang." },
      { label: "D", text: "thị xã Lào Cai." },
    ],
    correctAnswer: "B",
    explanation: "Đơn vị do Võ Nguyên Giáp chỉ huy tiến về giải phóng thị xã Thái Nguyên.",
  },
]

interface QuizProps {
  onComplete: () => void
}

export function Quiz({ onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({})
  const [showResult, setShowResult] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  const handleAnswer = (answer: string) => {
    setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: answer })
    setShowExplanation(true)
  }

  const handleNext = () => {
    setShowExplanation(false)
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResult(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswers({})
    setShowResult(false)
    setShowExplanation(false)
  }

  const calculateScore = () => {
    let correct = 0
    quizQuestions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        correct++
      }
    })
    return correct
  }

  const question = quizQuestions[currentQuestion]
  const selectedAnswer = selectedAnswers[currentQuestion]
  const isCorrect = selectedAnswer === question.correctAnswer
  const score = calculateScore()

  if (showResult) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 animate-fade-in">
        <div className="max-w-2xl w-full">
          {/* Result Card */}
          <div className="relative border-4 border-yellow-600 bg-gradient-to-br from-red-950 via-red-900 to-red-950 shadow-2xl rounded-sm p-8">
            {/* Decorative corners */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-yellow-500"></div>
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-yellow-500"></div>
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-yellow-500"></div>
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-yellow-500"></div>

            {/* Shimmer effect */}
            <div className="absolute inset-0 overflow-hidden rounded-sm pointer-events-none">
              <div className="absolute inset-0 animate-shimmer"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center">
              <div className="text-6xl mb-6 animate-float">
                {score === 5 ? "🎖️" : score >= 3 ? "⭐" : "📖"}
              </div>
              
              <h2 className="text-3xl font-black font-mono text-yellow-300 mb-4 animate-epic-glow">
                KẾT QUẢ KIỂM TRA
              </h2>
              
              <div className="text-5xl font-black text-yellow-400 mb-2 animate-glow">
                {score}/{quizQuestions.length}
              </div>
              
              <p className="text-xl font-bold text-yellow-200 mb-6">
                {score === 5 && "Xuất sắc! Bạn nắm vững lịch sử!"}
                {score === 4 && "Rất tốt! Bạn hiểu biết khá tốt!"}
                {score === 3 && "Khá! Hãy tìm hiểu thêm nhé!"}
                {score < 3 && "Hãy xem lại nội dung và thử lại!"}
              </p>

              {/* Score breakdown */}
              <div className="bg-stone-900/50 rounded-sm p-4 mb-6 border-2 border-yellow-700/50">
                <div className="grid grid-cols-5 gap-2">
                  {quizQuestions.map((q, index) => (
                    <div
                      key={q.id}
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                        selectedAnswers[index] === q.correctAnswer
                          ? "bg-green-600 text-white"
                          : "bg-red-600 text-white"
                      }`}
                    >
                      {index + 1}
                    </div>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 justify-center flex-wrap">
                <SceneButton onClick={handleRestart} variant="secondary" isVictoryScene={true}>
                  LÀM LẠI
                </SceneButton>
                <SceneButton onClick={onComplete} variant="primary" isVictoryScene={true}>
                  HOÀN THÀNH
                </SceneButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 animate-fade-in">
      <div className="max-w-3xl w-full">
        {/* Progress bar */}
        <div className="mb-6 bg-stone-900/50 rounded-full h-3 overflow-hidden border-2 border-amber-700/50">
          <div
            className="h-full bg-gradient-to-r from-amber-600 to-yellow-600 transition-all duration-500 animate-shimmer"
            style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
          ></div>
        </div>

        {/* Question counter */}
        <div className="text-center mb-6">
          <span className="text-amber-400 font-mono font-bold text-lg">
            CÂU HỎI {currentQuestion + 1}/{quizQuestions.length}
          </span>
        </div>

        {/* Question Card */}
        <div className="relative border-4 border-amber-700 bg-gradient-to-br from-amber-950 via-amber-900 to-amber-950 shadow-2xl rounded-sm p-8 mb-6">
          {/* Decorative corners */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-amber-500 animate-glow"></div>
          <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-amber-500 animate-glow"></div>
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-amber-500 animate-glow"></div>
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-amber-500 animate-glow"></div>

          {/* Question text */}
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-amber-400/60">
              <span className="text-amber-400 font-bold text-sm tracking-widest">⚡ KIỂM TRA KIẾN THỨC ⚡</span>
            </div>
            
            <h3 className="text-xl font-bold text-amber-100 mb-6 leading-relaxed">
              {question.question}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {question.options.map((option) => {
                const isSelected = selectedAnswer === option.label
                const isCorrectOption = option.label === question.correctAnswer
                const showFeedback = showExplanation

                return (
                  <button
                    key={option.label}
                    onClick={() => !showExplanation && handleAnswer(option.label)}
                    disabled={showExplanation}
                    className={`w-full text-left p-4 rounded-sm font-mono transition-all duration-300 border-2 ${
                      showFeedback
                        ? isCorrectOption
                          ? "bg-green-900/50 border-green-500 text-green-100"
                          : isSelected
                          ? "bg-red-900/50 border-red-500 text-red-100"
                          : "bg-stone-900/30 border-stone-700 text-stone-300"
                        : isSelected
                        ? "bg-amber-800/50 border-amber-500 text-amber-100 scale-105"
                        : "bg-stone-900/30 border-amber-800 text-amber-200 hover:bg-amber-900/30 hover:border-amber-600 hover:scale-105"
                    } ${!showExplanation ? "cursor-pointer" : "cursor-default"}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`font-black text-lg min-w-[2ch] ${
                        showFeedback && isCorrectOption ? "text-green-400" : 
                        showFeedback && isSelected ? "text-red-400" : 
                        "text-amber-400"
                      }`}>
                        {option.label}.
                      </span>
                      <span className="flex-1 font-bold">{option.text}</span>
                      {showFeedback && isCorrectOption && (
                        <span className="text-2xl animate-glow">✓</span>
                      )}
                      {showFeedback && isSelected && !isCorrectOption && (
                        <span className="text-2xl">✗</span>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Explanation */}
            {showExplanation && (
              <div className={`mt-6 p-4 rounded-sm border-2 ${
                isCorrect
                  ? "bg-green-950/50 border-green-600"
                  : "bg-red-950/50 border-red-600"
              } animate-fade-in`}>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{isCorrect ? "✓" : "ℹ️"}</span>
                  <div>
                    <p className={`font-bold mb-2 ${isCorrect ? "text-green-300" : "text-red-300"}`}>
                      {isCorrect ? "Chính xác!" : "Chưa đúng!"}
                    </p>
                    <p className="text-sm text-amber-100 leading-relaxed">
                      {question.explanation}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Next button */}
        {showExplanation && (
          <div className="flex justify-center animate-fade-in">
            <SceneButton onClick={handleNext} variant="primary" isVictoryScene={false}>
              {currentQuestion < quizQuestions.length - 1 ? "CÂU TIẾP THEO →" : "XEM KẾT QUẢ"}
            </SceneButton>
          </div>
        )}
      </div>
    </div>
  )
}

