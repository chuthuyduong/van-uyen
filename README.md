# Văn Uyển · Văn Du Ký — bản tích lũy 07
Ngày 14/12/2026. Bản làm việc, chưa triển khai GitHub Pages.

## Mở website
Giải nén toàn bộ thư mục van-uyen-main. Mở index.html trong trình duyệt, hoặc chạy máy chủ tĩnh tại thư mục này (ví dụ python -m http.server 8000). Không cần dịch vụ bên ngoài để làm bài; liên kết tham khảo cần Internet. Giữ các tệp JS, CSS và ảnh cùng cấp với index.html. Dữ liệu bài làm lưu trong localStorage theo thiết bị và địa chỉ website.

## Đợt 07
- Nền: Van-Uyen-khoi-phuc-06(1).zip. Sao lưu nguyên bản trước khi chỉnh sửa.
- Lớp 7: 7 ngữ liệu, 58 câu; 3 đề viết và 3 đề Thí Luyện. Bổ sung 18 câu (2 ngữ liệu), chỉnh 15 câu cũ theo hướng đọc sâu hoặc phân tích tiếng Việt trong ngữ cảnh. Các câu cũ giữ thứ tự và chỉ số đáp án.
- Lớp 8: 16 ngữ liệu, 146 câu; 13 đề viết, 6 đề đọc hiểu. Lớp 9: 10 ngữ liệu, 97 câu; 2 đề viết, chưa có đề thi thử. Bảo toàn nội dung, mã định danh và khóa lưu tiến độ của bản 06.
- grade7-review.js: dữ liệu bổ sung và điều chỉnh lớp 7. exam7-data.js: thêm Lá thư dưới ngăn bàn, 90 phút, đọc hiểu 6 điểm và viết 4 điểm. Ngữ liệu hư cấu do Văn Uyển biên soạn, chưa xuất hiện trong luyện tập.
- dictionary-sources.js: lưu 20 khóa mục từ Hán/Hán Việt đối chiếu theo trang in từ lần rà soát trực tiếp các PDF trước đây; gắn nguồn in đúng mục từ với 28 câu luyện tập và 5 câu trong đề thi, không tự coi các mục còn lại đã được kiểm chứng. Các mục từ chưa có nguồn trang in tiếp tục dùng nguồn tra cứu cũ, cần rà soát trước khi phát hành toàn bộ. Không đính kèm PDF từ điển hoặc tài liệu nội bộ.
- Lớp 7: Văn Bút giữ 3 đề đã có và hướng dẫn có thể luyện viết trên giấy. Không thay đổi đề, dàn ý hoặc bài mẫu lớp khác.
- Thí Luyện: nút luyện chuyên đề sau khi tự chấm giờ phân luồng đúng lớp 7. Số đề lớp 7 tính từ dữ liệu. Không hiển thị lời báo có liên kết nếu ngữ liệu tự biên soạn không có URL.
- Chặn URL không phải HTTP(S), URL có thông tin xác thực và liên kết docs.google.com/drive.google.com trên các đường dẫn nguồn động. Quét mã JS/HTML không thấy URL Google Docs/Drive riêng tư. Không chép tài liệu giảng dạy riêng, thông tin học sinh hoặc PDF vào bản phát hành.

## Nguồn lớp 7
- Thạch Lam, Gió lạnh đầu mùa, trong Gió đầu mùa (Đời nay, 1937). Bản kể lại rút gọn bằng lời của Văn Uyển, không trích nguyên văn; đối chiếu văn bản công khai ngày 29/11/2019 của Ủy ban Nhà nước về người Việt Nam ở nước ngoài: https://scov.gov.vn/van-hoc-nghe-thuat/gio-lanh-dau-mua.html
- Xuất xứ, niên đại tác giả đối chiếu ghi bài của trường THCS Bùi Văn Thủ và thông tin SGK Cánh diều trên Thi Viện: https://filethcs.hcm.edu.vn/data/hcmedu/thcsbuivanthu/2022_1/ghi-bai-van-6-tuan-19-hk-ii91202215723_912022182044.pdf và https://www.thivien.org/chuyen-de-ngu-van-10/viet-bai-gioi-thieu-mot-tap-tho-tap-truyen-ngan-hoac-mot-tieu-thuyet-cd.jsp
- Tác giả mất năm 1942; tham chiếu quy định thời hạn bảo hộ quyền tài sản đối với tác phẩm văn học tại Việt Nam ở Điều 27 Luật Sở hữu trí tuệ, bản hợp nhất năm 2025: https://m.thuvienphapluat.vn/van-ban/So-huu-tri-tue/Van-ban-hop-0-155-VBHN-VPQH-2025-Luat-So-huu-Tri-Tue-672556.aspx . Bản kể lại không sử dụng câu văn nguyên văn, tôn trọng tên tác giả và xuất xứ; chưa kiểm tra tình trạng bản quyền của từng ấn bản ở các quốc gia khác.
- Một ô cửa sáng và Lá thư dưới ngăn bàn: ngữ liệu mới tự biên soạn; tình huống và nhân vật hư cấu. Đề cương lớp 7 chỉ dùng xác định phạm vi kiến thức, không sao chép vào website.
- Lưu ý Gió lạnh đầu mùa có thể đã được học ở lớp 6; là ngữ liệu luyện đọc, không gắn nhãn đề lạ. Đề Thí Luyện mới dùng ngữ liệu riêng.

## Kiểm thử
- node --check: tất cả JS đạt.
- Kiểm thử logic bằng Node VM với DOM giả lập: 301 câu, mọi hình thức, đáp án, lời giải, tự luận, kết quả, ôn lỗi sai, lưu tiến độ, điều hướng chuyên đề lớp 7, 9 đề thi (cấu trúc điểm và quy trình nộp/tự chấm đề mới), 18 đề viết (kiểm tra dữ liệu và mở các phân khu), lọc URL. So sánh dữ liệu bản 06 và 07: bảo toàn lớp 8–9, ngoại trừ bổ sung tham chiếu từ điển; giữ 40 khóa/đáp án lớp 7 cũ.
- Đã thử khởi chạy Chromium thật qua Playwright nhưng thiếu /usr/lib/chromium/chromium. Chưa kiểm thử trực quan trên máy tính hoặc điện thoại. Cần kiểm tra thao tác chạm, tràn khung, liên kết công khai, lưu tiến độ trên trình duyệt thật và các đề thi theo thời gian trước khi triển khai.
- Không coi lần rà soát này là đã kiểm chứng hoàn toàn mọi câu, mọi mục từ hoặc tất cả ấn bản. Ưu tiên tiếp theo: từ điển toàn ngân hàng, rà soát chuyên sâu lớp 8–9, bổ sung tác phẩm Việt Nam có nguồn ấn bản rõ ràng.
