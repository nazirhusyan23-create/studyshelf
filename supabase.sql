-- Run this once in Supabase > SQL Editor
create table books (
  id uuid primary key default gen_random_uuid(),
  board text not null,            -- e.g. fbise
  grade text not null,            -- e.g. 9
  subject text not null,          -- e.g. mathematics
  title text not null,
  publisher text default 'National Book Foundation (NBF)',
  session text,                   -- e.g. 2026-2027
  description text,
  chapters text[] default '{}',
  tags text,
  file_size bigint,
  cover_url text,
  pdf_url text not null,
  created_at timestamptz default now(),
  unique (board, grade, subject)
);

alter table books enable row level security;
create policy "anyone can read books" on books for select using (true);
create policy "signed-in admin can change books" on books for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public) values ('books', 'books', true) on conflict do nothing;
create policy "anyone can read files" on storage.objects for select using (bucket_id = 'books');
create policy "signed-in admin can change files" on storage.objects for all to authenticated
  using (bucket_id = 'books') with check (bucket_id = 'books');
