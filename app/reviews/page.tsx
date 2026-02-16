import type { Metadata } from "next"
import { getDb } from "@/lib/db"
import type { Review } from "@/lib/db"
import { ReviewsSection } from "@/components/reviews-section"

export const metadata: Metadata = {
  title: "Отзывы",
  description: "Отзывы клиентов о ремонте квартир в Тольятти. Реальные фото и комментарии.",
}

async function getReviews() {
  const sql = getDb()
  const reviews = (await sql`SELECT * FROM reviews WHERE is_visible = true ORDER BY sort_order ASC`) as Review[]
  return reviews
}

export default async function ReviewsPage() {
  const reviews = await getReviews()

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Отзывы наших клиентов
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground leading-relaxed">
            Фотографии из нашего альбома ВКонтакте и отзывы довольных клиентов
          </p>
        </div>
      </div>

      <ReviewsSection reviews={reviews} showAllLink={false} />
    </section>
  )
}
