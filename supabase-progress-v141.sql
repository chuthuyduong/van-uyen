begin;
create table if not exists public.vu_google_progress_v141 (
 user_id uuid not null references auth.users(id) on delete cascade,
 kind text not null check(kind in ('progress','quiz','exam','writing')),
 data jsonb not null check(octet_length(data::text)<=1048576),
 revision bigint not null default 1, primary key(user_id,kind)
);
alter table public.vu_google_progress_v141 enable row level security;
revoke all on public.vu_google_progress_v141 from public,anon,authenticated;
create or replace function public.vu_google_identity_v141() returns uuid language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null or not exists(select 1 from auth.identities where user_id=auth.uid() and provider='google') then raise exception 'Google authentication required'; end if;
 return auth.uid();
end;$$;
revoke all on function public.vu_google_identity_v141() from public,anon,authenticated;
create or replace function public.vu_google_progress_read() returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=public.vu_google_identity_v141(); result jsonb;
begin select coalesce(jsonb_object_agg(kind,jsonb_build_object('data',data,'revision',revision)),'{}'::jsonb) into result from public.vu_google_progress_v141 where user_id=uid; return result; end;$$;
create or replace function public.vu_google_progress_write(p_kind text,p_data jsonb,p_revision bigint) returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid:=public.vu_google_identity_v141(); r public.vu_google_progress_v141%rowtype;
begin
 if p_revision is null or p_revision<0 then raise exception 'Invalid revision'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(uid::text,0));
 select * into r from public.vu_google_progress_v141 where user_id=uid and kind=p_kind;
 if not found then
 if p_revision<>0 then raise exception 'Invalid revision'; end if;
 insert into public.vu_google_progress_v141(user_id,kind,data) values(uid,p_kind,coalesce(p_data,'null'::jsonb)) returning * into r;
 elsif r.revision=p_revision then
 update public.vu_google_progress_v141 set data=coalesce(p_data,'null'::jsonb),revision=revision+1 where user_id=uid and kind=p_kind returning * into r;
 else return jsonb_build_object('conflict',true,'revision',r.revision,'data',r.data); end if;
 return jsonb_build_object('revision',r.revision);
end;$$;
alter table public.vu_guest_submissions add column if not exists verified_user_id uuid references auth.users(id) on delete set null;
create or replace function public.vu_receive_google_v141(p_id uuid,p_name text,p_grade integer,p_kind text,p_content text,p_title text,p_payload jsonb) returns void language plpgsql security definer set search_path='' as $$
begin insert into public.vu_guest_submissions(id,student_name,grade,kind,content_id,title,payload,verified_user_id) values(p_id,btrim(p_name),p_grade,p_kind,p_content,p_title,p_payload,public.vu_google_identity_v141()) on conflict(id) do nothing; end;$$;
revoke all on function public.vu_google_progress_read(),public.vu_google_progress_write(text,jsonb,bigint),public.vu_receive_google_v141(uuid,text,integer,text,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.vu_google_progress_read(),public.vu_google_progress_write(text,jsonb,bigint),public.vu_receive_google_v141(uuid,text,integer,text,text,text,jsonb) to authenticated;
commit;
