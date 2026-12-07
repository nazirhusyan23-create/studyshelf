-- Run once in Supabase > SQL Editor. Safe to run more than once.
alter table books alter column board drop not null;
alter table books alter column grade drop not null;
alter table books alter column subject drop not null;
alter table books add column if not exists slug text;
alter table books add column if not exists category text;
alter table books add column if not exists tags text;
alter table books add column if not exists file_size bigint;
update books set slug = coalesce(slug, board || '-class-' || grade || '-' || subject) where slug is null;
update books set category = coalesce(category, 'Class ' || grade || ' Text Books (' || upper(board) || ')') where category is null;
create unique index if not exists books_slug_key on books (slug);
grant usage on schema public to anon, authenticated;
grant select on public.books to anon, authenticated;
grant insert, update, delete on public.books to authenticated;

-- Articles and exam papers
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  kind text not null default 'article',
  category text,
  excerpt text,
  body text not null,
  created_at timestamptz default now()
);
alter table articles enable row level security;
drop policy if exists "anyone can read articles" on articles;
create policy "anyone can read articles" on articles for select using (true);
drop policy if exists "admin can change articles" on articles;
create policy "admin can change articles" on articles for all to authenticated using (true) with check (true);
grant select on public.articles to anon, authenticated;
grant insert, update, delete on public.articles to authenticated;
