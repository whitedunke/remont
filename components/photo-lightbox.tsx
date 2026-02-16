"use client"

import { useEffect, useCallback } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

type LightboxItem = {
  imageUrl: string
  text: string
  author?: string
}

type Props = {
  items: LightboxItem[]
  currentIndex: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export function PhotoLightbox({ items, currentIndex, onClose, onNavigate }: Props) {
  const item = items[currentIndex]
  const hasPrev = currentIndex > 0
  const hasNext = currentIndex < items.length - 1

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft" && hasPrev) onNavigate(currentIndex - 1)
      if (e.key === "ArrowRight" && hasNext) onNavigate(currentIndex + 1)
    },
    [onClose, onNavigate, currentIndex, hasPrev, hasNext]
  )

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [handleKeyDown])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/80 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
    >
      <div
        className="relative mx-4 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-foreground/60 text-card transition-colors hover:bg-foreground/80"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative flex items-center justify-center bg-foreground/5">
          {hasPrev && (
            <button
              onClick={() => onNavigate(currentIndex - 1)}
              className="absolute left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-card/80 text-foreground shadow-lg transition-colors hover:bg-card"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          <img
            src={item.imageUrl}
            alt={item.text || "Review photo"}
            className="max-h-[60vh] w-full object-contain"
          />

          {hasNext && (
            <button
              onClick={() => onNavigate(currentIndex + 1)}
              className="absolute right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-card/80 text-foreground shadow-lg transition-colors hover:bg-card"
              aria-label="Next photo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>

        {(item.text || item.author) && (
          <div className="border-t border-border px-6 py-4">
            {item.text && (
              <p className="text-sm leading-relaxed text-foreground">{item.text}</p>
            )}
            {item.author && (
              <p className="mt-2 text-xs font-medium text-muted-foreground">{'\u2014 ' + item.author}</p>
            )}
          </div>
        )}

        <div className="border-t border-border px-6 py-2 text-center">
          <span className="text-xs text-muted-foreground">
            {currentIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  )
}
