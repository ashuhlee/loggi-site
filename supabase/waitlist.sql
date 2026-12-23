create table public.waitlist (
  id bigint generated always as identity primary key,
  email text not null unique check (char_length(email) <= 254 and email ~ '^[^@\s]+@[^@\s]+$'),
  created_at timestamptz not null default now()
);

-- No policies, so visitors cannot read or change the table directly.
alter table public.waitlist enable row level security;

-- The site can only call this. A repeat signup succeeds without revealing that the address exists.
create function public.join_waitlist(signup_email text)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.waitlist (email)
  values (lower(trim(signup_email)))
  on conflict (email) do nothing;
$$;

grant execute on function public.join_waitlist(text) to anon;
