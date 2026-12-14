# Kiểm thử flow theo vai trò ngoài học viên

Chỉ đánh dấu `[x]` sau khi thao tác và kết quả mong đợi đã được xác minh trong browser Codex trên môi trường kiểm thử. Mục lỗi, thiếu dữ liệu hoặc mới chỉ có API test giữ `[ ]`. Dùng tài khoản và dữ liệu thử nghiệm; không duyệt hay sửa nội dung thật.

Tham chiếu: [US-01.04](../05-epics/EPIC_01_USER_IDENTITY_PROFILES_RBAC.md), [US-08.01–08.03](../05-epics/EPIC_08_LAB_CREATOR_STUDIO_ANALYTICS.md), [flow phân quyền](../06-user-flow/EPIC_01_USER_FLOW_IDENTITY_PROFILES_RBAC.md), [flow quản trị và Creator](../06-user-flow/EPIC_08_USER_FLOW_CREATOR_STUDIO_ANALYTICS.md).

## Khách chưa đăng nhập

- [x] Xem danh mục và chi tiết lộ trình; mở phòng học thì được yêu cầu đăng nhập.
- [x] Xem hồ sơ công khai, không thấy email và dữ liệu riêng tư; hồ sơ riêng tư bị chặn.
- [ ] Xem chứng chỉ và xác minh mã công khai tại `/verify`.
- [x] Không thể vào `/admin/roles`, `/admin/cms`, `/admin/cms/queue`, `/creator` và `/org/analytics`.

## Admin nền tảng — US-01.04

- [x] Student gửi yêu cầu Creator; Admin thấy đơn trong `/admin/roles` với hồ sơ và trạng thái đúng.
- [x] Admin duyệt một đơn thử; yêu cầu chuyển sang Đã duyệt và tài khoản đó mở được Creator Studio sau khi đăng nhập lại.
- [x] Admin từ chối đơn thử khác kèm lý do; Student thấy lý do và có thể nộp lại.
- [x] Lọc các trạng thái, tải lại và phân trang danh sách yêu cầu; không xử lý trùng đơn.
- [x] Student, Creator và Instructor bị chặn ở trang/API duyệt quyền; thay đổi quyền được ghi vào audit log (kiểm tra API nếu chưa có giao diện log).

## Admin nền tảng — CMS và hàng đợi duyệt, US-08.01/08.02

- [x] Mở `/admin/cms`, xem và lọc danh sách lộ trình, module, phòng, task/câu hỏi theo trạng thái.
- [x] Tạo bản nháp lộ trình → module → phòng → task/câu hỏi; lưu, tải lại và sửa nội dung vẫn còn đúng.
- [x] Cấu hình phòng thực hành, Docker image, nội dung bài học và flag; thử dữ liệu thiếu/sai để xác minh lỗi validation.
- [x] Xuất bản nội dung hợp lệ; Student nhìn thấy đúng nội dung trong danh mục và mở được phòng.
- [x] Chuyển trạng thái Draft/Published/Archived và xác minh khả năng hiển thị của Student.
- [x] Xóa nội dung thử nghiệm bằng giao diện và xác minh danh sách cập nhật; chỉ dùng dữ liệu có thể xóa.
- [x] Mở `/admin/cms/queue`, xem bài Creator gửi duyệt, nội dung, task và câu hỏi.
- [x] Duyệt một bài thử; bài được xuất bản và Student mở được.
- [x] Yêu cầu sửa hoặc từ chối một bài thử kèm nhận xét; Creator thấy trạng thái/nhận xét tương ứng.
- [x] Student và Creator không thể truy cập hay gọi API quản trị CMS/hàng đợi.

## Creator — US-08.02

- [ ] Tài khoản Creator thấy và mở được `/creator`; Student bị chặn.
- [ ] Tạo bài lab nháp, lưu và mở lại; tiêu đề, nội dung, task, câu hỏi và flag vẫn còn.
- [ ] Sửa Markdown/MDX và kiểm tra khung xem trước cập nhật đúng; kiểm tra nội dung hoặc cú pháp sai.
- [ ] Gắn/tải tệp đính kèm thử nghiệm và xác minh quyền truy cập của chủ bài.
- [ ] Cấu hình môi trường lab; thử image không hợp lệ để xem lỗi.
- [ ] Trước khi chạy thử và xác minh flag, nút Gửi duyệt bị khóa hoặc API từ chối.
- [ ] Chạy thử lab, mở terminal, nộp sai rồi nộp đúng flag; trạng thái kiểm thử đạt yêu cầu.
- [ ] Dừng phiên chạy thử và gửi bài đi duyệt; bài chuyển sang trạng thái chờ duyệt trong Creator Studio và hàng đợi Admin.
- [ ] Sau quyết định của Admin, Creator thấy bài được duyệt, yêu cầu sửa hoặc từ chối đúng trạng thái.
- [ ] Creator không thể sửa bài của Creator khác hay duyệt bài của chính mình.

