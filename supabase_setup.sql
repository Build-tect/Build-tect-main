-- ============================================================
-- Buildtecture Supabase Database Setup
-- Run this in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/akdulykivgphgfnvkfwj/sql
-- ============================================================

-- PROJECTS table
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  client_name text default '',
  category text default 'Residential',
  location text default '',
  year text default '',
  size text default '',
  duration text default '',
  project_images text[] default '{}',
  overview text default '',
  challenge text default '',
  solution text default '',
  results text[] default '{}',
  pdf_url text default '',
  recognition text default '',
  slug text default '',
  created_at timestamptz default now()
);

-- If upgrading an existing projects table, add slug column if missing:
-- alter table public.projects add column if not exists slug text default '';
-- If upgrading an existing blogs table, add content column if missing:
-- alter table public.blogs add column if not exists content text default '';

-- PACKAGES table
create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tagline text default '',
  price text default '',
  badge text default '',
  feature_highlights text[] default '{}',
  display_order int default 0
);

-- Seed the 3 default packages (only if table is empty)
insert into public.packages (name, tagline, price, badge, feature_highlights, display_order)
select * from (values
  ('Basic',   'Essential quality for smart budgets',      'Starting from ₹1,599/sq ft', '',             array['Architectural Layout (2D)', 'Basic Elevation', 'Structural Design', 'Electrical Layout'], 1),
  ('Classic', 'Balanced design with premium finishes',    'Starting from ₹2,199/sq ft', 'Most Popular', array['Everything in Basic', '3D Visualization', 'Interior Design', 'MEP Drawings'], 2),
  ('Premium', 'Luxury architecture, fully customized',    'Starting from ₹3,499/sq ft', '',             array['Everything in Classic', 'Landscape Design', 'Smart Home Integration', 'Dedicated Project Manager'], 3)
) as v(name, tagline, price, badge, feature_highlights, display_order)
where not exists (select 1 from public.packages);

-- BLOGS table
create table if not exists public.blogs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  excerpt text default '',
  author text default '',
  date text default '',
  category text default 'Design',
  image text default '',
  slug text default '',
  read_time text default '',
  content text default '',
  created_at timestamptz default now()
);

-- ============================================================
-- Storage Buckets (run separately in Supabase Storage UI
-- or via the Storage section — create these two buckets):
--   1. project-images  (public)
--   2. project-pdfs    (public)
--   3. blog-images     (public)
-- ============================================================

-- RLS Policies — allow public read, authenticated write
-- (Enable RLS on each table in the Table Editor first)

alter table public.projects enable row level security;
alter table public.packages enable row level security;
alter table public.blogs    enable row level security;

-- Public read
create policy "Public read projects" on public.projects for select using (true);
create policy "Public read packages" on public.packages for select using (true);
create policy "Public read blogs"    on public.blogs    for select using (true);

-- Authenticated write (admin only via anon key + your app logic)
create policy "Auth insert projects" on public.projects for insert with check (true);
create policy "Auth update projects" on public.projects for update using (true);
create policy "Auth delete projects" on public.projects for delete using (true);

create policy "Auth update packages" on public.packages for update using (true);

create policy "Auth insert blogs" on public.blogs for insert with check (true);
create policy "Auth update blogs" on public.blogs for update using (true);
create policy "Auth delete blogs"  on public.blogs for delete using (true);

-- TEAM MEMBERS table
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text default '',
  image text default '',
  bio text default '',
  quote text default '',
  display_order int default 99
);

-- RLS
alter table public.team_members enable row level security;
create policy "Public read team"  on public.team_members for select using (true);
create policy "Auth insert team"  on public.team_members for insert with check (true);
create policy "Auth update team"  on public.team_members for update using (true);
create policy "Auth delete team"  on public.team_members for delete using (true);

-- Seed default team (only if empty)
insert into public.team_members (name, role, image, bio, quote, display_order)
select * from (values
  ('David Thompson',  'Founder & Lead Architect',  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', '20+ years of experience in sustainable architecture and urban planning.', 'Great architecture has the power to transform lives and communities.', 1),
  ('Sarah Mitchell',  'Construction Manager',      'https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=400&q=80', 'Expert in project management with a focus on quality and timely delivery.', 'Excellence is in the details, and every detail matters in construction.', 2),
  ('James Rodriguez', 'Senior Designer',           'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80', 'Innovative designer specializing in modern residential and commercial spaces.', 'Design is not just what it looks like, but how it works and feels.', 3),
  ('Emily Chen',      'Materials Specialist',      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80', 'Expert in sustainable materials and green building technologies.', 'Sustainable materials today create the legacy buildings of tomorrow.', 4)
) as v(name, role, image, bio, quote, display_order)
where not exists (select 1 from public.team_members);

-- Storage bucket for team photos (create manually in Supabase Storage as public bucket):
-- Bucket name: team-images

-- ============================================================
-- STORAGE BUCKET POLICIES
-- Run this if you get "row-level security policy" errors on upload
-- ============================================================

-- Ensure buckets exist and are public
insert into storage.buckets (id, name, public)
values
  ('project-images', 'project-images', true),
  ('project-pdfs',   'project-pdfs',   true),
  ('blog-images',    'blog-images',     true),
  ('team-images',    'team-images',     true)
on conflict (id) do update set public = true;

-- Upload policies (anon + authenticated)
create policy if not exists "Allow uploads project-images" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'project-images');

create policy if not exists "Allow uploads project-pdfs" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'project-pdfs');

create policy if not exists "Allow uploads blog-images" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'blog-images');

create policy if not exists "Allow uploads team-images" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'team-images');

-- Read policies
create policy if not exists "Allow public read project-images" on storage.objects
  for select to anon, authenticated using (bucket_id = 'project-images');

create policy if not exists "Allow public read project-pdfs" on storage.objects
  for select to anon, authenticated using (bucket_id = 'project-pdfs');

create policy if not exists "Allow public read blog-images" on storage.objects
  for select to anon, authenticated using (bucket_id = 'blog-images');

create policy if not exists "Allow public read team-images" on storage.objects
  for select to anon, authenticated using (bucket_id = 'team-images');

-- Delete policies
create policy if not exists "Allow delete project-images" on storage.objects
  for delete to anon, authenticated using (bucket_id = 'project-images');

create policy if not exists "Allow delete project-pdfs" on storage.objects
  for delete to anon, authenticated using (bucket_id = 'project-pdfs');

create policy if not exists "Allow delete blog-images" on storage.objects
  for delete to anon, authenticated using (bucket_id = 'blog-images');

create policy if not exists "Allow delete team-images" on storage.objects
  for delete to anon, authenticated using (bucket_id = 'team-images');
