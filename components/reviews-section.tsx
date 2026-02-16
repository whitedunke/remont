"use client"

import { useState } from "react"
import Link from "next/link"
import { Star } from "lucide-react"
import { PhotoLightbox } from "./photo-lightbox"
import type { Review } from "@/lib/db"

type Props = {
  reviews: Review[]
  showAllLink?: boolean
  limit?: number
}

export function ReviewsSection({ reviews, showAllLink = true, limit }: Props) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const displayed = limit ? reviews.slice(0, limit) : reviews

  const lightboxItems = displayed.map((r) => ({
    imageUrl: r.vk_photo_url || "/placeholder.svg?height=400&width=600",
    text: r.review_text || "",
    author: r.author_name || undefined,
  }))

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Отзывы наших клиентов
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground leading-relaxed">
            Мы гордимся каждым выполненным проектом. Посмотрите, что говорят наши клиенты.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayed.map((review, idx) => (
            <article
              key={review.id}
              className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
              onClick={() => setLightboxIndex(idx)}
            >
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={review.vk_photo_url || "/placeholder.svg?height=400&width=600"}
                  alt={`Review by ${review.author_name || "client"}`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <div className="mb-2 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="line-clamp-3 text-sm leading-relaxed text-foreground">
                  {review.review_text}
                </p>
                {review.author_name && (
                  <p className="mt-2 text-xs font-medium text-muted-foreground">
                    {review.author_name}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        {showAllLink && (
          <div className="mt-8 text-center">
            <Link
              href="/reviews"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
            >
              Смотреть все отзывы
            </Link>
          </div>
        )}
      </div>

      {lightboxIndex !== null && (
        <PhotoLightbox
          items={lightboxItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  )
}
