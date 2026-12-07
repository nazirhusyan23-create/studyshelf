-- Run once in Supabase > SQL Editor (adds the new columns)
alter table books add column if not exists tags text;
alter table books add column if not exists file_size bigint;
