-- ReMedica テーブル定義（Supabaseの管理画面 → SQL Editor に貼って実行）
-- 金額はすべてUSDのセント単位の整数（$1,250.00 → 125000）
-- 権限は RLS（行単位の権限）と API 側のチェックの両方で守る。API は service_role キーでアクセスする前提。

create extension if not exists pgcrypto;

-- ===== 一覧（マスタ） =====
create table if not exists genres (
  id text primary key,
  name_ja text not null, name_en text not null, name_zh text,
  sort int not null default 0
);
create table if not exists departments (
  id text primary key,
  name_ja text not null, name_en text not null, name_zh text,
  sort int not null default 0
);

-- ===== アカウント =====
create table if not exists buyers (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete set null,
  email text not null unique,
  name text not null,
  company text,
  country text not null,
  address text,
  phone text,
  lang text not null default 'en',
  status text not null default 'active' check (status in ('active','suspended','deleted')),
  rating_good int not null default 0, rating_normal int not null default 0, rating_bad int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists sellers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_en text,
  logo_path text,
  country text not null,
  address text,
  seller_type text not null check (seller_type in ('corp','sole')),
  review_status text not null default 'draft' check (review_status in ('draft','pending','approved','rejected','suspended')),
  reject_reason text,
  interviewed boolean not null default false,
  yakki_classes text[] not null default '{}',       -- general / controlled / highly / maintenance
  yakki_expires date,
  bank_info jsonb,                                  -- USDを受け取れる口座
  vacation boolean not null default false,
  vacation_until date,
  is_ag boolean not null default false,             -- A&G企画株式会社自身（運営の出品）
  founded int, employees int, business text, langs text[] default '{}',
  response_rate numeric, avg_reply_hours numeric,
  rating_good int not null default 0, rating_normal int not null default 0, rating_bad int not null default 0,
  referred_by uuid references sellers(id),
  created_at timestamptz not null default now()
);

create table if not exists seller_staff (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references sellers(id) on delete cascade,
  auth_user_id uuid unique references auth.users(id) on delete set null,
  email text not null unique,
  name text,
  role text not null check (role in ('owner','manager','staff')),
  status text not null default 'invited' check (status in ('invited','active','suspended')),
  created_at timestamptz not null default now()
);

create table if not exists admin_staff (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete set null,
  email text not null unique,
  name text,
  role text not null check (role in ('super','admin','accounting','operator')),
  status text not null default 'invited' check (status in ('invited','active','suspended')),
  created_at timestamptz not null default now()
);

create table if not exists seller_documents (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references sellers(id) on delete cascade,
  doc_type text not null,                            -- registry / opening / id_card / license
  file_path text not null,                           -- private-docs バケット
  created_at timestamptz not null default now()
);

create table if not exists fee_rates (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references sellers(id) on delete cascade,
  rate numeric(5,2) not null,                        -- 5.00 = 5%
  valid_from date not null default current_date,
  valid_to date,
  note text
);

