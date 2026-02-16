import { getDb } from "@/lib/db"
import type { Review, WorkStage } from "@/lib/db"
import { CtaButtons } from "@/components/cta-buttons"
import { ReviewsSection } from "@/components/reviews-section"
import { WorkStages } from "@/components/work-stages"

async function getHomeData() {
  const sql = getDb()
  const [reviews, stages] = await Promise.all([
    sql`SELECT * FROM reviews WHERE is_visible = true ORDER BY sort_order ASC` as Promise<Review[]>,
    sql`SELECT * FROM work_stages WHERE is_visible = true ORDER BY sort_order ASC` as Promise<WorkStage[]>,
  ])
  return { reviews, stages }
}

export default async function HomePage() {
  const { reviews, stages } = await getHomeData()

  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80"
            alt=""
            className="h-full w-full object-cover"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/50 to-foreground/70" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-card sm:text-5xl md:text-6xl">
            Ремонт квартир в Тольятти
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-card/85">
            Превращаем ваши идеи в уютное пространство. Профессиональный подход, качественные материалы, соблюдение сроков.
          </p>
          <div className="mt-8 flex justify-center">
            <CtaButtons variant="hero" priceHref="/prices" />
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4">
            {[
              { num: "10+", label: "лет опыта" },
              { num: "500+", label: "проектов" },
              { num: "100%", label: "гарантия" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg bg-card/10 px-4 py-3 backdrop-blur-sm">
                <div className="text-2xl font-bold text-card">{stat.num}</div>
                <div className="text-xs text-card/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <ReviewsSection reviews={reviews} showAllLink limit={6} />

      {/* Work Stages Section */}
      <WorkStages stages={stages} />
    </>
  )
}
