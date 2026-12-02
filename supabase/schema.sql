-- Run this SQL in your Supabase Dashboard -> SQL Editor
-- Creates the `enquiries` and `consultations` tables with Row Level Security (RLS).

create table if not exists public.enquiries (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now() not null,
  full_name text not null,
  email text not null,
  phone text,
  project_type text not null,
  location text not null,
  area_sqft text,
  message text not null,
  status text default 'new' not null
);

alter table public.enquiries enable row level security;

-- Allow anyone visiting the website to submit an enquiry
create policy "Allow public insert on enquiries"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (true);

-- Allow only logged-in admin users to read and update enquiries
create policy "Allow authenticated read on enquiries"
  on public.enquiries
  for select
  to authenticated
  using (true);

create policy "Allow authenticated update on enquiries"
  on public.enquiries
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Allow authenticated delete on enquiries"
  on public.enquiries
  for delete
  to authenticated
  using (true);

create table if not exists public.consultations (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now() not null,
  full_name text not null,
  email text not null,
  phone text not null,
  location text not null,
  preferred_date text,
  notes text,
  base_amount_inr integer not null,
  gateway_fee_inr integer not null,
  total_amount_inr integer not null,
  razorpay_payment_id text not null,
  status text default 'paid' not null
);

alter table public.consultations enable row level security;

create policy "Allow public insert on consultations"
  on public.consultations
  for insert
  to anon, authenticated
  with check (true);

create policy "Allow authenticated read on consultations"
  on public.consultations
  for select
  to authenticated
  using (true);

create policy "Allow authenticated update on consultations"
  on public.consultations
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Allow authenticated delete on consultations"
  on public.consultations
  for delete
  to authenticated
  using (true);
