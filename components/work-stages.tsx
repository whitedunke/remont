"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { CtaButtons } from "./cta-buttons"
import type { WorkStage } from "@/lib/db"

type Props = {
  stages: WorkStage[]
}

export function WorkStages({ stages }: Props) {
  const [active, setActive] = useState(0)
  const stage = stages[active]

  if (!stage) return null

  return (
    <section className="bg-secondary/40 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Этапы работы
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground leading-relaxed">
            Прозрачный процесс от первой консультации до сдачи объекта
          </p>
        </div>

        {/* Step indicators */}
        <div className="mb-8 flex items-center justify-center gap-2">
          {stages.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActive(idx)}
              className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                idx === active
                  ? "bg-primary text-primary-foreground"
                  : idx < active
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground"
              }`}
              aria-label={`Stage ${idx + 1}: ${s.title}`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        {/* Active stage card */}
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <div className="grid md:grid-cols-2">
            <div className="aspect-[4/3] md:aspect-auto">
              <img
                src={stage.image_url || "/placeholder.svg?height=400&width=600"}
                alt={stage.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <span className="mb-2 text-xs font-medium uppercase tracking-wider text-primary">
                {'Этап ' + (active + 1) + ' из ' + stages.length}
              </span>
              <h3 className="text-2xl font-semibold text-foreground">{stage.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{stage.description}</p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setActive(Math.max(0, active - 1))}
                  disabled={active === 0}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-secondary disabled:opacity-40"
                  aria-label="Previous stage"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setActive(Math.min(stages.length - 1, active + 1))}
                  disabled={active === stages.length - 1}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-secondary disabled:opacity-40"
                  aria-label="Next stage"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <CtaButtons />
        </div>
      </div>
    </section>
  )
}
