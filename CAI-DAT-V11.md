# Văn Uyển v11 — học không cần tài khoản
1. Supabase > SQL Editor > New query: mở supabase-guest-v11.sql, sao chép toàn bộ và Run. Không chạy lại setup cũ.
2. GitHub repository van-uyen: upload các file trong thư mục ZIP vào thư mục gốc, commit. Không xóa dữ liệu Supabase.
3. Mở GitHub Pages bằng cửa sổ ẩn danh. Nhập tên TEST và lớp, làm hết một bài luyện, kiểm tra thông báo đã gửi.
4. Supabase > Table Editor > vu_guest_submissions: kiểm tra bài TEST. Có thể xem và xuất CSV ngay trong Supabase dù tài khoản giáo viên trên web chưa sửa được.
5. Giáo viên có thể đăng nhập riêng trên web nếu tài khoản cũ hoạt động; mục bài nộp không cần tài khoản hiển thị tối đa 500 bài mới nhất. Không cần Secret Key.

Học sinh tự khai tên/lớp; không xác minh danh tính. Dữ liệu luyện tập lưu theo tên/lớp trên thiết bị; bài nộp lưu máy chủ. Bài chưa gửi được lưu chờ trên trình duyệt nếu bộ nhớ khả dụng. Văn Bút cần bấm gửi bài. Điểm tự đánh giá không phải điểm chính thức. Endpoint nộp bài công khai có thể bị spam; nếu dùng rộng rãi cần giới hạn tần suất phía máy chủ. Không cấp quyền đọc công khai. Chưa kiểm thử trên Supabase thật.
