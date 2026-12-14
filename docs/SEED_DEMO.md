# Dữ liệu demo bền vững cho kiểm thử thủ công

`services/api-core/prisma/seed-demo.ts` nạp dữ liệu nội dung vào PostgreSQL local: 6 lộ trình, 30 phòng, 30 task, 60 câu hỏi có gợi ý, 2 giải CTF và 6 thử thách. Nội dung có tiền tố `demo-`, dùng để khám phá giao diện và kiểm tra luồng học/CTF. Các phòng này là bài học lý thuyết, không kèm image máy lab; CTF có flag thử nghiệm, không phải giải đấu thật.

Script **chỉ tạo bản ghi thiếu** theo slug/ID ổn định. Nó không xóa hoặc cập nhật bản ghi đã tồn tại, không tạo submission hay thay đổi tiến độ người dùng. Chạy lại sẽ báo số bản ghi tạo mới bằng 0. Nếu muốn sửa nội dung demo đã có, hãy dùng CMS hoặc chuẩn bị migration nội dung riêng, không sửa seed rồi mong nó ghi đè dữ liệu.

Trước khi chạy trên database bền vững:

1. Xác nhận database đích đã có schema từ `main` và có volume PostgreSQL được đặt tên. Không dùng database E2E tạm do `scripts/run-e2e.sh` sẽ xóa volume sau kiểm thử.
2. Tạo bản sao lưu `pg_dump` của database đích và kiểm tra tệp sao lưu có dữ liệu.
3. Chạy với `SEED_DEMO_CONFIRM=persistent-local-demo` và `DATABASE_URL` trỏ đúng database local: `pnpm --filter api-core db:seed:demo`.
4. Chạy lại một lần để xác minh idempotency, rồi kiểm tra `/paths` và `/arena` trong browser.

Để giữ dữ liệu qua các lần khởi động lại, giữ volume PostgreSQL và bản sao lưu. `docker compose down` giữ volume; `docker compose down -v`, xóa volume thủ công hoặc E2E cleanup sẽ xóa dữ liệu. Seed không thể bảo đảm dữ liệu tồn tại nếu volume và backup cùng bị xóa.

Seed cũ `prisma/seed.ts` xóa task, câu hỏi và submission mẫu; **không chạy seed cũ trên database cần giữ dữ liệu**. Bộ seed demo không tạo tài khoản, hồ sơ tổ chức hay chứng chỉ có chữ ký; những luồng đó cần tài khoản thử và dịch vụ ký chứng chỉ hoạt động thực tế.
