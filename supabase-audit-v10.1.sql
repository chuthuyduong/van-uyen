-- Chỉ đọc. Chạy sau migration để kiểm tra trạng thái RLS và các quyền trực tiếp.
select role,approval_status,email_verified,count(*) from public.vu_profiles
group by role,approval_status,email_verified order by role,approval_status;
select relname,relrowsecurity from pg_class where relnamespace='public'::regnamespace
and relname in ('vu_profiles','vu_state','vu_assignments','vu_submissions');
select tablename,policyname,cmd,roles,qual,with_check from pg_policies
where schemaname='public' and tablename in ('vu_profiles','vu_state','vu_assignments','vu_submissions')
order by tablename,policyname;
select
 has_column_privilege('authenticated','public.vu_profiles','role','UPDATE') as direct_role_update,
 has_column_privilege('authenticated','public.vu_profiles','active','UPDATE') as direct_active_update,
 has_column_privilege('authenticated','public.vu_profiles','approval_status','UPDATE') as direct_approval_update,
 has_column_privilege('authenticated','public.vu_profiles','name','UPDATE') as direct_name_update,
 has_table_privilege('anon','public.vu_submissions','SELECT') as anonymous_submission_read,
 has_function_privilege('anon','public.vu_manage_student(uuid,text,integer,text)','EXECUTE') as anon_manage_rpc;
-- Dòng kiểm tra quyền trên phải toàn false. RPC authenticated cần thêm kiểm tra runtime theo vai trò.
