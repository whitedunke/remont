import type { PriceOption } from "@/lib/db"

type Props = {
  options: PriceOption[]
}

export function PriceOptions({ options }: Props) {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Варианты ремонта
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground leading-relaxed">
            Выберите подходящий вариант ремонта для вашей квартиры
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {options
            .sort((a, b) => a.sort_order - b.sort_order)
            .map((option) => (
              <article
                key={option.id}
                className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={option.image_url || "/placeholder.svg?height=300&width=400"}
                    alt={option.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-foreground">{option.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {option.description}
                  </p>
                  <div className="mt-4 border-t border-border pt-3">
                    <span className="text-xs text-muted-foreground">от</span>
                    <span className="ml-1 text-xl font-bold text-primary">
                      {Number(option.price_per_sqm).toLocaleString("ru-RU")}
                    </span>
                    <span className="ml-1 text-xs text-muted-foreground">{'\u20BD / м\u00B2'}</span>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </div>
    </section>
  )
}
