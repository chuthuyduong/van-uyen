-- Additive migration. No existing submissions or accounts are modified.
begin;
create table if not exists public.vu_guest_progress_v14 (
 profile_id uuid not null, secret_hash text not null, kind text not null check(kind in ('progress','quiz','exam','writing')),
 data jsonb not null check(octet_length(data::text)<=1048576), revision bigint not null default 1,
 updated_at timestamptz not null default now(), primary key(profile_id,kind)
);
alter table public.vu_guest_progress_v14 enable row level security;
revoke all on public.vu_guest_progress_v14 from public,anon,authenticated;
create or replace function public.vu_progress_read_v14(p_id uuid,p_hash text) returns jsonb
language sql security definer set search_path='' as $$
 select coalesce(jsonb_object_agg(kind,jsonb_build_object('data',data,'revision',revision)), '{}'::jsonb)
 from public.vu_guest_progress_v14 where profile_id=p_id and secret_hash=p_hash;
$$;
create or replace function public.vu_progress_write_v14(p_id uuid,p_hash text,p_kind text,p_data jsonb,p_revision bigint) returns jsonb
language plpgsql security definer set search_path='' as $$
declare r public.vu_guest_progress_v14%rowtype;
begin
 if p_hash is null or p_hash !~ '^[0-9a-f]{64}$' or p_revision is null or p_revision<0 then raise exception 'Invalid credential'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_id::text,0));
 if exists(select 1 from public.vu_guest_progress_v14 where profile_id=p_id and secret_hash<>p_hash) then raise exception 'Invalid credential'; end if;
 select * into r from public.vu_guest_progress_v14 where profile_id=p_id and kind=p_kind;
 if not found then
   if p_revision<>0 then raise exception 'Invalid revision'; end if;
   insert into public.vu_guest_progress_v14(profile_id,secret_hash,kind,data) values(p_id,p_hash,p_kind,coalesce(p_data,'null'::jsonb)) returning * into r;
 elsif r.revision=p_revision then
   update public.vu_guest_progress_v14 set data=coalesce(p_data,'null'::jsonb),revision=revision+1,updated_at=now() where profile_id=p_id and kind=p_kind returning * into r;
 else return jsonb_build_object('conflict',true,'revision',r.revision,'data',r.data);
 end if;
 return jsonb_build_object('revision',r.revision);
end;$$;
revoke all on function public.vu_progress_read_v14(uuid,text),public.vu_progress_write_v14(uuid,text,text,jsonb,bigint) from public,anon,authenticated;
grant execute on function public.vu_progress_read_v14(uuid,text),public.vu_progress_write_v14(uuid,text,text,jsonb,bigint) to anon,authenticated;
commit;
