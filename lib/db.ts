import { neon } from "@neondatabase/serverless"

export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set")
  }
  return neon(process.env.DATABASE_URL)
}

export type Review = {
  id: number
  vk_photo_url: string | null
  review_text: string | null
  author_name: string | null
  sort_order: number
  is_visible: boolean
  created_at: string
}

export type WorkStage = {
  id: number
  title: string
  description: string | null
  image_url: string | null
  sort_order: number
  is_visible: boolean
}

export type PriceOption = {
  id: number
  title: string
  description: string | null
  image_url: string | null
  price_per_sqm: number
  category: string | null
  sort_order: number
}

export type CalculatorQuestion = {
  id: number
  question_text: string
  sort_order: number
}

export type CalculatorAnswer = {
  id: number
  question_id: number
  answer_text: string
  price_modifier: number
  image_url: string | null
  sort_order: number
}

export type TeamMember = {
  id: number
  name: string
  role: string | null
  bio: string | null
  photo_url: string | null
  sort_order: number
}

export type CompanyInfo = {
  id: number
  key: string
  value: string | null
}
