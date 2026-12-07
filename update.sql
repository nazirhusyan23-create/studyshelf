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
