# Văn Uyển v14 – thử nghiệm đồng bộ
1. Giữ bản ZIP cũ. Vào Supabase đúng dự án Văn Uyển → SQL Editor → New query. Dán toàn bộ supabase-progress-v14.sql → Run. Migration chỉ thêm bảng/RPC, không sửa bài nộp cũ.
2. Giải nén ZIP và upload toàn bộ tệp lên GitHub main, commit. Đợi Pages triển khai. Tải lại trang.
3. Học sinh nhập tên và lớp như cũ. Bấm tên ở đầu trang → Đồng bộ và chuyển thiết bị → sao chép mã riêng tư. Mã dài, không phải PIN; không gửi công khai. Khi đổi thiết bị, nhập cùng tên/lớp và mã ở mục Khôi phục tiến độ. Mất mã và mất thiết bị cũ thì không có cách khôi phục tự động.
4. Thử làm vài câu, chờ thông báo đã đồng bộ, mở thiết bị/trình duyệt khác, nhập mã và kiểm tra tiếp tục bài, lỗi sai, Văn Bút, Thí Luyện. Thử mất mạng, làm tiếp rồi nối mạng. Offline reload chỉ sau khi service worker đã cài và cache thành công; không bảo đảm gửi bài khi offline.
5. Thử sửa cùng loại tiến độ trên hai thiết bị: xung đột sẽ hiện trong hồ sơ; chọn bản thiết bị hoặc máy chủ. Không tự gộp hai bài đang làm. Bản cục bộ trước khi chọn được lưu dự phòng trong localStorage (chưa có UI phục hồi backup). Các loại tiến độ khác nhau đồng bộ độc lập.
6. Kiểm tra mã sai không đọc được dữ liệu, bảng không cho anon/authenticated đọc trực tiếp. Mã là khóa truy cập; tên không xác thực danh tính. Bài nộp khách cũ vẫn tự khai tên, không thay đổi quyền gửi bài. Không đưa mã khôi phục vào báo cáo hoặc ảnh chụp.
7. Chưa chạy SQL trên Supabase thật hoặc kiểm thử trình duyệt hai thiết bị. Không triển khai đại trà trước khi thử với hồ sơ mẫu. Không xóa localStorage khi còn bài chưa đồng bộ.
