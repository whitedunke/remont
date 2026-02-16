import type { Metadata } from "next"
import { getDb } from "@/lib/db"
import type { CalculatorQuestion, CalculatorAnswer, PriceOption } from "@/lib/db"
import { CostCalculator } from "@/components/cost-calculator"
import { PriceOptions } from "@/components/price-options"

export const metadata: Metadata = {
  title: "Цены",
  description: "Рассчитайте стоимость ремонта квартиры в Тольятти. Онлайн-калькулятор и варианты ремонта.",
}

async function getPricesData() {
  const sql = getDb()
  const [questions, answers, options] = await Promise.all([
    sql`SELECT * FROM calculator_questions ORDER BY sort_order ASC` as Promise<CalculatorQuestion[]>,
    sql`SELECT * FROM calculator_answers ORDER BY sort_order ASC` as Promise<CalculatorAnswer[]>,
    sql`SELECT * FROM price_options ORDER BY sort_order ASC` as Promise<PriceOption[]>,
  ])
  return { questions, answers, options }
}

export default async function PricesPage() {
  const { questions, answers, options } = await getPricesData()

  return (
    <>
      {/* Calculator Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 text-center">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Рассчитайте стоимость ремонта
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground leading-relaxed">
              Ответьте на несколько вопросов и узнайте примерную стоимость ремонта вашей квартиры
            </p>
          </div>

          <CostCalculator questions={questions} answers={answers} />
        </div>
      </section>

      {/* Price Options */}
      <div className="bg-secondary/40">
        <PriceOptions options={options} />
      </div>
    </>
  )
}
