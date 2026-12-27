-- =========================================================================
-- AJ Home Spa Services — PERN stack schema (PostgreSQL)
-- Run with:  psql -U <user> -d homemassage -f schema.sql
--
-- IMPORTANT: this file is additive-only. It never drops a table, so running
-- it again (e.g. when a new feature adds a table) never erases content an
-- admin has already edited. To add a table, add a new CREATE TABLE IF NOT
-- EXISTS block below — never add a DROP TABLE statement here.
-- =========================================================================

DO $$ BEGIN
  CREATE TYPE service_category AS ENUM ('relaxation', 'therapeutic', 'specialty');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- -------------------------------------------------------------------------
-- 15 curated treatments shown on the Services page
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS services (
  id              SERIAL PRIMARY KEY,
  slug            TEXT NOT NULL UNIQUE,
  title           TEXT NOT NULL,
  category        service_category NOT NULL,
  category_label  TEXT NOT NULL,
  price_from_aed  INTEGER NOT NULL,
  icon_key        TEXT NOT NULL,
  image_url       TEXT NOT NULL,
  short_desc      TEXT NOT NULL,
  full_desc       TEXT NOT NULL,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- -------------------------------------------------------------------------
-- 14-row pricing menu, each with 60 / 90 / 120-minute tiers
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS packages (
  id          SERIAL PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  note        TEXT NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  is_active   BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS package_prices (
  id                SERIAL PRIMARY KEY,
  package_id        INTEGER NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
  duration_minutes  INTEGER NOT NULL CHECK (duration_minutes IN (30, 60, 90, 120)),
  price_aed         INTEGER NOT NULL CHECK (price_aed > 0),
  UNIQUE (package_id, duration_minutes)
);

-- -------------------------------------------------------------------------
-- The therapist roster shown on the About page
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS therapists (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL DEFAULT '',
  role        TEXT NOT NULL,
  initials    TEXT NOT NULL,
  years_experience INTEGER NOT NULL,
  specialty   TEXT NOT NULL,
  languages   TEXT NOT NULL,
  bio         TEXT NOT NULL,
  image_url   TEXT NOT NULL DEFAULT '',
  sort_order  INTEGER NOT NULL DEFAULT 0,
  is_active   BOOLEAN NOT NULL DEFAULT TRUE
);
ALTER TABLE therapists ADD COLUMN IF NOT EXISTS image_url TEXT NOT NULL DEFAULT '';
ALTER TABLE therapists ADD COLUMN IF NOT EXISTS name TEXT NOT NULL DEFAULT '';

-- -------------------------------------------------------------------------
-- Verified Google reviews shown on the Home page and could be extended
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS reviews (
  id             SERIAL PRIMARY KEY,
  initials       TEXT NOT NULL,
  reviewer_name  TEXT NOT NULL,
  meta           TEXT NOT NULL,
  body           TEXT NOT NULL,
  helpful_count  INTEGER NOT NULL DEFAULT 0,
  sort_order     INTEGER NOT NULL DEFAULT 0,
  is_active      BOOLEAN NOT NULL DEFAULT TRUE,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- -------------------------------------------------------------------------
-- Dubai neighborhoods with estimated arrival time
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS areas (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL UNIQUE,
  eta_text    TEXT NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  is_active   BOOLEAN NOT NULL DEFAULT TRUE
);

-- -------------------------------------------------------------------------
-- FAQ entries shown on the Contact page
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS faqs (
  id          SERIAL PRIMARY KEY,
  question    TEXT NOT NULL,
  answer      TEXT NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  is_active   BOOLEAN NOT NULL DEFAULT TRUE
);

-- -------------------------------------------------------------------------
-- Booking requests submitted from the booking modal (every page)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS bookings (
  id                     SERIAL PRIMARY KEY,
  service_name           TEXT NOT NULL,
  duration_minutes       INTEGER NOT NULL CHECK (duration_minutes IN (30, 60, 90, 120)),
  therapist_preference   TEXT NOT NULL,
  dubai_area             TEXT NOT NULL,
  preferred_time         TEXT NOT NULL,
  promo_applied          BOOLEAN NOT NULL DEFAULT FALSE,
  price_aed              INTEGER,
  status                 TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'confirmed', 'completed', 'cancelled')),
  created_at             TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- -------------------------------------------------------------------------
-- Concierge "contact us" form submissions
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_requests (
  id            SERIAL PRIMARY KEY,
  full_name     TEXT NOT NULL,
  phone         TEXT NOT NULL,
  dubai_area    TEXT NOT NULL,
  service_name  TEXT NOT NULL,
  notes         TEXT,
  status        TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- -------------------------------------------------------------------------
-- CMS: editable marketing copy for Home / About / Contact (key-value JSON)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS page_content (
  page_key    TEXT PRIMARY KEY,
  content     JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- -------------------------------------------------------------------------
-- CMS: site-wide contact details driving every action button / link
-- (header call button, WhatsApp float button, footer, contact cards)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS site_links (
  id          INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  phone       TEXT NOT NULL,
  whatsapp    TEXT NOT NULL,
  email       TEXT NOT NULL,
  instagram   TEXT NOT NULL,
  facebook    TEXT NOT NULL,
  address     TEXT NOT NULL,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- -------------------------------------------------------------------------
-- CMS admin accounts
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS admin_users (
  id             SERIAL PRIMARY KEY,
  username       TEXT NOT NULL UNIQUE,
  password_hash  TEXT NOT NULL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- -------------------------------------------------------------------------
-- Media library: every file uploaded through the CMS
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS media (
  id             SERIAL PRIMARY KEY,
  filename       TEXT NOT NULL,
  url            TEXT NOT NULL,
  original_name  TEXT NOT NULL,
  mime_type      TEXT NOT NULL,
  size_bytes     INTEGER NOT NULL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- -------------------------------------------------------------------------
-- CMS: named image slots for page backgrounds not tied to a service
-- (About hero/story, Services hero, Contact hero) — picked from the media
-- library or any direct image URL
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS site_images (
  slot_key    TEXT PRIMARY KEY,
  image_url   TEXT NOT NULL,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- -------------------------------------------------------------------------
-- Blog posts
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS blog_posts (
  id               SERIAL PRIMARY KEY,
  slug             TEXT NOT NULL UNIQUE,
  title            TEXT NOT NULL,
  excerpt          TEXT NOT NULL,
  content          TEXT NOT NULL,
  cover_image_url  TEXT NOT NULL,
  author_name      TEXT NOT NULL DEFAULT 'AJ Home Spa Services',
  is_published     BOOLEAN NOT NULL DEFAULT TRUE,
  published_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- -------------------------------------------------------------------------
-- Location (area) landing pages — one per Dubai district, each with its own
-- unique local content (not a templated city-name swap)
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS location_pages (
  id                     SERIAL PRIMARY KEY,
  slug                   TEXT NOT NULL UNIQUE,
  area_name              TEXT NOT NULL,
  eta_text               TEXT NOT NULL,
  hero_tagline           TEXT NOT NULL,
  intro                  TEXT NOT NULL,
  landmarks              TEXT NOT NULL,
  local_life             TEXT NOT NULL,
  access_notes           TEXT NOT NULL,
  popular_service_slugs  TEXT[] NOT NULL DEFAULT '{}',
  meta_title             TEXT NOT NULL,
  meta_description       TEXT NOT NULL,
  sort_order             INTEGER NOT NULL DEFAULT 0,
  is_active              BOOLEAN NOT NULL DEFAULT TRUE,
  created_at             TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS location_faqs (
  id           SERIAL PRIMARY KEY,
  location_id  INTEGER NOT NULL REFERENCES location_pages(id) ON DELETE CASCADE,
  question     TEXT NOT NULL,
  answer       TEXT NOT NULL,
  sort_order   INTEGER NOT NULL DEFAULT 0
);

-- -------------------------------------------------------------------------
-- Case studies / persona pages — illustrative client-journey content used
-- for long-tail, intent-rich search queries
-- -------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS case_studies (
  id               SERIAL PRIMARY KEY,
  slug             TEXT NOT NULL UNIQUE,
  title            TEXT NOT NULL,
  persona          TEXT NOT NULL,
  area_name        TEXT,
  service_name     TEXT NOT NULL,
  summary          TEXT NOT NULL,
  challenge        TEXT NOT NULL,
  approach         TEXT NOT NULL,
  outcome          TEXT NOT NULL,
  cover_image_url  TEXT NOT NULL,
  sort_order       INTEGER NOT NULL DEFAULT 0,
  is_active        BOOLEAN NOT NULL DEFAULT TRUE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Lets new FAQs be added later with ON CONFLICT (question) DO NOTHING,
-- without disturbing FAQs an admin has already edited in place.
CREATE UNIQUE INDEX IF NOT EXISTS idx_faqs_question_unique ON faqs(question);

CREATE INDEX IF NOT EXISTS idx_services_category ON services(category) WHERE is_active;
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_requests_created_at ON contact_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published_at ON blog_posts(published_at DESC) WHERE is_published;
CREATE INDEX IF NOT EXISTS idx_location_pages_sort ON location_pages(sort_order) WHERE is_active;
CREATE INDEX IF NOT EXISTS idx_location_faqs_location ON location_faqs(location_id);
CREATE INDEX IF NOT EXISTS idx_case_studies_sort ON case_studies(sort_order) WHERE is_active;
