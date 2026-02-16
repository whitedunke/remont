import type { Metadata } from "next"
import { getDb } from "@/lib/db"
import type { TeamMember, CompanyInfo } from "@/lib/db"
import { TeamGrid } from "@/components/team-grid"
import { Phone, Send, MapPin, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "О нас",
  description: "Команда Ремонтольятти - профессиональный ремонт квартир в Тольятти с 2015 года.",
}

async function getAboutData() {
  const sql = getDb()
  const [members, infoRows] = await Promise.all([
    sql`SELECT * FROM team_members ORDER BY sort_order ASC` as Promise<TeamMember[]>,
    sql`SELECT * FROM company_info` as Promise<CompanyInfo[]>,
  ])

  const info: Record<string, string> = {}
  for (const row of infoRows) {
    info[row.key] = row.value || ""
  }

  return { members, info }
}

export default async function AboutPage() {
  const { members, info } = await getAboutData()

  return (
    <>
      {/* Company Story */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {'О компании ' + (info.name || 'Ремонтольятти')}
              </h1>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {info.description || "Профессиональный ремонт квартир в Тольятти."}
              </p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Мы стремимся к тому, чтобы каждый клиент получил именно тот результат, о котором мечтал. Наша команда профессионалов работает слаженно на каждом этапе, от первой консультации до сдачи готового объекта.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { value: info.years_experience || "10", label: "Лет опыта" },
                { value: info.completed_projects || "500", label: "Проектов выполнено" },
                { value: info.active_projects || "12", label: "Активных проектов" },
                { value: "100%", label: "Гарантия качества" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border bg-card p-5 text-center shadow-sm"
                >
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-secondary/40 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 text-center">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Наша команда
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground leading-relaxed">
              Профессионалы, которые делают ваш ремонт идеальным
            </p>
          </div>

          <TeamGrid members={members} />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 text-center">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Контакты
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground leading-relaxed">
              Свяжитесь с нами любым удобным способом
            </p>
          </div>

          <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
            <a
              href={'tel:' + (info.phone || '+79674846622')}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Телефон</div>
                <div className="font-medium text-foreground">+7 (967) 484-66-22</div>
              </div>
            </a>

            <a
              href={'https://t.me/' + (info.telegram || 'alegmantana').replace('@', '')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Send className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Telegram</div>
                <div className="font-medium text-foreground">{info.telegram || '@alegmantana'}</div>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Адрес</div>
                <div className="font-medium text-foreground">{info.address || 'г. Тольятти'}</div>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Режим работы</div>
                <div className="font-medium text-foreground">{info.working_hours || 'Пн-Пт: 9:00 - 19:00'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
