import { Phone, Calculator } from "lucide-react"
import Link from "next/link"

type Props = {
  variant?: "hero" | "section"
  priceHref?: string
}

export function CtaButtons({ variant = "section", priceHref = "/prices" }: Props) {
  const isHero = variant === "hero"

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
      <a
        href="tel:+79674846622"
        className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors ${
          isHero
            ? "bg-primary px-6 py-3.5 text-base text-primary-foreground hover:bg-primary/90"
            : "bg-primary px-5 py-2.5 text-sm text-primary-foreground hover:bg-primary/90"
        }`}
      >
        <Phone className={isHero ? "h-5 w-5" : "h-4 w-4"} />
        Записаться
      </a>
      <Link
        href={priceHref}
        className={`inline-flex items-center justify-center gap-2 rounded-lg border border-border font-medium transition-colors ${
          isHero
            ? "bg-card/80 px-6 py-3.5 text-base text-foreground hover:bg-card backdrop-blur-sm"
            : "bg-card px-5 py-2.5 text-sm text-foreground hover:bg-secondary"
        }`}
      >
        <Calculator className={isHero ? "h-5 w-5" : "h-4 w-4"} />
        Узнать стоимость
      </Link>
    </div>
  )
}
