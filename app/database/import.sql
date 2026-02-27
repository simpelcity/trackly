create table applications (
  id           bigint generated always as identity primary key,
  user_id      uuid references auth.users(id) on delete cascade not null,
  company      text not null,
  role         text not null,
  link         text default '',
  date_applied date,
  status       text not null default 'Applied',
  contact      text default '',
  follow_up    date,
  notes        text default '',
  created_at   timestamptz default now()
);

-- Enable Row Level Security (each user only sees their own rows)
alter table applications enable row level security;

create policy "Users manage their own applications"
  on applications for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);