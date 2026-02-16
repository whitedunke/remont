import Link from "next/link"
import { Phone, Send } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Ремонтольятти</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Профессиональный ремонт квартир в Тольятти с 2015 года. Более 500 выполненных проектов.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Навигация</h4>
            <nav className="mt-3 flex flex-col gap-2" aria-label="Footer navigation">
              <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Главная</Link>
              <Link href="/prices" className="text-sm text-muted-foreground hover:text-primary transition-colors">Цены</Link>
              <Link href="/reviews" className="text-sm text-muted-foreground hover:text-primary transition-colors">Отзывы</Link>
              <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">О нас</Link>
            </nav>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Контакты</h4>
            <div className="mt-3 flex flex-col gap-3">
              <a
                href="tel:+79674846622"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="h-4 w-4" />
                +7 (967) 484-66-22
              </a>
              <a
                href="https://t.me/alegmantana"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Send className="h-4 w-4" />
                Telegram
              </a>
              <a
                href="https://vk.com/club190644485"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.785 16.241s.288-.032.436-.194c.136-.148.132-.427.132-.427s-.02-1.304.587-1.496c.598-.188 1.368 1.259 2.184 1.814.616.42 1.084.327 1.084.327l2.178-.03s1.14-.07.6-.964c-.044-.073-.316-.661-1.624-1.869-1.37-1.264-1.186-1.06.463-3.248.904-1.197 1.323-2.318 1.14-2.545-.246-.307-1.857.02-1.857.02l-2.454.015s-.182-.025-.317.056c-.131.079-.216.263-.216.263s-.388 1.032-.905 1.91c-1.09 1.852-1.527 1.95-1.706 1.835-.415-.27-.311-1.083-.311-1.66 0-1.806.274-2.56-.533-2.756-.268-.065-.465-.108-1.15-.115-.879-.009-1.623.003-2.044.209-.28.137-.496.442-.364.46.163.021.532.1.728.364.253.341.244 1.107.244 1.107s.145 2.128-.34 2.392c-.332.18-.788-.188-1.767-1.874-.501-.863-.88-1.818-.88-1.818s-.073-.179-.203-.275c-.157-.116-.377-.153-.377-.153l-2.333.015s-.35.01-.478.162c-.114.135-.009.414-.009.414s1.824 4.267 3.89 6.415c1.893 1.97 4.043 1.84 4.043 1.84z" />
                </svg>
                ВКонтакте
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            {'Ремонтольятти \u00A9 2015\u2013' + new Date().getFullYear() + '. Все права защищены.'}
          </p>
        </div>
      </div>
    </footer>
  )
}
