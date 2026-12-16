-- Văn Uyển 10.1: migration cho CSDL v10. Chạy toàn bộ trong SQL Editor.
-- Không xóa bảng, user, bài làm hoặc thay UID/role hiện có. Có thể chạy lại.
begin;
alter table public.vu_profiles add column if not exists approval_status text;
alter table public.vu_profiles add column if not exists email_verified boolean not null default false;
update public.vu_profiles set approval_status=case when active then 'approved' else 'pending' end where approval_status is null;
update public.vu_profiles p set email=coalesce(u.email,''),email_verified=(u.email_confirmed_at is not null)
from auth.users u where p.id=u.id;
alter table public.vu_profiles alter column approval_status set default 'pending';
alter table public.vu_profiles alter column approval_status set not null;
do $$ begin
 if not exists(select 1 from pg_constraint where conname='vu_approval_status_valid' and conrelid='public.vu_profiles'::regclass) then
  alter table public.vu_profiles add constraint vu_approval_status_valid check(approval_status in ('pending','approved','rejected','locked') and active=(approval_status='approved'));
 end if;
end $$;

-- Metadata của người dùng chỉ được dùng cho tên và lớp, không dùng cho quyền.
create or replace function public.vu_new_user() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.vu_profiles(id,email,name,grade,role,active,approval_status,email_verified)
 values(new.id,coalesce(new.email,''),
   left(btrim(coalesce(new.raw_user_meta_data->>'name',new.raw_user_meta_data->>'full_name','')),100),
   case new.raw_user_meta_data->>'grade' when '7' then 7 when '8' then 8 when '9' then 9 else null end,
   'student',false,'pending',new.email_confirmed_at is not null)
 on conflict(id) do nothing;
 return new;
end; $$;
revoke all on function public.vu_new_user() from public,anon,authenticated;
-- Trigger INSERT của v10 vẫn gọi hàm này. Đồng bộ email/xác minh khi Auth đổi.
create or replace function public.vu_sync_auth_user() returns trigger language plpgsql security definer set search_path='' as $$
begin
 update public.vu_profiles set email=coalesce(new.email,''),email_verified=(new.email_confirmed_at is not null) where id=new.id;
 return new;
end; $$;
drop trigger if exists vu_auth_user_updated on auth.users;
create trigger vu_auth_user_updated after update of email,email_confirmed_at on auth.users
for each row when (old.email is distinct from new.email or old.email_confirmed_at is distinct from new.email_confirmed_at)
execute function public.vu_sync_auth_user();
revoke all on function public.vu_sync_auth_user() from public,anon,authenticated;
-- Bổ sung hồ sơ nếu Auth đã có user mà v10 chưa tạo; không ghi đè hồ sơ hiện hữu.
insert into public.vu_profiles(id,email,name,grade,role,active,approval_status,email_verified)
select u.id,coalesce(u.email,''),left(btrim(coalesce(u.raw_user_meta_data->>'name',u.raw_user_meta_data->>'full_name','')),100),
case u.raw_user_meta_data->>'grade' when '7' then 7 when '8' then 8 when '9' then 9 else null end,
'student',false,'pending',u.email_confirmed_at is not null from auth.users u on conflict(id) do nothing;

-- RLS luôn kiểm tra DB hiện tại, không tin metadata/JWT role do học sinh nhập.
create or replace function public.vu_is_teacher() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.vu_profiles where id=auth.uid() and role='teacher' and active and email_verified)
$$;
create or replace function public.vu_is_active() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.vu_profiles where id=auth.uid() and active and email_verified)
$$;
revoke all on function public.vu_is_teacher(),public.vu_is_active() from public,anon;
grant execute on function public.vu_is_teacher(),public.vu_is_active() to authenticated;

-- Chặn update trực tiếp, cả cấp quyền và thay đổi hồ sơ. Chỉ hai RPC bên dưới.
revoke all on public.vu_profiles from public,anon,authenticated;
-- Quyền cột cũ của v10 cần thu hồi riêng.
revoke update(name,grade,active) on public.vu_profiles from public,anon,authenticated;
grant select on public.vu_profiles to authenticated;
drop policy if exists vu_profiles_edit on public.vu_profiles;
alter table public.vu_profiles enable row level security;
alter table public.vu_state enable row level security;
alter table public.vu_assignments enable row level security;
alter table public.vu_submissions enable row level security;

-- Học sinh chỉ sửa thông tin bản thân trong giai đoạn chờ duyệt, sau xác minh.
create or replace function public.vu_complete_profile(p_name text,p_grade integer) returns void
language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or p_name is null or length(btrim(p_name)) not between 1 and 100
 or p_grade is null or p_grade not in (7,8,9) then raise exception 'Invalid profile'; end if;
 update public.vu_profiles set name=btrim(p_name),grade=p_grade
 where id=auth.uid() and role='student' and approval_status='pending' and not active and email_verified;
 if not found then raise exception 'Profile is not editable'; end if;
end; $$;
revoke all on function public.vu_complete_profile(text,integer) from public,anon,authenticated;
grant execute on function public.vu_complete_profile(text,integer) to authenticated;

-- Hai giáo viên hiện có cùng quản lí học sinh; RPC không sửa được tài khoản giáo viên.
create or replace function public.vu_manage_student(p_id uuid,p_name text,p_grade integer,p_status text) returns void
language plpgsql security definer set search_path='' as $$
begin
 if not public.vu_is_teacher() then raise exception 'Forbidden'; end if;
 if p_name is null or length(btrim(p_name))>100 or (p_grade is not null and p_grade not in (7,8,9))
 or p_status is null or p_status not in ('pending','approved','rejected','locked') then raise exception 'Invalid profile'; end if;
 if p_status='approved' and (length(btrim(p_name))=0 or p_grade is null) then raise exception 'Name and grade required'; end if;
 update public.vu_profiles set name=btrim(p_name),grade=p_grade,approval_status=p_status,active=(p_status='approved')
 where id=p_id and role='student' and (p_status<>'approved' or email_verified);
 if not found then raise exception 'Student not found or email not verified'; end if;
end; $$;
revoke all on function public.vu_manage_student(uuid,text,integer,text) from public,anon,authenticated;
grant execute on function public.vu_manage_student(uuid,text,integer,text) to authenticated;

-- Siết điều kiện giao bài và dữ liệu do client gửi.
alter policy vu_assignment_insert on public.vu_assignments with check (
 public.vu_is_teacher() and exists(select 1 from public.vu_profiles p
 where p.id=student_id and p.role='student' and p.active and p.email_verified)
);
alter policy vu_submission_insert on public.vu_submissions with check (
 student_id=auth.uid() and public.vu_is_active() and not public.vu_is_teacher()
 and jsonb_typeof(payload)='object' and octet_length(payload::text)<=524288
 and (assignment_id is null or exists(select 1 from public.vu_assignments a where
 a.id=assignment_id and a.student_id=auth.uid() and a.kind=vu_submissions.kind and a.content_id=vu_submissions.content_id))
);
-- Các policy đọc/ghi khác của v10 tiếp tục có hiệu lực.
-- Tất cả đọc/ghi dữ liệu học tập tiếp tục phụ thuộc vu_is_active / vu_is_teacher
-- đã được siết thêm xác minh email. Chỉ profile bản thân được xem khi chờ duyệt.
commit;

-- Kiểm tra tổng hợp, không thay đổi dữ liệu:
select role,approval_status,email_verified,count(*) as total from public.vu_profiles
group by role,approval_status,email_verified order by role,approval_status;
