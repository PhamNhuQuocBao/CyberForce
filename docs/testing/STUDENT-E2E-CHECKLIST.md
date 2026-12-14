# Kiểm thử tài khoản học viên

Chỉ đánh dấu `[x]` khi thao tác đã được xác minh thành công trong browser Codex. Mục lỗi hoặc chưa đủ dữ liệu giữ `[ ]`.

## Tài khoản

- [x] Đăng ký bằng email và mật khẩu
- [x] Đăng xuất và đăng nhập lại
- [x] Xem hồ sơ, EXP, cấp bậc và streak
- [x] Chỉnh sửa hồ sơ và quyền riêng tư
- [x] Chia sẻ liên kết hồ sơ

## Học tập

- [x] Tìm kiếm và lọc lộ trình
- [x] Đăng ký lộ trình
- [x] Mở phòng học từ lộ trình
- [x] Lưu và khôi phục bản nháp câu trả lời
- [x] Mở gợi ý và xác nhận chi phí EXP
- [x] Nộp đáp án đúng, nhận EXP và streak
- [x] Nộp đáp án sai và xem phản hồi

## Lab và công cụ

- [x] Khởi động lab và nhận IP mục tiêu
- [x] Chạy lệnh qua Web Terminal
- [x] Kết nối lại Web Terminal
- [x] Mở Kali AttackBox
- [x] Gia hạn lab
- [x] Dừng lab
- [x] Tạo, tải và kiểm tra cấu hình VPN

## Thi đấu, thi và chứng chỉ

- [x] Tham gia và giải thử thách CTF
- [x] Tham gia King of the Hill
- [x] Mở và làm bài thi Capstone
- [x] Xem kết quả thi
- [x] Xem chứng chỉ và xác minh công khai

## Kiểm tra backend bổ sung

- [x] KotH API: quyền tham gia, bảng điểm và tick (3/3 test đạt trên PostgreSQL và Redis cô lập)

## Ghi nhận

- Seed E2E mặc định thiếu `path_id` của phòng mẫu; sau khi gắn quan hệ trong database Compose tạm, phòng xuất hiện và mở được từ lộ trình.
- Trang hồ sơ của tài khoản mới hiển thị các tiến độ lộ trình không thuộc fixture; các số EXP, cấp bậc và streak đã được xác minh riêng qua tài khoản vừa tạo.
- Seed E2E mặc định chưa có gợi ý, CTF và kỳ thi. Các mục tương ứng được kiểm tra bằng dữ liệu bổ sung trong database Compose tạm, chưa nằm trong seed mặc định.
- Đã dừng lab qua giao diện và xác minh nút khởi chạy xuất hiện lại.
- VPN tạo được IP và báo đã tải cấu hình; trạng thái còn sau khi tải lại trang. Tệp `.conf` được kiểm tra cấu trúc và dùng trong container client tạm để bắt tay WireGuard thành công với gateway Compose cô lập.
- Sau khi KotH được merge vào `main`, học viên mở phòng từ Arena và bấm “Tham gia phòng đấu” trong browser Codex. Phòng tăng từ 0/10 lên 1/10, tên học viên hiện trong danh sách và bảng điểm. Chưa kiểm thử trận thật với máy mục tiêu và VPN hoạt động thực tế.
- Runner E2E ban đầu đặt sai tên chứng thư tin cậy. Sau khi sửa tên trong môi trường tạm, mã chứng chỉ thật từ phiên thi mẫu được xác minh hợp lệ, chữ ký số và PDF đều đạt. Runner đã được sửa để những lần sau dùng đúng tên.
