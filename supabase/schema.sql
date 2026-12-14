-- 四人の聖誕小屋 · 数据库结构
-- 在 Supabase 后台 → SQL Editor → New query，整段粘贴后点 Run（只需运行一次）

-- 当前登录的是谁：从登录邮箱 @ 前面那段取出（xz / jz / am / lg）
create or replace function public.me() returns text
language sql stable as $$
  select split_part(coalesce(auth.jwt()->>'email',''),'@',1)
$$;

-- 个人资料：四个人固定
create table public.profiles(
  persona text primary key check (persona in ('xz','jz','am','lg')),
  sig text not null default '' check (char_length(sig) <= 30),
  avatar_url text not null default '',
  updated_at timestamptz not null default now()
);
insert into public.profiles(persona) values ('xz'),('jz'),('am'),('lg');

-- 礼物清单：每项必须有文字，图片可选，每人最多 10 项
create table public.wishes(
  id uuid primary key default gen_random_uuid(),
  persona text not null default public.me() references public.profiles,
  text text not null check (char_length(trim(text)) between 1 and 120),
  img_url text not null default '',
  created_at timestamptz not null default now()
);
create or replace function public.wish_limit() returns trigger language plpgsql as $$
begin
  if (select count(*) from public.wishes where persona = new.persona) >= 10 then
    raise exception '每人最多10项礼物';
  end if;
  return new;
end $$;
create trigger wish_limit before insert on public.wishes
  for each row execute function public.wish_limit();

-- 说说
create table public.posts(
  id uuid primary key default gen_random_uuid(),
  persona text not null default public.me() references public.profiles,
  text text not null check (char_length(trim(text)) between 1 and 300),
  created_at timestamptz not null default now()
);

-- 说说的回复
create table public.replies(
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts on delete cascade,
  persona text not null default public.me() references public.profiles,
  text text not null check (char_length(trim(text)) between 1 and 150),
  created_at timestamptz not null default now()
);

-- 最近在看
create table public.watching(
  id uuid primary key default gen_random_uuid(),
  persona text not null default public.me() references public.profiles,
  title text not null check (char_length(trim(title)) between 1 and 40),
  kind text not null default '电视剧',
  rec text not null default 'y' check (rec in ('y','n','k')),
  note text not null default '' check (char_length(note) <= 60),
  created_at timestamptz not null default now()
);

-- 日程
create table public.plans(
  id uuid primary key default gen_random_uuid(),
  persona text not null default public.me() references public.profiles,
  day date not null,
  title text not null check (char_length(trim(title)) between 1 and 40),
  note text not null default '' check (char_length(note) <= 80),
  created_at timestamptz not null default now()
);

-- 组会
create table public.meets(
  id uuid primary key default gen_random_uuid(),
  persona text not null default public.me() references public.profiles,
  day date not null,
  tm time not null,
  tz text not null default '',
  reason text not null default '' check (char_length(reason) <= 120),
  created_at timestamptz not null default now()
);

-- 组会回复：参加 y / 不参加 n / 待定 m
create table public.rsvps(
  meet_id uuid not null references public.meets on delete cascade,
  persona text not null default public.me() references public.profiles,
  status text not null check (status in ('y','n','m')),
  updated_at timestamptz not null default now(),
  primary key (meet_id, persona)
);

-- 权限：登录后所有人都能看；每个人只能新增 / 修改 / 删除自己的内容
grant usage on schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
do $$
declare t text;
begin
  foreach t in array array['profiles','wishes','posts','replies','watching','plans','meets','rsvps'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "everyone reads" on public.%I for select to authenticated using (true)', t);
    execute format('create policy "own insert" on public.%I for insert to authenticated with check (persona = public.me())', t);
    execute format('create policy "own update" on public.%I for update to authenticated using (persona = public.me()) with check (persona = public.me())', t);
    execute format('create policy "own delete" on public.%I for delete to authenticated using (persona = public.me())', t);
    execute format('alter publication supabase_realtime add table public.%I', t);
  end loop;
end $$;

-- 图片存储：头像和礼物图片。每个人只能往自己的文件夹（xz/、jz/…）里传
insert into storage.buckets(id, name, public) values ('pics','pics', true)
  on conflict (id) do nothing;
create policy "pics upload own folder" on storage.objects for insert to authenticated
  with check (bucket_id = 'pics' and (storage.foldername(name))[1] = public.me());
create policy "pics delete own folder" on storage.objects for delete to authenticated
  using (bucket_id = 'pics' and (storage.foldername(name))[1] = public.me());
