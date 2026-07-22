create table if not exists public.activity_media (
  id uuid primary key default gen_random_uuid(),
  activity_key text not null,
  activity_category text not null,
  media_type text not null
    check (media_type in ('image', 'video')),
  storage_bucket text not null default 'website-assets',
  storage_path text not null,
  poster_storage_path text,
  mime_type text,
  title text,
  description text not null,
  alt_text text not null,
  width integer check (width is null or width > 0),
  height integer check (height is null or height > 0),
  duration_seconds numeric check (duration_seconds is null or duration_seconds >= 0),
  event_date date,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint activity_media_storage_path_unique unique (storage_bucket, storage_path),
  constraint activity_media_video_poster_check check (
    media_type = 'video' or poster_storage_path is null
  )
);

create index if not exists activity_media_published_category_sort_idx
  on public.activity_media (activity_category, sort_order, event_date desc, id)
  where is_published = true;

create index if not exists activity_media_activity_key_idx
  on public.activity_media (activity_key, sort_order, id);

alter table public.activity_media enable row level security;

drop policy if exists "Public can read published activity media" on public.activity_media;
create policy "Public can read published activity media"
  on public.activity_media
  for select
  to anon, authenticated
  using (is_published = true);

revoke insert, update, delete on public.activity_media from anon, authenticated;
grant select on public.activity_media to anon, authenticated;

create or replace function public.set_activity_media_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_activity_media_updated_at on public.activity_media;
create trigger set_activity_media_updated_at
before update on public.activity_media
for each row execute function public.set_activity_media_updated_at();

comment on table public.activity_media is
  'Published images and videos displayed in the website activities gallery.';
comment on column public.activity_media.activity_key is
  'Stable activity identifier such as football-july-2026.';
comment on column public.activity_media.activity_category is
  'Category key matching the website activity filters.';
comment on column public.activity_media.storage_path is
  'Object path inside storage_bucket; do not store a full public URL.';
comment on column public.activity_media.poster_storage_path is
  'Optional poster image path for video media.';
