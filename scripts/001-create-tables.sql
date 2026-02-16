-- Remontolyatti Database Schema

CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  vk_photo_url TEXT,
  review_text TEXT,
  author_name TEXT,
  sort_order INT DEFAULT 0,
  is_visible BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS work_stages (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  sort_order INT DEFAULT 0,
  is_visible BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS price_options (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  price_per_sqm DECIMAL(10,2),
  category TEXT,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS calculator_questions (
  id SERIAL PRIMARY KEY,
  question_text TEXT NOT NULL,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS calculator_answers (
  id SERIAL PRIMARY KEY,
  question_id INT REFERENCES calculator_questions(id) ON DELETE CASCADE,
  answer_text TEXT NOT NULL,
  price_modifier DECIMAL(10,2) DEFAULT 0,
  image_url TEXT,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS team_members (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT,
  bio TEXT,
  photo_url TEXT,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS company_info (
  id SERIAL PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT
);
