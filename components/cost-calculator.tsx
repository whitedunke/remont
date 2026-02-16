"use client"

import { useState } from "react"
import { ChevronRight, ChevronLeft, Send, Calculator } from "lucide-react"
import type { CalculatorQuestion, CalculatorAnswer } from "@/lib/db"

type Props = {
  questions: CalculatorQuestion[]
  answers: CalculatorAnswer[]
}

type Selection = {
  questionId: number
  answer: CalculatorAnswer
}

function getAreaMultiplier(answerText: string): number {
  if (answerText.includes("30")) return 25
  if (answerText.includes("50")) return 40
  if (answerText.includes("80")) return 65
  return 90
}

export function CostCalculator({ questions, answers }: Props) {
  const [step, setStep] = useState(0)
  const [selections, setSelections] = useState<Selection[]>([])
  const [done, setDone] = useState(false)

  const sortedQuestions = [...questions].sort((a, b) => a.sort_order - b.sort_order)
  const currentQuestion = sortedQuestions[step]
  const currentAnswers = currentQuestion
    ? answers.filter((a) => a.question_id === currentQuestion.id).sort((a, b) => a.sort_order - b.sort_order)
    : []

  const selectedForCurrent = selections.find((s) => s.questionId === currentQuestion?.id)

  function selectAnswer(answer: CalculatorAnswer) {
    setSelections((prev) => {
      const filtered = prev.filter((s) => s.questionId !== currentQuestion.id)
      return [...filtered, { questionId: currentQuestion.id, answer }]
    })
  }

  function next() {
    if (step < sortedQuestions.length - 1) {
      setStep(step + 1)
    } else {
      setDone(true)
    }
  }

  function prev() {
    if (step > 0) setStep(step - 1)
  }

  function reset() {
    setStep(0)
    setSelections([])
    setDone(false)
  }

  function calculateCost(): number {
    let pricePerSqm = 0
    let area = 40

    for (const sel of selections) {
      const q = sortedQuestions.find((q) => q.id === sel.questionId)
      if (q && q.sort_order === 1) {
        pricePerSqm = Number(sel.answer.price_modifier) || 0
      }
      if (q && q.sort_order === 2) {
        area = getAreaMultiplier(sel.answer.answer_text)
      }
      if (q && q.sort_order > 2) {
        pricePerSqm += Number(sel.answer.price_modifier) || 0
      }
    }
    return pricePerSqm * area
  }

  function getResultImage(): string {
    const typeSelection = selections.find((s) => {
      const q = sortedQuestions.find((q) => q.id === s.questionId)
      return q && q.sort_order === 1
    })
    return typeSelection?.answer.image_url || "/placeholder.svg?height=400&width=600"
  }

  if (done) {
    const cost = calculateCost()
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-border bg-card p-6 shadow-sm md:p-10">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent/30">
            <Calculator className="h-8 w-8 text-accent-foreground" />
          </div>
          <h3 className="text-2xl font-semibold text-foreground">Примерная стоимость</h3>
          <p className="mt-4 text-4xl font-bold text-primary">
            {'от ' + cost.toLocaleString("ru-RU") + ' \u20BD'}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Точная стоимость рассчитывается после замера
          </p>
        </div>

        <div className="mt-6 overflow-hidden rounded-lg">
          <img
            src={getResultImage()}
            alt="Example of selected renovation type"
            className="h-48 w-full object-cover"
          />
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href="https://t.me/alegmantana"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Send className="h-4 w-4" />
            Персональная консультация в Telegram
          </a>
          <button
            onClick={reset}
            className="rounded-lg border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Рассчитать заново
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-border bg-card p-6 shadow-sm md:p-10">
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{'Вопрос ' + (step + 1) + ' из ' + sortedQuestions.length}</span>
          <span>{Math.round(((step + 1) / sortedQuestions.length) * 100) + '%'}</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${((step + 1) / sortedQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      <h3 className="text-xl font-semibold text-foreground">{currentQuestion?.question_text}</h3>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {currentAnswers.map((answer) => {
          const isSelected = selectedForCurrent?.answer.id === answer.id
          return (
            <button
              key={answer.id}
              onClick={() => selectAnswer(answer)}
              className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors ${
                isSelected
                  ? "border-primary bg-primary/5 text-foreground"
                  : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-secondary/50"
              }`}
            >
              {answer.image_url && (
                <img
                  src={answer.image_url}
                  alt={answer.answer_text}
                  className="mb-3 h-20 w-full rounded object-cover"
                />
              )}
              <span className="text-sm font-medium">{answer.answer_text}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={prev}
          disabled={step === 0}
          className="flex items-center gap-1 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Назад
        </button>
        <button
          onClick={next}
          disabled={!selectedForCurrent}
          className="flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-40"
        >
          {step === sortedQuestions.length - 1 ? "Рассчитать" : "Далее"}
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
