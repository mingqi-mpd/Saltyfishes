-- 只有在你【之前已经运行过旧版 schema.sql】时才需要运行这个文件。
-- 第一次搭建的话直接运行新版 schema.sql 就行，不用管这个。
create table public.replies(
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts on delete cascade,
  persona text not null default public.me() references public.profiles,
  text text not null check (char_length(trim(text)) between 1 and 150),
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.replies to authenticated;
alter table public.replies enable row level security;
create policy "everyone reads" on public.replies for select to authenticated using (true);
create policy "own insert" on public.replies for insert to authenticated with check (persona = public.me());
create policy "own update" on public.replies for update to authenticated using (persona = public.me()) with check (persona = public.me());
create policy "own delete" on public.replies for delete to authenticated using (persona = public.me());
alter publication supabase_realtime add table public.replies;