## Org Admin — US-08.03

- [ ] Org Admin thấy và mở được `/org/analytics`; Student/Creator/Instructor không xem được dữ liệu tổ chức.
- [ ] Chọn tổ chức và nhóm; số thành viên, ma trận 8 kỹ năng và điểm trung bình khớp dữ liệu thử nghiệm.
- [ ] Nhóm chưa có hoạt động hiển thị trạng thái trống và điểm 0/100, không lỗi giao diện.
- [ ] Xem ưu tiên đào tạo và đổi phạm vi nhóm; dữ liệu cập nhật đúng.
- [ ] Xuất CSV và PDF; tệp tải về khớp phạm vi và số liệu đang xem.
- [ ] Org Admin của tổ chức A không xem được thành viên hoặc báo cáo tổ chức B (giao diện và API).
- [ ] Nếu dùng công cụ quản lý tổ chức, tạo nhóm, gán thành viên và chuyển nhóm trên dữ liệu thử; báo cáo phản ánh thay đổi.

## Instructor

- [ ] Đăng nhập Instructor và xác minh các luồng học chung dùng được.
- [ ] Instructor không có quyền Admin CMS, duyệt quyền Creator, hàng đợi duyệt hay báo cáo tổ chức nếu chưa được cấp vai trò tương ứng.
- [ ] Đối chiếu quyền Creator Studio của Instructor với chính sách RBAC hiện hành; ghi rõ kết quả trước khi đánh dấu.

## Ghi nhận

Các ghi nhận dưới đây dùng tên ngắn của **dòng test tương ứng** ở phía trên. `[x]` nghĩa là đủ bằng chứng cho cả dòng; `[ ]` nghĩa là còn bước chưa xác minh, kể cả khi một phần đã đạt. Tất cả dữ liệu đều thuộc môi trường thử nghiệm.

### Khách chưa đăng nhập

- **[x] Danh mục, chi tiết lộ trình và phòng:** thấy `guest-e2e-path`; mở `guest-e2e-room` được yêu cầu đăng nhập.
- **[x] Hồ sơ công khai/riêng tư:** `arena_retest_student` không lộ email; `arena_retest_student2` hiển thị “Hồ sơ riêng tư”.
- **[ ] Chứng chỉ và `/verify`:** khách mở được `/verify`, mã sai trả “Không tìm thấy chứng chỉ”. Chưa có mã chứng chỉ hợp lệ để thử nhánh xác minh thành công.
- **[x] Chặn URL theo vai trò:** cả năm URL trong dòng test đều chặn khách trong browser Codex.

### Admin nền tảng — US-01.04

- **[x] Student gửi yêu cầu:** browser thấy đơn của Student trong `/admin/roles` với hồ sơ và trạng thái chờ duyệt; Student có thể nộp lại sau khi bị từ chối.
- **[x] Duyệt yêu cầu:** ngày 13/12/2026, Admin duyệt `arena_retest_student3` trên DB `cf_admin_e2e_20261213`; tab Đã duyệt có tài khoản này. Sau khi đăng nhập lại, tài khoản mở được Creator Studio.
- **[x] Từ chối yêu cầu:** Admin nhập lý do; Student thấy lý do và có thể gửi đơn mới.
- **[x] Lọc, tải lại, phân trang và chống trùng:** 22 đơn phân trang thử; browser hiển thị 20/23 đơn chờ ở trang 1, 3/23 ở trang 2, Tất cả 24 đơn và Đã duyệt đúng `arena_retest_student3`. Trang trước/sau và Tải lại hoạt động. Bộ lọc Đã từ chối trống đúng dữ liệu hiện tại; lượt trước đã thấy danh sách từ chối có dữ liệu. Student có đơn chờ không thấy nút gửi trùng; API trả 409 cho đơn chờ trùng và 400 khi xử lý lại đơn đã duyệt.
- **[x] Chặn quyền và audit:** browser chặn Student `novice_hacker`, Creator `arena_retest_student3`, Instructor `admin_e2e_instructor` tại `/admin/roles`. API GET danh sách và POST duyệt trả 403 cho cả ba vai trò; `roles.api.test.ts` đạt 13/13, typecheck đạt. Audit log có `ADMIN_ROLE_CHANGE`: `cyber_admin` duyệt `arena_retest_student3`, role `student` → `creator`.