-- ===== 商品 =====
create sequence if not exists item_no_seq start 1;
create table if not exists items (
  id uuid primary key default gen_random_uuid(),
  item_no text unique not null default ('RM-' || lpad(nextval('item_no_seq')::text, 6, '0')),
  seller_id uuid not null references sellers(id),
  name text not null,
  maker text not null,
  model text not null,
  model_norm text generated always as (lower(regexp_replace(model, '[\s\-_.・]', '', 'g'))) stored,
  made_year int, made_month int,
  genre_id text not null references genres(id),
  department_ids text[] not null default '{}',
  condition text not null check (condition in ('new','unused','likenew','good','used','fair','junk')),
  price_cents bigint not null check (price_cents > 0),
  prev_price_cents bigint,
  stock int not null default 1 check (stock >= 0),
  reserved int not null default 0 check (reserved >= 0),
  ship_from text not null,
  description text not null,
  accessories text,
  maintenance text,
  warranty text not null default 'none',
  video_url text,
  yakki_class text,
  maker_notified_on date,
  source_lang text not null,
  search_en text,                                    -- 英語の検索用テキスト（多言語検索）
  status text not null default 'draft' check (status in ('draft','listed','negotiating','sold','suspended')),
  suspend_reason text,
  featured boolean not null default false,
  tags text[] not null default '{}',
  views int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists items_status_idx on items(status, created_at desc);
create index if not exists items_genre_idx on items(genre_id);
create index if not exists items_model_idx on items(model_norm);

create table if not exists item_media (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references items(id) on delete cascade,
  kind text not null check (kind in ('photo','video','nameplate','document')),
  path text,                                          -- item-media バケット
  url text,                                           -- YouTube等
  sort int not null default 0
);

-- 翻訳結果（商品・メッセージ・お知らせで共用。同じ文章は二度翻訳しない）
create table if not exists translations (
  source_hash text not null,
  lang text not null,
  text text not null,
  created_at timestamptz not null default now(),
  primary key (source_hash, lang)
);

-- ===== 購入前の問い合わせ =====
create table if not exists inquiries (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references items(id),
  buyer_id uuid not null references buyers(id),
  seller_id uuid not null references sellers(id),
  created_at timestamptz not null default now(),
  unique (item_id, buyer_id)
);
create table if not exists inquiry_messages (
  id uuid primary key default gen_random_uuid(),
  inquiry_id uuid not null references inquiries(id) on delete cascade,
  sender text not null check (sender in ('buyer','seller')),
  body text not null,
  lang text not null,
  bank_warning boolean not null default false,
  created_at timestamptz not null default now()
);

-- ===== 取引 =====
create sequence if not exists deal_no_seq start 1;
create sequence if not exists invoice_no_seq start 1;
create table if not exists deals (
  id uuid primary key default gen_random_uuid(),
  deal_no text unique not null default ('D-' || lpad(nextval('deal_no_seq')::text, 6, '0')),
  item_id uuid not null references items(id),
  qty int not null default 1 check (qty > 0),
  buyer_id uuid not null references buyers(id),
  seller_id uuid not null references sellers(id),
  ship_country text not null,
  ship_address text not null,
  wish_transport text,
  subtotal_cents bigint not null,
  shipping_cents bigint,
  incoterm text check (incoterm in ('EXW','FOB','CIF','DAP','DDP')),
  transport text check (transport in ('courier','air','sea')),
  duty_payer text check (duty_payer in ('buyer','seller')),
  lead_days int,
  fee_rate numeric(5,2) not null,                    -- 取引時点の率を記録
  fee_cents bigint generated always as (round(subtotal_cents * fee_rate / 100)) stored,
  total_cents bigint generated always as (subtotal_cents + coalesce(shipping_cents, 0)) stored,
  status text not null default 'requested' check (status in ('requested','quoted','awaiting_payment','payment_confirmed','shipped','received','reviewed','paid_out','cancelled','disputed')),
  respond_by date,
  quote_expires date,
  invoice_no text unique,
  pay_deadline date,
  carrier text, tracking_no text,
  hold boolean not null default false,
  hold_until date,
  dispute_reason text,
  cancel_reason text,
  refunded boolean not null default false,
  requested_at timestamptz not null default now(),
  quoted_at timestamptz, accepted_at timestamptz, buyer_paid_at timestamptz, payment_confirmed_at timestamptz,
  shipped_at timestamptz, received_at timestamptz, reviewed_at timestamptz, paid_out_at timestamptz,
  disputed_at timestamptz, cancelled_at timestamptz
);
create index if not exists deals_buyer_idx on deals(buyer_id);
create index if not exists deals_seller_idx on deals(seller_id);
create index if not exists deals_status_idx on deals(status);

create table if not exists deal_messages (
  id uuid primary key default gen_random_uuid(),
  deal_id uuid not null references deals(id) on delete cascade,
  sender text not null check (sender in ('buyer','seller','admin')),
  sender_id uuid,
  body text not null,
  lang text not null,
  bank_warning boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  deal_id uuid not null references deals(id),
  from_side text not null check (from_side in ('buyer','seller')),
  score text not null check (score in ('good','normal','bad')),
  comment text,
  created_at timestamptz not null default now(),
  unique (deal_id, from_side)
);

create table if not exists export_docs (
  id uuid primary key default gen_random_uuid(),
  deal_id uuid not null unique references deals(id) on delete cascade,
  weight_kg numeric, dimensions text, packages int, hs_code text, origin text,
  ci_path text, pl_path text,
  updated_at timestamptz not null default now()
);

-- ===== 入金・支払い =====
create table if not exists bank_imports (
  id uuid primary key default gen_random_uuid(),
  file_path text,
  imported_by uuid references admin_staff(id),
  created_at timestamptz not null default now()
);
create table if not exists bank_lines (
  id uuid primary key default gen_random_uuid(),
  import_id uuid references bank_imports(id) on delete cascade,
  paid_on date not null,
  sender text,
  reference text,
  amount_cents bigint not null,
  match_status text not null default 'unchecked' check (match_status in ('unchecked','matched','short','over','noref','confirmed')),
  deal_id uuid references deals(id)
);

create table if not exists payouts (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references sellers(id),
  month text not null,                               -- '2026-11'
  gross_cents bigint not null,
  fee_cents bigint not null,
  transfer_fee_cents bigint not null,
  status text not null default 'pending' check (status in ('pending','held','paid')),
  paid_on date,
  statement_path text,
  unique (seller_id, month)
);
create table if not exists payout_items (
  payout_id uuid not null references payouts(id) on delete cascade,
  deal_id uuid not null references deals(id),
  primary key (payout_id, deal_id)
);

-- ===== 通報・ブロックなど =====
create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  reporter_type text not null check (reporter_type in ('buyer','seller','guest')),
  reporter_id uuid,
  target_type text not null check (target_type in ('item','seller','buyer','message')),
  target_id uuid not null,
  reason text not null check (reason in ('fake','banned','fraud','abuse','noreply','other')),
  body text,
  status text not null default 'open' check (status in ('open','in_progress','done')),
  memo text,
  created_at timestamptz not null default now()
);
create table if not exists blocks (
  blocker_type text not null, blocker_id uuid not null,
  blocked_type text not null, blocked_id uuid not null,
  created_at timestamptz not null default now(),
  primary key (blocker_type, blocker_id, blocked_type, blocked_id)
);
create table if not exists favorites (buyer_id uuid references buyers(id) on delete cascade, item_id uuid references items(id) on delete cascade, created_at timestamptz default now(), primary key (buyer_id, item_id));
create table if not exists follows (buyer_id uuid references buyers(id) on delete cascade, seller_id uuid references sellers(id) on delete cascade, created_at timestamptz default now(), primary key (buyer_id, seller_id));
create table if not exists saved_searches (id uuid primary key default gen_random_uuid(), buyer_id uuid references buyers(id) on delete cascade, query jsonb not null, created_at timestamptz default now());
create table if not exists view_history (buyer_id uuid references buyers(id) on delete cascade, item_id uuid references items(id) on delete cascade, viewed_at timestamptz default now(), primary key (buyer_id, item_id));

