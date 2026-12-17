// Văn Uyển v10.4. Chỉ dùng publishable key. Quyền được kiểm soát bằng RLS phía Supabase.
const vuURL='https://xbmywmrnyawasutpgdxf.supabase.co';
const vuKey='sb_publishable_NGXhMz7bXJs9iOGWJ_H6FQ_-ByMxa4l';
const vuAuthURL=new URL(location.href);
const vuAuthHint=vuAuthURL.searchParams.get('vu_auth');
const vuAuthFragment=new URLSearchParams(vuAuthURL.hash.slice(1));
const vuLinkError=vuAuthURL.searchParams.has('error')||vuAuthURL.searchParams.has('error_code')||vuAuthFragment.has('error')||vuAuthFragment.has('error_code');
const vuDB=window.supabase?.createClient(vuURL,vuKey,{auth:{detectSessionInUrl:vuAuthHint!=='student-google',flowType:'implicit'}});
let vuInitialized=false,vuSessionId=null,vuRecoveryId=null,vuReloading=false;
const vuGoogleEnabled=window.VU_AUTH_CONFIG?.googleEnabled===true;
const vuApprovalLabels={pending:'Hoàn thiện hồ sơ',approved:'Đang học',rejected:'Từ chối',locked:'Đã khóa'};
function vuRedirect(kind){const u=new URL('./index.html',location.href);u.searchParams.set('vu_auth',kind);return u.href}
function vuClearCallbackURL(){if(vuAuthHint||vuLinkError||vuAuthFragment.has('access_token')||vuAuthURL.searchParams.has('code')){const u=new URL(location.href);for(const x of ['vu_auth','error','error_code','error_description','code'])u.searchParams.delete(x);u.hash='';history.replaceState(null,'',u.href)}}
function vuSetRecovery(id){vuRecoveryId=id;try{sessionStorage.setItem('vu-recovery-user',id)}catch{}}
function vuGetRecovery(){try{return sessionStorage.getItem('vu-recovery-user')}catch{return null}}
function vuClearRecovery(){vuRecoveryId=null;try{sessionStorage.removeItem('vu-recovery-user')}catch{}}
function vuCanStudy(){return vuMode==='named'||vuMode==='account'&&vuProfile?.active===true&&vuProfile.email_verified===true&&vuProfile.approval_status==='approved'}
function vuNavState(){const nav=document.querySelector('header .nav');if(nav)nav.inert=!vuCanStudy();document.body.classList.toggle('vu-locked',!vuCanStudy())}
function vuRequireStudy(){if(vuCanStudy())return true;vuAccountPage();return false}