### Admin nền tảng — CMS và hàng đợi duyệt, US-08.01/08.02

- **[x] Danh sách và bộ lọc CMS:** browser xem năm loại nội dung và lọc theo trạng thái.
- **[x] Tạo, lưu, tải lại và sửa bản nháp:** tạo lộ trình `admin-e2e-security-basics`, module, phòng `admin-e2e-http-access-review`, task và câu hỏi; nội dung vẫn còn sau khi tải lại và sửa.
- **[x] Cấu hình lab và validation:** ngày 13/12/2026, tạo lộ trình/module riêng và phòng `admin-e2e-lab-validation-20261213` qua browser; lưu Docker image, nội dung MDX, task, câu hỏi và static flag. Image trống hoặc sai định dạng bị form chặn; image đúng định dạng nhưng không có trên host báo “Docker image chưa có trên orchestrator host”. Image thử `cyberforce/admin-e2e-lab:1.0` được orchestrator chấp nhận và phòng xuất bản. Creator dùng cùng image để chạy máy thử thật, nộp cờ sai bị từ chối và cờ đúng đạt 1/1. Các lộ trình seed cũ không có bản ghi `modules`, nên không chọn được module để tạo phòng từ đó.
- **[x] Xuất bản và Student mở nội dung:** xuất bản lộ trình, module, phòng ở lượt thử trước; Student thấy và mở được phòng.
- **[x] Draft/Published/Archived:** ngày 13/12/2026, tạo nháp `admin-e2e-status-flow-20261213`, xuất bản và thấy trong danh mục, rồi lưu trữ; Student `novice_hacker` không còn thấy lộ trình.
- **[x] Xóa nội dung thử:** tạo nháp `admin-e2e-delete-only-20261213`, xóa bằng nút “Xóa nháp” và xác nhận trong browser; danh sách CMS trở về 5 lộ trình, không còn bản nháp này.
- **[x] Xem hàng đợi:** Admin thấy bài Creator thử, task và câu hỏi.
- **[x] Duyệt bài Creator:** Creator `arena_retest_student3` tạo `creator-e2e-approval-20261213`, chạy máy thử, xác minh cờ 1/1, dừng máy và gửi duyệt. Admin thấy bài, nội dung, image và bằng chứng trong hàng đợi; bấm “Duyệt & xuất bản”, hàng đợi trống. Student `novice_hacker` mở được phòng đã xuất bản và thấy bài học cùng câu hỏi.
- **[x] Yêu cầu sửa/từ chối:** Admin yêu cầu sửa kèm nhận xét; Creator thấy trạng thái và nhận xét tương ứng.
- **[x] Chặn Student/Creator:** browser chặn Student `novice_hacker` và Creator `arena_retest_student3` ở cả `/admin/cms` và `/admin/cms/queue`. API GET CMS/hàng đợi, POST tạo lộ trình và POST duyệt trả 403 cho cả hai vai trò; `creator.api.test.ts` đạt 3/3 trên DB cô lập, typecheck API đạt.

Dữ liệu CMS `admin-e2e-security-basics` và bài Creator thử thuộc DB cô lập của lượt trước, hiện đã dừng. `admin-e2e-status-flow-20261213`, `admin-e2e-lab-validation-20261213`, `creator-e2e-approval-20261213` và dữ liệu test xóa thuộc DB E2E mới `cf_admin_e2e_20261213`. Orchestrator và image `cyberforce/admin-e2e-lab:1.0` được khởi động tạm để hoàn tất browser E2E; browser hiện mở phòng Creator đã duyệt dưới tài khoản Student.

### Creator, Org Admin và Instructor

- Các dòng test trong ba nhóm này vẫn `[ ]` vì chưa hoàn tất browser E2E. Việc Creator mở được Studio ở test duyệt quyền Admin và Instructor bị chặn ở `/admin/roles` chỉ là **một phần** của các dòng test tương ứng.

### Quy ước và liên kết

- Nếu flow/story rộng hơn giao diện hiện tại, ghi kết quả thực tế; không đánh dấu đạt chỉ vì có route hoặc API.
- Checklist học viên: [STUDENT-E2E-CHECKLIST.md](STUDENT-E2E-CHECKLIST.md).
