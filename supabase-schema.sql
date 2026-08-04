create extension if not exists "uuid-ossp";

create table if not exists public.members (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  house_number text not null,
  phone text,
  monthly_fee integer not null default 100,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default uuid_generate_v4(),
  member_id uuid not null references public.members(id) on delete restrict,
  amount integer not null check (amount > 0),
  payment_month integer not null check (payment_month between 1 and 12),
  payment_year integer not null check (payment_year >= 2020),
  payment_date date not null,
  payment_mode text not null default 'cash',
  remarks text,
  created_at timestamptz not null default now()
);

create table if not exists public.expenses (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  amount integer not null check (amount > 0),
  expense_date date not null,
  category text not null,
  remarks text,
  created_at timestamptz not null default now()
);

create index if not exists idx_members_is_active on public.members(is_active);
create index if not exists idx_members_house_number on public.members(house_number);
create index if not exists idx_payments_member_id on public.payments(member_id);
create index if not exists idx_payments_year_month on public.payments(payment_year, payment_month);
create index if not exists idx_expenses_date on public.expenses(expense_date);
create index if not exists idx_expenses_category on public.expenses(category);