let vuProfile=null,vuMode='loading',vuPage='home',vuAssignment=null,vuPeople=[],vuAssignments=[],vuSubmissions=[],vuProgress=[],vuPending={},vuTimer=null,vuBusy=false,vuError='',vuDashboardTicket=0;
const vuKeys={progress:'van-uyen-progress-v1',exam:'van-uyen-exam-v1',writing:'van-uyen-writing-v1'};
const vuEsc=s=>esc(s);
const vuDate=s=>s?new Date(s).toLocaleString('vi-VN'):'Không hạn';
const vuKinds={quiz:'Văn Du Ký',exam:'Thi thử',writing:'Văn Bút'};
function vuMsg(s){const el=document.getElementById('vuStatus');if(el)el.textContent=s}
function vuHeader(){const el=document.getElementById('vuAccount');if(el)el.textContent=vuProfile?.name||vuProfile?.email||'Đăng nhập / Đăng ký';vuNavState()}
function vuStatus(s){const el=document.getElementById('vuSync');if(el){el.textContent=s;el.hidden=!s}}
function vuReadGuest(k){try{return JSON.parse(localStorage.getItem(vuKeys[k])||'{}')}catch{return {}}}
function vuApply(data){examCleanup();progress=data.progress||{};examSession=data.exam?.current||null;examHistory=data.exam?.history||[];wbStore=data.writing||{};game=null;wbTopic=null;updateCount()}
function vuSave(k,data){
 if(vuMode==='named'){try{localStorage.setItem(vuLocalKey(k),JSON.stringify(data));vuSyncMark(k);if(k!=='quiz')vuStatus('Đã lưu trên thiết bị');return true}catch{vuStatus('Không lưu được trên thiết bị');return false}}
 // Do not write or import anonymous progress in mandatory-login mode.
 if(!vuCanStudy())return false;
 vuPending[k]=JSON.parse(JSON.stringify(data));clearTimeout(vuTimer);vuStatus('Đang chờ đồng bộ…');vuTimer=setTimeout(vuFlush,700);return true;
}
async function vuFlush(){
 clearTimeout(vuTimer);if(vuBusy)return false;if(!vuCanStudy())return false;
 vuBusy=true;try{
 while(Object.keys(vuPending).length){
 const batch=vuPending;vuPending={};
 const rows=Object.entries(batch).map(([kind,data])=>({user_id:vuProfile.id,kind,data,updated_at:new Date().toISOString()}));
 const {error}=await vuDB.from('vu_state').upsert(rows,{onConflict:'user_id,kind'});
 if(error){vuPending={...batch,...vuPending};throw error}
 }vuStatus('Đã đồng bộ');return true
 }catch(e){vuStatus('Chưa đồng bộ · nhấn Tài khoản để thử lại');return false}finally{vuBusy=false}
}
window.addEventListener('beforeunload',e=>{if(vuSending||vuBusy||Object.keys(vuPending).length){e.preventDefault();e.returnValue=''}});
async function vuInit(){
 vuApply({});vuNavState();
 await vuStudentInit();
 if(!vuDB){vuMode='guest';vuHeader();vuStatus('Không tải được dịch vụ tài khoản');vuGuestPage();return}
 try{
 const {data,error}=await vuDB.auth.getSession();if(error)throw error;
 vuSessionId=data.session?.user.id||null;vuInitialized=true;
 if(vuAuthHint==='student-google'){vuMode='guest';vuClearCallbackURL();vuGuestPage();if(!vuStudent)vuMsg('Chưa liên kết được Google. Em có thể thử lại hoặc học trên thiết bị này.');return}
 if(!data.session){vuClearRecovery();vuMode='guest';vuClearCallbackURL();vuGuestPage();return}
 const {data:userData,error:userError}=await vuDB.auth.getUser();
 if(userError||userData.user?.id!==vuSessionId)throw userError||new Error('Session changed');
 if(!vuLinkError&&(vuRecoveryId===vuSessionId||vuGetRecovery()===vuSessionId||(vuAuthHint==='recovery'&&vuAuthFragment.get('type')==='recovery'&&vuAuthFragment.has('access_token')))){
 vuSetRecovery(vuSessionId);vuMode='recovering';vuHeader();vuClearCallbackURL();vuStatus('Đặt lại mật khẩu');vuPasswordPage(true);return}
 vuClearRecovery();
 if(vuLinkError||vuAuthHint==='recovery'){vuClearCallbackURL();vuMode='blocked';vuError='Liên kết đặt lại mật khẩu không còn hiệu lực. Đăng xuất rồi yêu cầu liên kết mới.';vuHeader();vuAccountPage();return}
 vuClearCallbackURL();
 const {data:p,error:pe}=await vuDB.from('vu_profiles').select('*').eq('id',vuSessionId).single();if(pe)throw pe;if(vuReloading||vuMode==='recovering')return;
 vuProfile=p;vuHeader();
 if(p.role!=='teacher'){vuMode='guest';vuProfile=null;vuGuestPage();return}
 if(!p.active||!p.email_verified||p.approval_status!=='approved'){vuMode='blocked';vuHeader();vuStatus('Tài khoản chưa được cấp quyền học tập');vuAccountPage();return}
 const {data:rows,error:se}=await vuDB.from('vu_state').select('kind,data').eq('user_id',p.id);if(se)throw se;if(vuReloading||vuMode==='recovering')return;
 vuApply(Object.fromEntries(rows.map(r=>[r.kind,r.data])));vuMode='account';vuHeader();if(p.grade)state.grade=p.grade;vuStatus('Đã kết nối tài khoản');vuAccountPage();
 }catch(e){vuMode='blocked';vuApply({});vuHeader();vuError='Không kết nối được dữ liệu tài khoản. Kiểm tra cập nhật SQL và đường truyền.';vuGuestPage()}
}
function vuShell(title,html){vuNav("account");examCleanup();game=null;app.innerHTML='<div class="vu-page">'+(vuCanStudy()?'<button class="back" onclick="home()">‹ Về học liệu</button>':'')+'<h1>'+vuEsc(title)+'</h1><div id="vuStatus" role="status" aria-live="polite" class="vu-status"></div>'+html+'</div>';scrollTopPage()}
function vuAccountPage(){
 vuPage='account';
 if(vuMode==='named'){vuGuestPage();return}
 if(vuMode==='loading'){vuShell('Tài khoản','<p>Đang kiểm tra kết nối…</p>');return}
 if(vuMode==='recovering'){vuPasswordPage(true);return}
 if(vuMode==='blocked'){vuBlockedPage();return}
 if(!vuProfile){vuAuthPage('login');return}
 const toolbar='<div class="vu-tools"><button class="outline" onclick="vuFlush()">Đồng bộ lại</button><button class="outline" onclick="vuPasswordPage()">Đổi mật khẩu</button><button class="outline" onclick="vuLogout()">Đăng xuất</button></div>';
 vuShell(vuProfile.role==='teacher'?'Quản lí học sinh':'Góc học tập', '<div class="panel vu-profile"><div><strong>'+vuEsc(vuProfile.name||vuProfile.email)+'</strong><p class="muted">'+(vuProfile.role==='teacher'?'Giáo viên':'Học sinh · Lớp '+(vuProfile.grade||'chưa xác định'))+'</p></div>'+toolbar+'</div><div id="vuDashboard">Đang tải dữ liệu…</div>');
 vuLoadDashboard();
}
function vuAuthPage(mode='login',message=''){
 if(vuMode!=='guest'){vuAccountPage();return}
 if(mode==='register'||mode==='resend')mode='login';
 const login=mode==='login',register=mode==='register',forgot=mode==='forgot',resend=mode==='resend';
 const pw='<label>Mật khẩu<input id="vuPassword" type="password" '+(register?'minlength="10" autocomplete="new-password" placeholder="Ít nhất 10 ký tự"':'autocomplete="current-password"')+' required></label>';
 const fields=(register?'<label>Họ và tên<input id="vuRegName" type="text" maxlength="100" required autocomplete="name"></label><label>Khối lớp<select id="vuRegGrade" required><option value="">Chọn lớp</option><option value="7">Lớp 7</option><option value="8">Lớp 8</option><option value="9">Lớp 9</option></select></label>':'')+'<label>Email<input id="vuEmail" type="email" maxlength="254" required autocomplete="email" placeholder="ten@gmail.com"></label>'+((login||register)?pw:'')+(register?'<label>Nhập lại mật khẩu<input id="vuConfirmPass" type="password" minlength="10" required autocomplete="new-password"></label><p class="muted">Nhập thông tin của chính em. Họ tên, email, khối lớp và kết quả học tập được lưu để giáo viên quản lí. Đăng ký xong có thể vào học ngay. Email là thông tin tự khai.</p>':'');
 const label=login?'Đăng nhập':register?'Tạo tài khoản':forgot?'Gửi liên kết đặt lại mật khẩu':'Gửi lại email xác minh';
 vuShell(login||register?'Tài khoản Văn Uyển':forgot?'Quên mật khẩu':'Xác minh email',
 '<section class="vu-auth"><div class="vu-auth-art"><span class="seal">文苑</span><h2>Văn Uyển</h2><p>Học liệu Ngữ văn</p></div><div class="vu-auth-main">'+((login||register)?'<div class="vu-auth-tabs" role="group" aria-label="Chọn chế độ tài khoản"><button class="'+(login?'selected':'')+'" aria-pressed="'+login+'" onclick="vuAuthPage(&quot;login&quot;)">Đăng nhập</button><button onclick="vuGuestPage()">Học sinh</button></div>':'')+
 '<form class="vu-form" onsubmit="vuAuthSubmit(event,&quot;'+mode+'&quot;)">'+fields+'<button class="primary" type="submit">'+label+'</button></form>'+
 (login?'<div class="vu-auth-links"><button class="back" onclick="vuAuthPage(&quot;forgot&quot;)">Quên mật khẩu?</button><span class="muted">Nếu không nhận được thư đặt lại mật khẩu, liên hệ giáo viên.</span></div>':(!register?'<button class="back" onclick="vuAuthPage(&quot;login&quot;)">Quay lại đăng nhập</button>':''))+
 (vuGoogleEnabled&&(login||register)?'<div class="vu-auth-divider">hoặc</div><button class="outline vu-google" onclick="vuGoogle(this)">Tiếp tục với Google</button>':'')+
 '<p class="muted">Khu vực riêng của giáo viên. Học sinh chọn Học sinh để vào học.</p></div></section>');
 if(message)vuMsg(message)
}
function vuLoginError(err){
 if(err?.code==='signup_disabled')return 'Đăng ký đang bị tắt tại Supabase. Hãy liên hệ giáo viên.';
 if(err?.code==='email_address_not_authorized')return 'Dịch vụ email chưa được cấu hình để gửi cho địa chỉ này. Hãy liên hệ giáo viên.';
 if(err?.code==='email_provider_disabled')return 'Đăng nhập bằng email đang bị tắt.';
 if(err?.code==='weak_password')return 'Mật khẩu chưa đạt yêu cầu bảo mật. Hãy chọn mật khẩu mạnh hơn.';
 if(err?.code==='over_email_send_rate_limit')return 'Dịch vụ email đang vượt giới hạn gửi thư. Hãy thử lại sau.';
 if(err?.code==='email_not_confirmed')return 'Tài khoản cũ chưa được kích hoạt. Hãy liên hệ giáo viên để kiểm tra.';
 if(err?.code==='user_already_exists'||err?.code==='email_exists')return 'Email này đã có tài khoản. Hãy đăng nhập bằng mật khẩu của em.';
 if(err?.code==='invalid_credentials')return 'Email hoặc mật khẩu chưa đúng. Hãy kiểm tra lại.';
 if(err?.status===429)return 'Đã gửi quá nhiều yêu cầu. Hãy thử lại sau.';
 if(err?.name==='AuthRetryableFetchError'||err instanceof TypeError)return 'Không kết nối được với dịch vụ tài khoản. Kiểm tra mạng rồi thử lại.';
 return 'Không đăng nhập được. Thử lại hoặc liên hệ giáo viên.';
}
async function vuAuthSubmit(e,mode){
 e.preventDefault();if(!vuDB){vuMsg('Dịch vụ tài khoản chưa tải được. Kiểm tra mạng rồi tải lại trang.');return}
 const form=e.target,b=form.querySelector('button[type=submit]'),email=document.getElementById('vuEmail').value.trim();
 b.disabled=true;vuMsg('Đang xử lí…');try{
 if(mode==='login'){
 const {error}=await vuDB.auth.signInWithPassword({email,password:document.getElementById('vuPassword').value});if(error)throw error;location.reload();return}
 if(mode==='register'){
 const name=document.getElementById('vuRegName').value.trim(),grade=Number(document.getElementById('vuRegGrade').value),password=document.getElementById('vuPassword').value;
 if(!name||![7,8,9].includes(grade)||password.length<10){vuMsg('Điền họ tên, lớp và mật khẩu ít nhất 10 ký tự.');return}
 if(password!==document.getElementById('vuConfirmPass').value){vuMsg('Hai mật khẩu chưa khớp.');return}
 const {data,error}=await vuDB.auth.signUp({email,password,options:{emailRedirectTo:vuRedirect('confirm'),data:{name,grade}}});if(error)throw error;
 if(data.session){location.reload();return}
 vuAuthPage('login','Chưa nhận được phiên đăng nhập. Nếu đã có tài khoản, hãy đăng nhập. Nếu không được, liên hệ giáo viên để kiểm tra cấu hình đăng ký.');return}
 if(mode==='forgot'){const {error}=await vuDB.auth.resetPasswordForEmail(email,{redirectTo:vuRedirect('recovery')});if(error)throw error;
 vuAuthPage('login','Nếu email hợp lệ và đã đăng ký, em sẽ nhận được liên kết đặt lại mật khẩu. Kiểm tra cả thư rác.');return}
 if(mode==='resend'){const {error}=await vuDB.auth.resend({type:'signup',email,options:{emailRedirectTo:vuRedirect('confirm')}});if(error)throw error;vuAuthPage('login','Nếu cần xác minh, email mới sẽ được gửi. Kiểm tra cả thư rác.');return}
 }catch(err){vuMsg(mode==='login'?vuLoginError(err):['signup_disabled','email_address_not_authorized','email_provider_disabled','weak_password','over_email_send_rate_limit','user_already_exists','email_exists'].includes(err?.code)||err?.status===429?vuLoginError(err):mode==='register'?'Chưa hoàn thành đăng ký. Liên hệ giáo viên để kiểm tra dịch vụ xác thực.':'Chưa gửi được yêu cầu. Thử lại sau hoặc liên hệ giáo viên.')}finally{b.disabled=false}
}
async function vuGoogle(button){
 if(!vuDB||!vuGoogleEnabled)return;button.disabled=true;
 try{const {error}=await vuDB.auth.signInWithOAuth({provider:'google',options:{redirectTo:vuRedirect('google')}});if(error)throw error}
 catch{vuMsg('Chưa kết nối được Google. Hãy đăng nhập bằng email hoặc liên hệ giáo viên.');button.disabled=false}
}
function vuBlockedPage(){
 const p=vuProfile,status=p?.approval_status;
 if(!p||vuError){vuShell('Tài khoản','<div class="panel"><p>'+vuEsc(vuError||'Không tải được thông tin tài khoản.')+'</p><button class="outline" onclick="vuLogout()">Đăng xuất</button> <button class="outline" onclick="location.reload()">Kiểm tra lại</button></div>');return}
 const label=!p.email_verified?'Chưa kích hoạt đăng nhập':vuApprovalLabels[status]||'Chưa kích hoạt';
 const detail=!p.email_verified?'Tài khoản cũ chưa được kích hoạt. Hãy liên hệ giáo viên.':status==='rejected'?'Yêu cầu chưa được giáo viên chấp thuận. Liên hệ giáo viên nếu cần.':status==='locked'?'Tài khoản đang tạm khóa. Liên hệ giáo viên để mở lại.':'Em hãy hoàn tất họ tên và khối lớp để bắt đầu học. Nếu đã đầy đủ, nhấn Kiểm tra lại.';
 const edit=p.role==='student'&&p.email_verified&&status==='pending';
 vuShell(label,'<div class="panel vu-card"><p>'+vuEsc(p.name||p.email)+'</p><p>'+vuEsc(detail)+'</p><p class="muted">Tài khoản học sinh được kích hoạt tự động khi hoàn tất hồ sơ, trừ tài khoản bị khóa hoặc từ chối.</p></div>'+
 (edit?'<form class="panel vu-form" onsubmit="vuCompleteProfile(event)"><h2>Thông tin đăng ký</h2><label>Họ và tên<input id="vuRegName" required maxlength="100" value="'+vuEsc(p.name)+'"></label><label>Khối lớp<select id="vuRegGrade" required><option value="">Chọn lớp</option>'+[7,8,9].map(g=>'<option value="'+g+'" '+(p.grade===g?'selected':'')+'>Lớp '+g+'</option>').join('')+'</select></label><button class="primary" type="submit">Hoàn tất hồ sơ và vào học</button></form>':'')+
 '<div class="vu-tools"><button class="primary" onclick="location.reload()">Kiểm tra lại</button><button class="outline" onclick="vuPasswordPage()">Đổi mật khẩu</button><button class="outline" onclick="vuLogout()">Đăng xuất</button></div>');
}
async function vuCompleteProfile(e){e.preventDefault();const b=e.target.querySelector('button');b.disabled=true;try{const {error}=await vuDB.rpc('vu_complete_profile',{p_name:document.getElementById('vuRegName').value.trim(),p_grade:Number(document.getElementById('vuRegGrade').value)});if(error)throw error;const {data:p,error:pe}=await vuDB.from('vu_profiles').select('*').eq('id',vuSessionId).single();if(pe)throw pe;vuProfile=p;vuHeader();if(p.active){location.reload();return}vuBlockedPage();vuMsg('Đã lưu hồ sơ. Kiểm tra lại trạng thái tài khoản.')}catch{vuMsg('Không lưu được hồ sơ. Hãy kiểm tra kết nối rồi thử lại.')}finally{b.disabled=false}}
async function vuLogout(){
 if(vuMode==='account'&&(vuBusy||Object.keys(vuPending).length)&&!await vuFlush()){vuMsg('Chưa đồng bộ xong. Hãy thử lại trước khi đăng xuất.');return}
 if(vuDB){const {error}=await vuDB.auth.signOut({scope:'local'});if(error){vuMsg('Chưa đăng xuất được. Thử lại.');return}}
 vuClearRecovery();vuClearCallbackURL();location.reload()
}
function vuPasswordPage(recovery=false){if(!vuSessionId){vuAccountPage();return}vuShell(recovery?'Đặt lại mật khẩu':'Đổi mật khẩu','<form class="panel vu-form" onsubmit="vuChangePassword(event,'+recovery+')"><label>Mật khẩu mới (ít nhất 10 ký tự)<input id="vuNewPass" type="password" minlength="10" required autocomplete="new-password"></label><label>Nhập lại mật khẩu<input id="vuConfirmPass" type="password" minlength="10" required autocomplete="new-password"></label><button class="primary" type="submit">Lưu mật khẩu</button><button type="button" class="outline" onclick="'+(recovery?'vuLogout()':'vuAccountPage()')+'">'+(recovery?'Hủy và đăng xuất':'Quay lại')+'</button></form>')}
async function vuChangePassword(e,recovery=false){
 e.preventDefault();const a=document.getElementById('vuNewPass').value,b=document.getElementById('vuConfirmPass').value;
 if(a!==b||a.length<10){vuMsg('Mật khẩu phải khớp và có ít nhất 10 ký tự.');return}
 const btn=e.target.querySelector('button[type=submit]');btn.disabled=true;try{const {error}=await vuDB.auth.updateUser({password:a});if(error)throw error;e.target.reset();
 if(recovery){vuClearRecovery();vuMsg('Đã đặt lại mật khẩu. Hãy đăng nhập lại.');await vuLogout()}else{vuMsg('Đã đổi mật khẩu.')}
 }catch{vuMsg('Chưa đổi được mật khẩu. Yêu cầu liên kết mới hoặc đăng nhập lại nếu cần.')}finally{btn.disabled=false}
}
async function vuLoadDashboard(){
 const ticket=++vuDashboardTicket;
 const {data:p,error:pe}=await vuDB.from('vu_profiles').select('*').eq('id',vuSessionId).single();
 if(ticket!==vuDashboardTicket||!document.getElementById('vuDashboard'))return;
 if(pe||!p){document.getElementById('vuDashboard').textContent='Không kiểm tra được quyền truy cập. Hãy tải lại trang.';return}
 if(!p.active||!p.email_verified||p.approval_status!=='approved'||p.role!==vuProfile.role){vuProfile=p;vuMode='blocked';clearTimeout(vuTimer);vuPending={};vuApply({});vuHeader();vuAccountPage();return}
 vuProfile=p;vuHeader();const teacher=p.role==='teacher';
 const queries=[vuDB.from('vu_assignments').select('*').order('created_at',{ascending:false}),vuDB.from('vu_submissions').select('*').order('submitted_at',{ascending:false})];
 if(teacher)queries.push(vuDB.from('vu_profiles').select('*').eq('role','student').order('name'),vuDB.from('vu_state').select('user_id,data').eq('kind','progress'));
 const results=await Promise.all(queries);if(ticket!==vuDashboardTicket||!document.getElementById('vuDashboard'))return;
 if(results.some(r=>r.error)){document.getElementById('vuDashboard').textContent='Không tải được dữ liệu. Kiểm tra cấu hình và thử lại.';return}
 vuAssignments=results[0].data;vuSubmissions=results[1].data;vuPeople=results[2]?.data||[];vuProgress=results[3]?.data||[];
 if(teacher){vuTeacher();void vuGuestDashboard()}else vuStudentDashboard();
}
function vuStudentName(id){const p=vuPeople.find(x=>x.id===id);return p?.name||p?.email||'Học sinh'}
function vuStudentDashboard(){document.getElementById('vuDashboard').innerHTML='<h2>Bài được giao</h2>'+ (vuAssignments.map((a,i)=>'<article class="panel vu-card"><h3>'+vuEsc(a.title)+'</h3><p>'+vuEsc(a.instructions)+'</p><p class="muted">'+vuKinds[a.kind]+' · Hạn: '+vuDate(a.due_at)+' · '+(vuSubmissions.some(s=>s.assignment_id===a.id)?'Đã nộp':'Chưa nộp')+'</p><button class="primary" onclick="vuOpenAssignment('+i+')">Làm bài</button></article>').join('')||'<p>Chưa có bài được giao.</p>')+'<h2>Lịch sử bài nộp</h2>'+vuSubmissionList(false)}
function vuSubmissionList(teacher,studentId){return vuSubmissions.map((s,i)=>({s,i})).filter(({s})=>!studentId||s.student_id===studentId).map(({s,i})=>'<article class="panel vu-card"><strong>'+vuEsc(s.title)+'</strong><p class="muted">'+(teacher?vuEsc(vuStudentName(s.student_id))+' · ':'')+vuKinds[s.kind]+' · '+vuDate(s.submitted_at)+'</p><p>'+ (s.graded_at?'Điểm giáo viên: '+vuEsc(s.teacher_score??'Chưa có điểm')+'/10':'Chờ nhận xét')+'</p><button class="outline" onclick="vuViewSubmission('+i+')">Xem bài làm</button></article>').join('')||'<p>Chưa có bài nộp.</p>'}
function vuTeacher(){
 document.getElementById('vuDashboard').innerHTML='<div class="vu-metrics"><div class="panel"><strong>'+vuPeople.filter(p=>p.approval_status==='approved').length+'</strong>Đang học</div><div class="panel"><strong>'+vuPeople.filter(p=>p.approval_status==='pending').length+'</strong>Chưa hoàn tất</div><div class="panel"><strong>'+vuSubmissions.filter(s=>!s.graded_at).length+'</strong>Bài chờ chấm</div></div><h2>Học sinh</h2><div class="vu-tools"><button class="outline" onclick="vuAccountPage()">Làm mới</button><button class="primary" onclick="vuAssignPage()">Giao bài</button></div><div class="vu-filterbar"><label>Tìm học sinh<input id="vuSearch" type="search" placeholder="Tên hoặc email" oninput="vuRenderPeople()"></label><label>Khối lớp<select id="vuFilter" onchange="vuRenderPeople()"><option value="">Tất cả</option><option>7</option><option>8</option><option>9</option><option value="none">Chưa chọn lớp</option></select></label><label>Trạng thái<select id="vuStatusFilter" onchange="vuRenderPeople()"><option value="">Tất cả</option><option value="pending">Chưa hoàn tất</option><option value="approved">Đang học</option><option value="rejected">Từ chối</option><option value="locked">Đã khóa</option></select></label></div><div id="vuPeople"></div><h2>Bài đã giao</h2>'+
 (vuAssignments.map(a=>'<div class="panel vu-card"><strong>'+vuEsc(a.title)+'</strong><p>'+vuEsc(vuStudentName(a.student_id))+' · '+vuDate(a.due_at)+' · '+(vuSubmissions.some(s=>s.assignment_id===a.id)?'Đã nộp':'Chưa nộp')+'</p></div>').join('')||'<p>Chưa giao bài.</p>')+'<h2>Bài nộp gần đây</h2>'+vuSubmissionList(true);vuRenderPeople()
}
function vuRenderPeople(){
 const filter=document.getElementById('vuFilter').value,st=document.getElementById('vuStatusFilter').value,q=document.getElementById('vuSearch').value.trim().toLocaleLowerCase('vi');
 document.getElementById('vuPeople').innerHTML=vuPeople.map((p,i)=>({p,i})).filter(({p})=>(!filter||(filter==='none'?!p.grade:String(p.grade)===filter))&&(!st||p.approval_status===st)&&(!q||(p.name+' '+p.email).toLocaleLowerCase('vi').includes(q))).sort((a,b)=>Number(b.p.approval_status==='pending')-Number(a.p.approval_status==='pending')).map(({p,i})=>{
 const data=vuProgress.find(r=>r.user_id===p.id)?.data||{},done=all.filter(x=>Object.hasOwn(data,x.key)),right=done.filter(x=>correct(x.q,data[x.key])).length;
 return '<article class="panel vu-card"><div class="vu-person"><div><strong>'+vuEsc(p.name||p.email)+'</strong><p class="muted">'+vuEsc(p.email)+' · Lớp '+(p.grade||'—')+'</p><span class="vu-state vu-state-'+vuEsc(p.approval_status)+'">'+vuEsc(vuApprovalLabels[p.approval_status]||'Chưa kích hoạt')+'</span> <span class="muted">'+(p.email_verified?'Email tự khai':'Chưa kích hoạt đăng nhập')+'</span><p>'+done.length+' câu đã luyện · '+right+' câu đạt</p></div><button class="'+(p.approval_status==='pending'?'primary':'outline')+'" onclick="vuEditStudent('+i+')">'+(p.approval_status==='pending'?'Xem hồ sơ':'Quản lí')+'</button></div></article>'}).join('')||'<p>Không có học sinh phù hợp.</p>'
}
function vuEditStudent(i){
 const p=vuPeople[i];if(!p)return;
 vuShell('Quản lí học sinh','<form class="panel vu-form" onsubmit="vuUpdateStudent(event,'+i+')"><p>'+vuEsc(p.email)+' · '+(p.email_verified?'Đã kích hoạt đăng nhập':'Chưa kích hoạt đăng nhập')+'</p><label>Họ tên<input id="vuName" maxlength="100" value="'+vuEsc(p.name)+'"></label><label>Khối lớp<select id="vuGrade"><option value="">Chưa chọn lớp</option>'+[7,8,9].map(g=>'<option value="'+g+'" '+(p.grade===g?'selected':'')+'>Lớp '+g+'</option>').join('')+'</select></label><label>Trạng thái<select id="vuApproveStatus">'+Object.entries(vuApprovalLabels).map(([k,v])=>'<option value="'+k+'" '+(p.approval_status===k?'selected':'')+(k==='approved'&&!p.email_verified?' disabled':'')+'>'+vuEsc(v)+'</option>').join('')+'</select></label><p class="muted">Học sinh được tự kích hoạt khi đăng ký đầy đủ họ tên và lớp. Từ chối hoặc khóa sẽ ngăn truy cập dữ liệu trực tuyến, không xóa bài làm.</p><button class="primary" type="submit">Lưu thay đổi</button><button type="button" class="outline" onclick="vuAccountPage()">Quay lại</button></form><h2>Bài đã nộp</h2>'+vuSubmissionList(true,p.id))
}
async function vuUpdateStudent(e,i){
 e.preventDefault();const p=vuPeople[i],name=document.getElementById('vuName').value.trim(),grade=document.getElementById('vuGrade').value,status=document.getElementById('vuApproveStatus').value;
 if(!p)return;if(status==='approved'&&(!name||!grade||!p.email_verified)){vuMsg('Học sinh cần có tài khoản đăng nhập hợp lệ, họ tên và lớp để kích hoạt.');return}
 if(['rejected','locked'].includes(status)&&status!==p.approval_status&&!confirm('Lưu trạng thái '+vuApprovalLabels[status]+' cho học sinh này? Bài làm vẫn được giữ.'))return;
 const b=e.target.querySelector('button[type=submit]');b.disabled=true;try{const {error}=await vuDB.rpc('vu_manage_student',{p_id:p.id,p_name:name,p_grade:grade?Number(grade):null,p_status:status});if(error)throw error;vuAccountPage()}catch{vuMsg('Không lưu được thay đổi. Kiểm tra lại trạng thái xác minh và quyền giáo viên.')}finally{b.disabled=false}
}
function vuCatalog(k){return (k==='quiz'?bank:k==='exam'?EXAMS:WRITING_DATA.topics)}
function vuAssignPage(){vuShell('Giao bài','<form class="panel vu-form" onsubmit="vuAssign(event)"><label>Người nhận<select id="vuRecipient" required><option value="">Chọn học sinh hoặc khối</option>'+[7,8,9].map(g=>'<option value="grade:'+g+'">Cả lớp '+g+'</option>').join('')+vuPeople.filter(p=>p.active&&p.email_verified).map(p=>'<option value="'+p.id+'">'+vuEsc(p.name||p.email)+'</option>').join('')+'</select></label><label>Phân khu<select id="vuKind" onchange="vuAssignContent()"><option value="quiz">Văn Du Ký</option><option value="exam">Thi thử</option><option value="writing">Văn Bút</option></select></label><label>Học liệu<select id="vuContent" required></select></label><label>Yêu cầu<textarea id="vuInstructions" rows="4"></textarea></label><label>Hạn nộp (giờ thiết bị)<input id="vuDue" type="datetime-local"></label><button class="primary">Giao bài</button><button type="button" class="outline" onclick="vuAccountPage()">Quay lại</button></form>');vuAssignContent()}
function vuAssignContent(){document.getElementById('vuContent').innerHTML=vuCatalog(document.getElementById('vuKind').value).map(t=>'<option value="'+vuEsc(t.id)+'">Lớp '+t.grade+' · '+vuEsc(t.title)+'</option>').join('')}
async function vuAssign(e){e.preventDefault();const f=id=>document.getElementById(id).value,k=f('vuKind'),t=vuCatalog(k).find(x=>x.id===f('vuContent')),r=f('vuRecipient'),due=f('vuDue'),recipients=vuPeople.filter(p=>p.active&&p.email_verified&&(r.startsWith('grade:')?p.grade===Number(r.slice(6)):p.id===r));if(!t||!recipients.length){vuMsg('Không có người nhận phù hợp.');return}if(recipients.some(p=>p.grade!==t.grade)&&!confirm('Học liệu khác khối lớp của người nhận. Vẫn giao bài?'))return;const b=e.target.querySelector('button');b.disabled=true;const {error}=await vuDB.from('vu_assignments').insert(recipients.map(p=>({student_id:p.id,title:t.title,kind:k,content_id:t.id,instructions:f('vuInstructions'),due_at:due?new Date(due).toISOString():null})));if(error){vuMsg('Chưa giao được bài.');b.disabled=false}else vuAccountPage()}
function vuOpenAssignment(i){const a=vuAssignments[i];if(!a)return;vuAssignment=a;if(a.kind==='quiz'){const b=bank.find(b=>b.id===a.content_id);if(!b)return;state.grade=b.grade;begin(all.filter(x=>x.b===b),b.title)}else if(a.kind==='exam'){examHub(EXAMS.find(t=>t.id===a.content_id)?.grade);startExam(a.content_id)}else{wbOpen(a.content_id)}}
let vuSending=false;
async function vuSend(kind,id,title,payload,opts={}){
 if(vuMode==='named')return vuGuestSend(kind,id,title,payload,opts);
 if(vuSending)return false;vuSending=true;const button=document.getElementById('vuSubmit');if(button){button.disabled=true;button.textContent='Đang gửi…'}let sent=false;try{
 if(!vuCanStudy()||vuProfile.role!=='student'){alert('Đăng nhập bằng tài khoản học sinh để nộp bài.');return false}
 let assignment_id=vuAssignment?.kind===kind&&vuAssignment.content_id===id?vuAssignment.id:null;
 if(!assignment_id){const {data,error}=await vuDB.from('vu_assignments').select('id,title').eq('student_id',vuProfile.id).eq('kind',kind).eq('content_id',id);if(error){if(!opts.auto)alert('Không kiểm tra được bài được giao. Thử lại.');return false}if(data.length===1)assignment_id=data[0].id;else if(data.length>1&&!opts.auto){const choice=prompt('Có nhiều lượt giao bài này. Chọn số thứ tự, hoặc bỏ trống để nộp bài tự luyện:\n'+data.map((a,i)=>(i+1)+'. '+a.title).join('\n'),'1');if(choice===null)return false;if(choice.trim()&&!data[Number(choice)-1]){alert('Lựa chọn không hợp lệ.');return false}assignment_id=data[Number(choice)-1]?.id||null}}
 
 const row={student_id:vuProfile.id,assignment_id,kind,content_id:id,title,payload};if(opts.id)row.id=opts.id;
 let {error}=await vuDB.from('vu_submissions').insert(row);
 if(error?.code==='23505'&&opts.id){const checked=await vuDB.from('vu_submissions').select('id').eq('id',opts.id).eq('student_id',row.student_id).maybeSingle();if(!checked.error&&checked.data?.id===opts.id)error=null;}
 if(error){if(button){button.textContent='Gửi lại kết quả';button.disabled=false}if(!opts.auto)alert('Chưa gửi được bài. Thử lại hoặc tải bản sao bài làm.');return false}
 sent=true;if(button){button.textContent='Đã gửi giáo viên';button.disabled=true}vuAssignment=null;return true;
 }catch(e){if(!opts.auto)alert('Không xác nhận được trạng thái bài nộp. Kiểm tra lịch sử trước khi gửi lại.');return false}finally{vuSending=false;if(button&&!sent){button.disabled=false;button.textContent='Gửi lại kết quả'}}
}
async function vuSubmitQuiz(auto=false){if(!game||!vuCanStudy()||vuProfile.role!=='student')return false;const g=game;if(g.sent)return true;const quiz=g.items,ids=[...new Set(quiz.map(x=>x.b.id))];const ok=await vuSend('quiz',ids.length===1&&quiz.length===bank.find(b=>b.id===ids[0])?.qs.length?ids[0]:'mixed',game.title,{grade:quiz[0]?.b.grade,durationSeconds:Math.round((Date.now()-g.startedAt)/1000),answers:quiz.map(x=>({question:x.q.question,answer:x.q.kind==='written'?game.drafts[x.key]:valueText(x.q,game.answers[x.key]),result:correct(x.q,game.answers[x.key])?'Đạt':'Chưa đạt',self_assessed:x.q.kind==='written',reference:x.q.kind==='written'?x.q.model:valueText(x.q,x.q.answer),explanation:x.q.explanation}))},{id:g.submissionId,auto});if(ok)g.sent=true;return ok}
function vuSubmitWriting(){if(!wbTopic)return;const d=wbGet(wbTopic.id);if(!d.essay.trim()){alert('Em chưa viết bài.');return}vuSend('writing',wbTopic.id,wbTopic.title,{grade:wbTopic.grade,text:wbText(wbTopic,d)})}
function vuViewSubmission(i){const s=vuSubmissions[i];if(!s)return;const teacher=vuProfile.role==='teacher',payload=s.payload&&typeof s.payload==='object'?s.payload:{},body=typeof payload.text==='string'?'<pre class="vu-answer">'+vuEsc(payload.text)+'</pre>':(Array.isArray(payload.answers)?payload.answers:[]).filter(a=>a&&typeof a==='object').map((a,j)=>'<div class="panel vu-card"><strong>Câu '+(j+1)+': '+vuEsc(a.question)+'</strong><pre class="vu-answer">'+vuEsc(a.answer)+'</pre>'+(a.result?'<p>'+vuEsc(a.result)+(a.self_assessed?' (tự đánh giá)':' (kết quả luyện tập)')+'</p>':'')+'</div>').join('');vuShell(s.title,'<p class="muted">'+vuDate(s.submitted_at)+'</p>'+body+(payload.selfScore!=null?'<p>Điểm tự chấm tham khảo: '+vuEsc(payload.selfScore)+'</p>':'')+(teacher?'<form class="panel vu-form" onsubmit="vuGradeSubmission(event,'+i+')"><label>Điểm giáo viên /10 (có thể bỏ trống)<input id="vuScore" type="number" min="0" max="10" step="0.25" value="'+vuEsc(s.teacher_score??'')+'"></label><label>Nhận xét<textarea id="vuFeedback" rows="5">'+vuEsc(s.teacher_comment)+'</textarea></label><button class="primary">Lưu nhận xét</button></form>':'<div class="panel"><h3>Nhận xét của giáo viên</h3><p>'+vuEsc(s.teacher_comment||'Chưa có nhận xét')+'</p><p>Điểm: '+vuEsc(s.teacher_score??'—')+'</p></div>')+'<button class="outline" onclick="vuAccountPage()">Quay lại tài khoản</button>')}
async function vuGradeSubmission(e,i){e.preventDefault();const n=document.getElementById('vuScore').value;const {error}=await vuDB.from('vu_submissions').update({teacher_score:n===''?null:Number(n),teacher_comment:document.getElementById('vuFeedback').value,graded_at:new Date().toISOString()}).eq('id',vuSubmissions[i].id);if(error)vuMsg('Không lưu được nhận xét.');else vuAccountPage()}
if(vuDB)vuDB.auth.onAuthStateChange((event,session)=>{
 const id=session?.user.id||null;
 if(event==='PASSWORD_RECOVERY'&&id){vuSetRecovery(id);if(vuInitialized&&id===vuSessionId){setTimeout(()=>{if(vuMode!=='recovering'){vuMode='recovering';vuApply({});vuHeader();vuClearCallbackURL();vuPasswordPage(true)}},0)}}
 if(vuInitialized&&['SIGNED_OUT','SIGNED_IN','PASSWORD_RECOVERY'].includes(event)&&id!==vuSessionId&&!vuReloading){
 vuReloading=true;vuMode='loading';vuPending={};clearTimeout(vuTimer);vuApply({});vuProfile=null;vuHeader();app.textContent='Đang chuyển tài khoản…';if(!id)vuClearRecovery();setTimeout(()=>location.reload(),0)
 }
});

