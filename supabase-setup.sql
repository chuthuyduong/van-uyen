-- Văn Uyển v10: chạy một lần trong Supabase SQL Editor, trước khi nhập dữ liệu thật.
begin;
create table public.vu_profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 email text not null, name text not null default '',
 role text not null default 'student' check(role in ('teacher','student')),
 grade smallint check(grade in (7,8,9)), active boolean not null default false,
 created_at timestamptz not null default now()
);
create table public.vu_state (
 user_id uuid not null references public.vu_profiles(id) on delete cascade,
 kind text not null check(kind in ('progress','exam','writing')),
 data jsonb not null check(jsonb_typeof(data)='object'),
 updated_at timestamptz not null default now(),
 primary key(user_id,kind)
);
create table public.vu_assignments (
 id uuid primary key default gen_random_uuid(),
 student_id uuid not null references public.vu_profiles(id) on delete cascade,
 title text not null check(length(title) between 1 and 200),
 kind text not null check(kind in ('quiz','exam','writing')),
 content_id text not null, instructions text not null default '', due_at timestamptz,
 created_at timestamptz not null default now()
);
create table public.vu_submissions (
 id uuid primary key default gen_random_uuid(),
 student_id uuid not null references public.vu_profiles(id) on delete cascade,
 assignment_id uuid references public.vu_assignments(id) on delete set null,
 kind text not null check(kind in ('quiz','exam','writing')),
 content_id text not null, title text not null, payload jsonb not null,
 submitted_at timestamptz not null default now(),
 teacher_score numeric check(teacher_score between 0 and 10),
 teacher_comment text not null default '', graded_at timestamptz
);
create index on public.vu_assignments(student_id);
create index on public.vu_submissions(student_id);
create index on public.vu_submissions(assignment_id);
create function public.vu_new_user() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.vu_profiles(id,email,name) values(new.id,coalesce(new.email,''),coalesce(new.raw_user_meta_data->>'name','')) on conflict(id) do nothing;
 return new;
end; $$;
revoke all on function public.vu_new_user() from public,anon,authenticated;
create trigger vu_user_created after insert on auth.users for each row execute function public.vu_new_user();
insert into public.vu_profiles(id,email,name) select id,coalesce(email,''),coalesce(raw_user_meta_data->>'name','') from auth.users on conflict(id) do nothing;
create function public.vu_is_teacher() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.vu_profiles where id=auth.uid() and role='teacher' and active)
$$;
create function public.vu_is_active() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.vu_profiles where id=auth.uid() and active)
$$;
revoke all on function public.vu_is_teacher(),public.vu_is_active() from public,anon;
grant execute on function public.vu_is_teacher(),public.vu_is_active() to authenticated;
alter table public.vu_profiles enable row level security;
alter table public.vu_state enable row level security;
alter table public.vu_assignments enable row level security;
alter table public.vu_submissions enable row level security;
revoke all on public.vu_profiles,public.vu_state,public.vu_assignments,public.vu_submissions from anon,authenticated,public;
grant select on public.vu_profiles to authenticated;
grant update(name,grade,active) on public.vu_profiles to authenticated;
grant select,insert,update on public.vu_state to authenticated;
grant select,insert,delete on public.vu_assignments to authenticated;
grant select on public.vu_submissions to authenticated;
grant insert(id,student_id,assignment_id,kind,content_id,title,payload) on public.vu_submissions to authenticated;
grant update(teacher_score,teacher_comment,graded_at) on public.vu_submissions to authenticated;
create policy vu_profiles_read on public.vu_profiles for select to authenticated using(id=auth.uid() or public.vu_is_teacher());
create policy vu_profiles_edit on public.vu_profiles for update to authenticated using(public.vu_is_teacher() and role='student') with check(public.vu_is_teacher() and role='student');
create policy vu_state_read on public.vu_state for select to authenticated using((user_id=auth.uid() and public.vu_is_active()) or (public.vu_is_teacher() and kind='progress'));
create policy vu_state_insert on public.vu_state for insert to authenticated with check(user_id=auth.uid() and public.vu_is_active());
create policy vu_state_update on public.vu_state for update to authenticated using(user_id=auth.uid() and public.vu_is_active()) with check(user_id=auth.uid() and public.vu_is_active());
create policy vu_assignment_read on public.vu_assignments for select to authenticated using(public.vu_is_teacher() or (student_id=auth.uid() and public.vu_is_active()));
create policy vu_assignment_insert on public.vu_assignments for insert to authenticated with check(public.vu_is_teacher() and exists(select 1 from public.vu_profiles p where p.id=student_id and p.role='student' and p.active));
create policy vu_assignment_delete on public.vu_assignments for delete to authenticated using(public.vu_is_teacher());
create policy vu_submission_read on public.vu_submissions for select to authenticated using(public.vu_is_teacher() or (student_id=auth.uid() and public.vu_is_active()));
create policy vu_submission_insert on public.vu_submissions for insert to authenticated with check(
 student_id=auth.uid() and public.vu_is_active() and not public.vu_is_teacher() and
 (assignment_id is null or exists(select 1 from public.vu_assignments a where a.id=assignment_id and a.student_id=auth.uid() and a.kind=vu_submissions.kind and a.content_id=vu_submissions.content_id))
);
create policy vu_submission_grade on public.vu_submissions for update to authenticated using(public.vu_is_teacher()) with check(public.vu_is_teacher());
commit;
