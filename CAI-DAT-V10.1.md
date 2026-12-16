# Văn Uyển 10.1 — đăng ký và quản lí học sinh

**Bản nâng cấp từ v10 (dự án Supabase van-uyen hiện tại).** Không tạo dự án khác. Không chạy lại supabase-setup.sql trên cơ sở dữ liệu đang dùng. Tệp đó chỉ giữ lại làm tài liệu lịch sử của v10.

## A. Cài migration (thực hiện một lần)

1. Vào [SQL Editor](https://supabase.com/dashboard/project/xbmywmrnyawasutpgdxf/sql/new).
2. Mở **supabase-migration-v10.1.sql** trong trình soạn thảo, sao chép toàn bộ, dán rồi Run. Migration chạy trong giao dịch, không xóa bảng, người dùng hay bài nộp.
3. Dòng kết quả là số lượng tài khoản theo vai trò, trạng thái, xác minh email. Hai tài khoản giáo viên và tài khoản học sinh đã kích hoạt phải vẫn có role/active cũ; các hồ sơ active được gắn trạng thái approved. Nếu có lỗi SQL, dừng lại và gửi thông báo lỗi (không gửi mật khẩu/token).
4. Nếu tài khoản Long chưa được thiết lập lớp 7 ở bản 10, mở Quản lí học sinh trên bản 10.1 và chọn lớp 7. Không chỉnh UID hoặc tạo lại user.
5. Kiểm tra chính sách bằng tệp **supabase-audit-v10.1.sql** (chỉ đọc). Không chia sẻ kết quả chứa dữ liệu học sinh thật.

Lưu ý: migration thu hồi quyền update trực tiếp bảng hồ sơ. Giao diện quản lí bản 10 cũ sẽ không sửa trạng thái học sinh được sau khi migration; bản 10.1 dùng hai RPC mới. Đăng nhập và học liệu cũ không bị xóa. Nên cập nhật website và migration trong cùng đợt, tạm thời chưa mời học sinh mới.

## B. Cấu hình Supabase cho xác thực tự đăng ký

1. [Authentication → URL Configuration](https://supabase.com/dashboard/project/xbmywmrnyawasutpgdxf/auth/url-configuration). Site URL là URL GitHub Pages đang dùng của Văn Uyển. Nếu repo chính xác là chuthuyduong/van-uyen, ví dụ:
   - Site URL: https://chuthuyduong.github.io/van-uyen/
   - Redirect URLs: https://chuthuyduong.github.io/van-uyen/index.html?vu_auth=confirm
   - https://chuthuyduong.github.io/van-uyen/index.html?vu_auth=recovery
   - https://chuthuyduong.github.io/van-uyen/index.html?vu_auth=google
   - Nếu đường dẫn Pages khác, thay đúng URL thật. Không dùng wildcard rộng cho website chính thức. Website tự tạo redirect từ thư mục hiện tại, không cần chỉnh key. Đường dẫn test local có thể thêm tạm chính xác: http://localhost:8000/index.html?vu_auth=confirm (tương tự recovery và google). Xóa các URL test khi không cần.
2. [Authentication → Sign In / Providers](https://supabase.com/dashboard/project/xbmywmrnyawasutpgdxf/auth/providers). Bật Email provider, bật Confirm email. Bật Allow new users to sign up khi SMTP hoặc Google đã được cấu hình và bản 10.1 sẵn sàng kiểm thử. Tắt Anonymous sign-ins. Đặt yêu cầu mật khẩu tối thiểu 10 ký tự nếu dashboard hỗ trợ; không cấp mật khẩu ngày sinh.
3. **Quan trọng: email thực tế cần custom SMTP.** Dịch vụ gửi thư mặc định của Supabase giới hạn người nhận trong thành viên dự án và có giới hạn tốc độ. Để gửi cho học sinh, chọn nhà cung cấp SMTP (ví dụ Brevo, Resend hoặc nhà cung cấp email em đang có), cấu hình host/port, tài khoản SMTP và email gửi trong Authentication → SMTP Settings. Xác minh miền/địa chỉ gửi theo nhà cung cấp. Không đưa SMTP password/API key lên GitHub. Không tắt xác minh email để bỏ qua bước này. Kiểm tra điều kiện sử dụng, hạn mức và chi phí của dịch vụ theo gói đang chọn.
4. Authentication → Email Templates: giữ liên kết xác minh và khôi phục mặc định có ConfirmationURL. Không bật chế độ theo dõi link của dịch vụ email nếu nó làm hỏng link xác minh. Giữ thời hạn OTP/link phù hợp (khuyến nghị tối đa 1 giờ). Nếu cần chống đăng ký rác, kiểm soát rate limits và theo dõi yêu cầu bất thường; phiên bản này chưa tích hợp CAPTCHA.
5. OAuth Google tùy chọn (xem C). Nếu chưa cấu hình, nút Google được ẩn.

Nguồn hướng dẫn chính thức:
- https://supabase.com/docs/guides/auth/auth-smtp
- https://supabase.com/docs/guides/auth/redirect-urls
- https://supabase.com/docs/guides/security/production-checklist

## C. Bật “Tiếp tục với Google” (tùy chọn)

1. Google Cloud Console → Google Auth Platform: cấu hình OAuth consent screen, Branding, Audience (External nếu cần tài khoản Google ngoài tổ chức), Data Access (chỉ quyền định danh cơ bản cần thiết). Nếu ứng dụng ở Testing, thêm địa chỉ thử nghiệm vào Test users.
2. Tạo OAuth Client ID kiểu Web application. Authorized JavaScript origins: origin website GitHub Pages, ví dụ https://chuthuyduong.github.io (không thêm đường dẫn repo).
3. Authorized redirect URIs: sao chép Callback URL từ Google provider trong Supabase Dashboard; dự án hiện tại có dạng https://xbmywmrnyawasutpgdxf.supabase.co/auth/v1/callback.
4. Supabase → Authentication → Sign In / Providers → Google: Enable, nhập Client ID và Client Secret từ Google Cloud. Client Secret chỉ nhập ở Supabase, tuyệt đối không nhập vào mã nguồn, chat, GitHub.
5. Sau khi lưu và URL Configuration hoàn tất, sửa **auth-config.js**: đổi googleEnabled:false thành googleEnabled:true. Không đưa thông tin bí mật vào tệp này.
6. Kiểm thử bằng tài khoản Google giả lập riêng. Khi Google đăng nhập lần đầu, hồ sơ mới mặc định student/pending; nếu thiếu tên/lớp thì điền trên màn hình Chờ duyệt. Giáo viên duyệt như bình thường. Tài khoản đã tồn tại giữ hồ sơ dựa theo UID do Supabase Auth cung cấp; nếu liên kết danh tính, kiểm thử bằng tài khoản thử nghiệm trước.

Hướng dẫn: https://supabase.com/docs/guides/auth/social-sign-in/auth-google

## D. Thao tác trực tiếp trên Văn Uyển

- Học sinh: Đăng nhập / Đăng ký → Đăng ký → họ tên, lớp, email và mật khẩu → xác minh email. Đăng nhập và lưu thông tin bổ sung nếu cần. Chọn Kiểm tra lại sau khi giáo viên duyệt.
- Giáo viên: Đăng nhập bằng một trong hai tài khoản giáo viên đã có → Quản lí học sinh → tìm kiếm/lọc Chờ duyệt → Xem và duyệt → chọn Đang học, kiểm tra tên và lớp, Lưu thay đổi. Không cần chạy SQL cho từng học sinh.
- Từ chối hoặc khóa bằng trạng thái tương ứng. Có thể mở lại hoặc đưa về Chờ duyệt. Không xóa hồ sơ/bài làm. Chỉ tài khoản đã xác minh email, đã duyệt và active mới truy cập dữ liệu học tập trực tuyến. Học liệu công khai vẫn đọc được.
- Học sinh quên mật khẩu → Quên mật khẩu? → mở liên kết email → đặt mật khẩu mới → đăng nhập lại. Giáo viên không xem được mật khẩu học sinh. Không dùng ngày sinh.
- Bài được giao, nộp bài, chấm, nhận xét và lịch sử sử dụng như phiên bản 10. Hai giáo viên chia sẻ cùng danh sách học sinh; chưa phân riêng từng giáo viên.

## E. Kiểm thử trước khi đưa lên GitHub chính thức

Thử local: giải nén, mở thư mục chứa index.html, chạy `python -m http.server 8000`, truy cập http://localhost:8000/index.html (không mở file:// cho đăng nhập). Thêm các Redirect URLs local tạm thời như B. Dùng trình duyệt riêng tư và **hai tài khoản học sinh thử nghiệm**, không sử dụng thông tin thật của học sinh.

1. Đăng ký email thử nghiệm; xác nhận email nhận được, link quay về đúng trang. Đăng nhập khi chưa xác minh phải không truy cập được dữ liệu online. Sau khi xác minh, xem hồ sơ Chờ duyệt đúng tên/lớp. Kiểm tra gửi lại email xác minh.
2. Đăng nhập giáo viên thứ nhất và thứ hai ở hai phiên riêng, đều xem danh sách chung. Duyệt học sinh thử thứ nhất; học sinh nhấn Kiểm tra lại, vào được Góc học tập. Tài khoản thứ hai vẫn chờ duyệt; thử từ chối rồi chuyển về Chờ duyệt và duyệt.
3. Trong vai trò học sinh A: RLS phải chỉ trả về profile, tiến độ, bài giao, bài nộp của A; không xem được B bằng truy vấn API. Thử update bảng vu_profiles từ client với role=teacher, active=true hoặc grade/name: phải bị từ chối (kể cả hồ sơ của mình); thử gọi vu_manage_student: phải bị từ chối. Học sinh pending chỉ được gọi vu_complete_profile cho chính mình, không ghi tiến độ/nộp bài.
4. Giáo viên giao bài riêng A và B, A làm thử và nộp; giáo viên chấm/nhận xét. A thấy kết quả của mình, B không thấy bài A. Học sinh không tự sửa điểm của giáo viên hoặc giả mạo student_id/assignment_id.
5. Khóa A, tải lại phiên học sinh: không vào Góc học tập. API đọc/ghi dữ liệu học tập bị RLS chặn ngay khi khóa. Mở lại, dữ liệu cũ vẫn còn.
6. Quên mật khẩu: gửi email, mở link, đổi mật khẩu, thử đăng nhập bằng mật khẩu mới; thử link hết hạn/đã dùng. Kiểm tra đăng xuất và đổi tài khoản trên cùng trình duyệt, dữ liệu từng người không trộn lẫn.
7. Google nếu bật: đăng nhập lần đầu, điền lớp; chờ duyệt. Kiểm tra hủy đăng nhập và quay về đúng site.
8. Sau khi đạt, upload **nội dung bên trong thư mục van-uyen-main** lên đúng nhánh/thư mục GitHub Pages hiện tại. Không xóa repo và không upload thư mục test hoặc mật khẩu. Mở URL thật, lặp lại các kiểm tra chính, rồi mới mời học sinh. 
9. Xóa tài khoản thử nghiệm khi không còn cần thiết bằng Dashboard; không xóa tài khoản thật. Sao lưu dữ liệu định kỳ bằng công cụ có kiểm soát truy cập.

## F. Giới hạn và kiểm chứng

- Đã kiểm tra cú pháp JS, mô phỏng Supabase Auth/DB bằng Node VM: đăng ký metadata chỉ tên/lớp, xác minh redirect, quên mật khẩu, resend, OAuth, hồ sơ pending, locked, giáo viên duyệt, học sinh active, đặt lại mật khẩu, escape tên; giữ nguyên tệp dữ liệu học liệu.
- Chưa chạy migration hoặc SQL trên PostgreSQL/Supabase thật trong môi trường hiện tại; chưa xác nhận email SMTP hay Google gửi/redirect thật. Chưa kiểm thử giao diện bằng Chromium (thiếu binary Chromium). Chưa triển khai GitHub Pages. Các bước E là bắt buộc trước khi đưa thông tin học sinh thật vào.
- Tài khoản Google cần cấu hình riêng; email/password và recovery cần SMTP. Học liệu công khai gồm đáp án: không dùng làm hệ thống thi có giám sát chống gian lận.
- Hai giáo viên là đồng quản trị, không phân vùng riêng. Không cung cấp mật khẩu cho giáo viên. Không tự động nhập tiến độ cũ của khách vào tài khoản cá nhân. Đồng bộ v10 giữ nguyên giới hạn ghi đồng thời trên nhiều thiết bị; chưa có hàng đợi offline bền vững.
- Cần giữ máy tính và dự án Supabase an toàn, hạn chế thành viên có quyền quản trị; tránh thu thập thông tin không cần thiết. Khi khóa học sinh, RLS ngăn truy cập mới; nội dung từng xem trong bộ nhớ hoặc bản sao tải xuống trước đó không thể thu hồi.
