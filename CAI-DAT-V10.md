> TÀI LIỆU LỊCH SỬ V10. Không chạy lại SQL tạo bảng trên dự án đã thiết lập. Xem CAI-DAT-V10.1.md.

# Văn Uyển v10 — thiết lập tài khoản
Bản này dùng dự án Supabase van-uyen đã tạo và publishable key đã cấu hình. Không có secret key, mật khẩu hay thông tin học sinh thật trong mã.

## 1. Tạo bảng và phân quyền
- Mở Supabase → SQL Editor → New query.
- Mở tệp supabase-setup.sql bằng Notepad, sao chép toàn bộ nội dung, dán vào SQL Editor và nhấn Run.
- SQL thiết kế cho dự án mới trống, chỉ chạy một lần. Nếu báo lỗi, không chạy lặp lại hoặc xóa dữ liệu; lưu thông báo lỗi để xử lí.

## 2. Cấp tài khoản giáo viên đầu tiên
- Supabase → Authentication → Users → Add user → Create new user.
- Nhập email của giáo viên, mật khẩu mạnh, đánh dấu Auto Confirm User nếu có. Không đưa mật khẩu vào GitHub.
- Mở SQL Editor → New query; thay email trong câu lệnh sau bằng đúng email vừa tạo, rồi Run:

```sql
update public.vu_profiles
set role='teacher', name='Chu Thùy Dương', active=true
where email='EMAIL_GIAO_VIEN';
```

- Kiểm tra kết quả bằng `select id,email,role,active from public.vu_profiles;`. Phải có đúng một tài khoản giáo viên active.
- Trong Authentication → cấu hình đăng ký người dùng, tắt Allow new users to sign up (không cho đăng ký công khai). Giáo viên vẫn tạo user thủ công bằng Dashboard. Không bật đăng nhập ẩn danh.

## 3. Cập nhật GitHub Pages
Giải nén, tải nội dung thư mục van-uyen-main lên đúng thư mục gốc repo hiện tại; không xóa repo, không bỏ các học liệu cũ. Sau khi Pages cập nhật, mở URL GitHub Pages quen dùng, nhấn Tài khoản và đăng nhập giáo viên.
Chỉ publishable key nằm trong account.js; tuyệt đối không đưa secret key/mật khẩu lên repo.

## 4. Cấp tài khoản học sinh
Trong trang Quản lí học sinh, nút Cấp tài khoản mở Supabase → Authentication → Users. Tạo user bằng email và mật khẩu tạm riêng cho từng học sinh. Sau đó về Văn Uyển, làm mới danh sách, chọn Quản lí, nhập họ tên, lớp 7/8/9 và kích hoạt. Học sinh dùng email và mật khẩu được cấp, có thể đổi mật khẩu sau đăng nhập. Nếu quên mật khẩu, giáo viên xử lí trong Supabase Authentication (không gửi mật khẩu qua kênh công khai). Chỉ cấp tài khoản thử trước khi nhập dữ liệu thật.

## 5. Kiểm tra trước khi dùng thật
- Đăng nhập bằng giáo viên, tạo một học sinh thử và giao một bài.
- Trên trình duyệt riêng tư, đăng nhập học sinh thử; làm bài và nhấn gửi/nộp giáo viên; kiểm tra lịch sử.
- Vào giáo viên, xem bài, ghi điểm /10 và nhận xét, rồi kiểm tra học sinh nhìn thấy nhận xét.
- Tạo học sinh thử thứ hai, xác nhận không xem được dữ liệu của học sinh đầu tiên. Khóa học sinh thử, kiểm tra đăng nhập không đồng bộ được.
- Kiểm tra đăng xuất, đăng nhập trên thiết bị khác, đồng bộ cả ba phân khu.
- Chỉ nhập thông tin tối thiểu của học sinh, không nhập thông tin nhạy cảm vào học liệu GitHub.

## Giới hạn bản v10
- Hệ thống một giáo viên quản lí toàn bộ học sinh của dự án. Chưa hỗ trợ nhiều giáo viên độc lập.
- Tạo tài khoản và đặt lại mật khẩu vẫn thực hiện trong Supabase Dashboard. Khóa trong Văn Uyển ngăn truy cập dữ liệu học tập qua RLS, không khóa xác thực Auth.
- Giao bài theo khối hoặc cá nhân, xem lịch sử nộp và chấm/nhận xét. Hạn nộp dùng để theo dõi, không chặn bài trễ. Học liệu/đáp án vẫn là trang công khai, không dùng cho kỳ thi cần chống gian lận.
- Kết quả luyện tập và điểm tự chấm từ trình duyệt chỉ để tham khảo; không phải điểm thi xác thực.
- Chế độ khách giữ dữ liệu phiên bản cũ trên thiết bị; dữ liệu đó không tự nhập vào tài khoản. Tài khoản đồng bộ ba kho trạng thái; không mở cùng một tài khoản trên hai thiết bị để sửa đồng thời vì ghi sau có thể thay thế trạng thái trước. Khi mất mạng, giữ trang mở, thử đồng bộ lại hoặc lưu bản sao; không có hàng đợi ngoại tuyến bền vững.
- Bản này đã kiểm tra cú pháp JS và smoke test dữ liệu/luồng khách/tách hàng đợi tài khoản bằng Node. Chưa chạy SQL trên dự án thật, chưa kiểm thử RLS bằng hai tài khoản thật, chưa kiểm thử trình duyệt trực quan và chưa cập nhật GitHub.
