# Dữ liệu demo bền vững cho kiểm thử thủ công

`services/api-core/prisma/seed-demo.ts` nạp dữ liệu nội dung vào PostgreSQL local: **14 lộ trình, 22 module, 62 phòng, 94 task, 124 câu hỏi có gợi ý, 8 giải CTF với 34 thử thách, cùng 3 đề thi nháp có 6 target và 12 mục tiêu chấm điểm**. Tám lộ trình mới gồm 32 tình huống mô phỏng có chứng cứ, câu hỏi quan sát và quyết định xử lý về web, SOC, mạng, cloud, pháp chứng, Windows/AD, mật mã và phân tích chương trình. Bốn giải CTF mới có chứng cứ và flag suy ra được ngay từ đề. Nội dung có tiền tố `demo-`, dùng để khám phá giao diện và kiểm tra luồng học/CTF. Các phòng này là bài học lý thuyết, không kèm image máy lab; CTF có flag thử nghiệm, không phải giải đấu thật.

Ba đề Capstone được lưu **chưa xuất bản** (`isPublished=false`). Mỗi đề có 2 target, 4 mục tiêu, thời lượng và ngưỡng đạt; tên image chỉ là hợp đồng dữ liệu. Image target tương ứng chưa được xây dựng, nên không được bật `isPublished` trước khi có image thật trên Docker host và kiểm thử VPN/Orchestrator. Seed không tạo phiên thi, kết quả giả hay chứng chỉ giả. KotH cũng không được seed trận giả vì một trận phải gắn với lab instance đang chạy và người tham gia thật.

Tất cả tổ chức, tài khoản và log trong tình huống đều là **giả lập**. Địa chỉ trong ví dụ dùng dải IP dành cho tài liệu và tên miền `.example.test`; không dùng dữ liệu của người dùng hoặc tổ chức thật. Các phòng tình huống mới không được đánh dấu bắt buộc cho Capstone để không thay đổi điều kiện dự thi của tài khoản hiện có.

Script **chỉ tạo bản ghi thiếu** theo slug/ID ổn định. Nó không xóa hoặc cập nhật bản ghi đã tồn tại, không tạo submission hay thay đổi tiến độ người dùng. Chạy lại sẽ báo số bản ghi tạo mới bằng 0. Nếu muốn sửa nội dung demo đã có, hãy dùng CMS hoặc chuẩn bị migration nội dung riêng, không sửa seed rồi mong nó ghi đè dữ liệu.

Trước khi chạy trên database bền vững:

1. Xác nhận database đích đã có schema từ `main` (gồm `modules`, `ctf_events`, `ctf_challenges`) và có volume PostgreSQL được đặt tên. Không dùng database E2E tạm do `scripts/run-e2e.sh` sẽ xóa volume sau kiểm thử. Nếu DB còn schema cũ, cần duyệt phương án migration trước khi nạp dữ liệu.
2. Tạo bản sao lưu `pg_dump` của database đích và kiểm tra tệp sao lưu có dữ liệu.
3. Chạy với `SEED_DEMO_CONFIRM=persistent-local-demo` và `DATABASE_URL` trỏ đúng database local: `pnpm --filter @cyberforce/api-core db:seed:demo`.
4. Chạy lại một lần để xác minh idempotency, rồi kiểm tra `/paths` và `/arena` trong browser.

Để giữ dữ liệu qua các lần khởi động lại, giữ volume PostgreSQL và bản sao lưu. `docker compose down` giữ volume; `docker compose down -v`, xóa volume thủ công hoặc E2E cleanup sẽ xóa dữ liệu. Seed không thể bảo đảm dữ liệu tồn tại nếu volume và backup cùng bị xóa.

Seed cũ `prisma/seed.ts` xóa task, câu hỏi và submission mẫu; **không chạy seed cũ trên database cần giữ dữ liệu**. Bộ seed demo không tạo tài khoản, hồ sơ tổ chức hay chứng chỉ có chữ ký; những luồng đó cần tài khoản thử và dịch vụ ký chứng chỉ hoạt động thực tế.