-- フェーズ3
create table if not exists wanted_requests (id uuid primary key default gen_random_uuid(), buyer_id uuid references buyers(id), genre_id text references genres(id), maker text, model text, budget_cents bigint, ship_country text, deadline date, note text, created_at timestamptz default now());
create table if not exists wanted_proposals (id uuid primary key default gen_random_uuid(), request_id uuid references wanted_requests(id) on delete cascade, seller_id uuid references sellers(id), item_id uuid references items(id), message text, created_at timestamptz default now());
create table if not exists referrals (id uuid primary key default gen_random_uuid(), referrer_id uuid references sellers(id), referred_id uuid references sellers(id), discount_rate numeric(5,2), valid_months int, created_at timestamptz default now());

create table if not exists announcements (
  id uuid primary key default gen_random_uuid(),
  target text not null check (target in ('all','buyer','seller')),
  title text not null, body text not null, lang text not null default 'ja',
  send_at timestamptz not null default now()
);
create table if not exists support_tickets (id uuid primary key default gen_random_uuid(), requester_type text, requester_id uuid, subject text, status text default 'open' check (status in ('open','in_progress','done')), created_at timestamptz default now());
create table if not exists support_messages (id uuid primary key default gen_random_uuid(), ticket_id uuid references support_tickets(id) on delete cascade, sender text, body text, lang text, created_at timestamptz default now());
create table if not exists device_tokens (id uuid primary key default gen_random_uuid(), buyer_id uuid references buyers(id) on delete cascade, token text unique, platform text, created_at timestamptz default now());
create table if not exists exchange_rates (currency text primary key, per_usd numeric not null, updated_at timestamptz not null default now());
create table if not exists audit_logs (id bigserial primary key, actor_type text, actor_id uuid, actor_name text, action text not null, target text, created_at timestamptz not null default now());
create table if not exists settings (key text primary key, value jsonb not null);

-- ===== RLS（行単位の権限） =====
-- 基本方針：画面からは Supabase を直接さわらず、Vercel API（service_role）経由で読み書きする。
-- 念のため全テーブルで RLS を有効にし、公開してよいものだけ anon に読ませる。
do $$
declare t text;
begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end $$;

drop policy if exists "public read listed items" on items;
create policy "public read listed items" on items for select using (status in ('listed','negotiating','sold'));
drop policy if exists "public read approved sellers" on sellers;
create policy "public read approved sellers" on sellers for select using (review_status = 'approved');
drop policy if exists "public read genres" on genres;
create policy "public read genres" on genres for select using (true);
drop policy if exists "public read departments" on departments;
create policy "public read departments" on departments for select using (true);
drop policy if exists "public read media" on item_media;
create policy "public read media" on item_media for select using (true);
drop policy if exists "public read rates" on exchange_rates;
create policy "public read rates" on exchange_rates for select using (true);

-- ===== Storage（保存場所） =====
insert into storage.buckets (id, name, public) values ('item-media', 'item-media', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('private-docs', 'private-docs', false) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('invoices', 'invoices', false) on conflict (id) do nothing;
