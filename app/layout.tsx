import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'

import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

const _inter = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: {
    default: 'Ремонтольятти - Ремонт квартир в Тольятти',
    template: '%s | Ремонтольятти',
  },
  description: 'Профессиональный ремонт квартир в Тольятти. Косметический, стандартный, премиум и дизайнерский ремонт. Более 500 выполненных проектов с 2015 года.',
}

export const viewport: Viewport = {
  themeColor: '#9a7c6b',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen pt-14">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
