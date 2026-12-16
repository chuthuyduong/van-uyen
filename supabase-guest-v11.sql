-- Run on existing project; no existing data is deleted or changed.
begin;
create table if not exists public.vu_guest_submissions (
 id uuid primary key, student_name text not null check(length(btrim(student_name)) between 1 and 100),
 grade integer not null check(grade in (7,8,9)), kind text not null check(kind in ('quiz','exam','writing')),
 content_id text not null check(length(content_id) between 1 and 200), title text not null check(length(title) between 1 and 300),
 payload jsonb not null check(jsonb_typeof(payload)='object' and octet_length(payload::text)<=524288), submitted_at timestamptz not null default now()
);
alter table public.vu_guest_submissions enable row level security;
revoke all on public.vu_guest_submissions from public,anon,authenticated;
grant select on public.vu_guest_submissions to authenticated;
drop policy if exists vu_guest_teacher_read on public.vu_guest_submissions;
create policy vu_guest_teacher_read on public.vu_guest_submissions for select to authenticated using (public.vu_is_teacher());
create or replace function public.vu_receive_guest(p_id uuid,p_name text,p_grade integer,p_kind text,p_content text,p_title text,p_payload jsonb) returns void
language plpgsql security definer set search_path='' as $$
begin
 insert into public.vu_guest_submissions(id,student_name,grade,kind,content_id,title,payload)
 values(p_id,btrim(p_name),p_grade,p_kind,p_content,p_title,p_payload) on conflict(id) do nothing;
end;$$;
revoke all on function public.vu_receive_guest(uuid,text,integer,text,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.vu_receive_guest(uuid,text,integer,text,text,text,jsonb) to anon,authenticated;
commit;
