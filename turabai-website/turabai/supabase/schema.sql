-- Run once in the Supabase SQL editor.
create table public.admins (user_id uuid primary key references auth.users on delete cascade);
create or replace function public.is_admin() returns boolean language sql security definer set search_path = public stable
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

create sequence public.order_seq start 1001;
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  reference text unique not null default 'TA-' || nextval('public.order_seq'),
  user_id uuid references auth.users on delete set null,
  name text not null, email text not null, phone text, service text not null, budget text, details text not null, files text,
  status text not null default 'received' check (status in ('received','reviewing','quoted','in_progress','client_review','completed','cancelled')),
  quote_amount text, client_note text, created_at timestamptz not null default now()
);
create table public.inquiries (
  id uuid primary key default gen_random_uuid(), name text not null, email text not null, message text not null,
  status text not null default 'new', created_at timestamptz not null default now()
);
create table public.services (
  slug text primary key check (slug ~ '^[a-z0-9-]+$'), title text, category text, summary text, intro text, deliverables text,
  use_cases text, meta_title text, meta_description text, active boolean not null default true
);
create table public.posts (
  slug text primary key check (slug ~ '^[a-z0-9-]+$'), title text not null, description text, category text, tags text,
  author text, body text, published boolean not null default false, created_at timestamptz not null default now()
);
create table public.page_seo (path text primary key, title text, description text);

alter table public.admins enable row level security;
alter table public.orders enable row level security;
alter table public.inquiries enable row level security;
alter table public.services enable row level security;
alter table public.posts enable row level security;
alter table public.page_seo enable row level security;

create policy "see own admin row" on public.admins for select using (user_id = auth.uid());
create policy "own orders" on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy "admin updates orders" on public.orders for update using (public.is_admin()) with check (public.is_admin());
create policy "admin inquiries" on public.inquiries for all using (public.is_admin()) with check (public.is_admin());
-- Hidden services must be readable so the site knows to hide the built-in version.
create policy "read services" on public.services for select using (true);
create policy "admin services" on public.services for all using (public.is_admin()) with check (public.is_admin());
create policy "read published posts" on public.posts for select using (published or public.is_admin());
create policy "admin posts" on public.posts for all using (public.is_admin()) with check (public.is_admin());
create policy "read seo" on public.page_seo for select using (true);
create policy "admin seo" on public.page_seo for all using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public, file_size_limit) values ('quote-files','quote-files',false,4194304);
create policy "admin reads quote files" on storage.objects for select using (bucket_id = 'quote-files' and public.is_admin());

-- After signing up on /account, make yourself admin:
-- insert into public.admins select id from auth.users where email = 'turabai.011@gmail.com';
