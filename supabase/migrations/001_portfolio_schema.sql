-- ============================================================
-- Portfolio Supabase Schema
-- Run this in the Supabase SQL Editor (once, top-to-bottom)
-- ============================================================

-- ── personal_info ────────────────────────────────────────────
create table if not exists personal_info (
  id           serial primary key,
  name         text not null,
  role         text not null,
  tagline      text not null,
  bio          text not null,
  avatar       text,
  resume_link  text default '#',
  updated_at   timestamptz default now()
);

-- ── skills ───────────────────────────────────────────────────
create table if not exists skills (
  id       serial primary key,
  name     text not null,
  category text not null  -- 'AI/ML' | 'Frontend' | 'Backend' | 'Tools'
);

-- ── projects ─────────────────────────────────────────────────
create table if not exists projects (
  id          serial primary key,
  title       text not null,
  description text not null,
  tags        text[]  default '{}',   -- array of tag strings
  category    text not null,          -- 'AI/ML' | 'Full Stack' | 'Frontend' | 'Backend'
  github      text,
  live        text,
  sort_order  int  default 0
);

-- ── social_links ─────────────────────────────────────────────
create table if not exists social_links (
  id         serial primary key,
  name       text not null,
  url        text not null,
  icon       text not null,           -- matches lucide-react icon name: 'Github' | 'Linkedin' | 'Twitter' | 'Mail'
  sort_order int  default 0
);

-- ============================================================
-- Row Level Security — public read, no anonymous writes
-- ============================================================
alter table personal_info  enable row level security;
alter table skills         enable row level security;
alter table projects       enable row level security;
alter table social_links   enable row level security;

create policy "Public read personal_info"  on personal_info  for select using (true);
create policy "Public read skills"         on skills         for select using (true);
create policy "Public read projects"       on projects       for select using (true);
create policy "Public read social_links"   on social_links   for select using (true);
