# CyberForce — bộ prompt Stitch từ nền tảng đến màn hình

Tài liệu dùng để **thiết kế và review UI**, không mô tả tính năng đã deploy. Đọc cùng [DESIGN.md](../../../DESIGN.md), [FOUNDATION.md](FOUNDATION.md), [35 wireframe](README.md) và [user flow](../../06-user-flow/). Bộ prompt ngắn trước đây nằm ở [STITCH.md](STITCH.md). Màu, typography và component trong DESIGN.md là nguồn chuẩn; các wireframe cũ ngoài thư mục `modern-minimal` chỉ dùng để đối chiếu nghiệp vụ.

## 0. Cách sử dụng và thứ tự review

1. Tạo **một dự án Stitch** cho CyberForce. Đưa `DESIGN.md` và `FOUNDATION.md` vào context nếu Stitch cho phép. Nếu chỉ có ô nhập, dán **P00** đầu tiên. P00 phải tạo **đúng một board nền tảng**, không phải bộ màn hình sản phẩm. Nếu Stitch vẫn tạo màn hình, giữ chúng làm phương án khám phá, chưa duyệt và dùng prompt sửa ngay dưới đây.
2. Với **P00A**, thêm [README.md](README.md) của bộ wireframe để Stitch thấy danh mục 35 ID; giữ `DESIGN.md` và `FOUNDATION.md` trong context. Dùng **P00A → P01 → P01A–P01F** để duyệt phạm vi, quyền, nội dung, điều hướng, hành trình và wireframe thô. Khi làm P01A–P01E, thêm đúng file user flow của nhóm tương ứng trong `docs/06-user-flow/`. Sau đó tạo **P02–P10** để chốt nền trực quan và component. Review các mẫu này trước khi tạo hàng loạt màn hình. Chỉnh component trên cùng dự án để giữ tính nhất quán.
3. Tạo màn hình theo từng luồng bằng cách dán **P00 + prompt màn hình** (nếu Stitch không giữ context); trong một dự án còn context, chỉ cần prompt màn hình và dẫn chiếu bộ component đã chốt. Mỗi ID là **một đơn vị thiết kế**, có thể gồm trang, panel hoặc dialog, không mặc định là route mới.
4. Với màn hình quan trọng, dùng **P90–P94** tạo trạng thái bổ sung; yêu cầu Stitch giữ bố cục và component của màn hình gốc. Không gom mọi trạng thái vào một frame nhỏ khó đọc.
5. Review theo thứ tự `HOME-02 → LEARN-02 → LEARN-04 → LAB-01`, sau đó identity, VPN, CTF, exam, progress, CMS/Creator và tổ chức. Chỉ chuyển nhóm khi mẫu component dùng chung đã ổn.
6. Tên frame: `ID — trạng thái — Light/Dark — 1440`. Ví dụ `LEARN-04 — Nộp sai — Light — 1440`. Thêm chữ **Concept** vào frame nếu màn hình/khả năng tương ứng chưa tồn tại trong sản phẩm.

**Hiện trạng đối chiếu với source ngày 21/11/2026:** web đã có các route `/`, `/login`, `/register`, `/auth/callback`, `/user/[username]`, `/admin/roles`, `/paths`, `/paths/[slug]`, `/rooms/[slug]`, `/access/vpn`, `/arena`, `/arena/[slug]`, `/exams`, `/exams/[slug]`, `/exams/[slug]/session`, `/exams/[slug]/results`, `/verify`, `/verify/[code]`, `/admin/cms`, `/admin/cms/queue`, `/admin/cms/[kind]/[id]`, `/creator`, `/creator/rooms/[id]` và `/org/analytics`. `/dashboard` và `/rooms` là **concept** trong bộ wireframe; KotH lobby/live và thao tác giao lộ trình từ insight cũng cần đánh dấu **Concept** nếu chưa có luồng runtime tương ứng. [IMPLEMENTATION-STATUS.md](IMPLEMENTATION-STATUS.md) phản ánh mốc 13/10/2026, không dùng để kết luận hiện trạng mới. Sự tồn tại của route không tự xác nhận mọi trạng thái hoặc hành vi đã chạy.

Prompt dùng ví dụ dữ liệu **chỉ để đánh giá bố cục**. Gắn `Dữ liệu minh họa` trong frame; không tạo số người dùng, chứng chỉ, điểm, IP, thời gian hoặc trạng thái kết nối rồi trình bày như dữ liệu thật. Với hành vi đang hoãn như KotH auto-heal và anti-sabotage, thiết kế trạng thái theo wireframe nhưng đánh dấu **Concept**.

**Nếu P00 tạo nhiều màn hình:** gửi prompt sửa trong cùng dự án trước khi tiếp tục. Các màn hình đó là phương án khám phá, không dùng làm chuẩn component hoặc bằng chứng chức năng.

```text
Giữ bốn màn hình vừa tạo làm bản khám phá, chưa phê duyệt. Bây giờ tạo ĐÚNG MỘT frame mới tên “CyberForce UI Foundations — 1440”. Đây là bảng nền tảng thiết kế, không phải trang của ứng dụng. Chỉ trình bày swatch màu có tên token, thang chữ Inter/JetBrains Mono, spacing và radius, mẫu navbar khách/học viên, nút primary/secondary, input, tab, bảng, dialog xác nhận, trạng thái lỗi/loading và phiên bản light/dark. Dùng DESIGN.md và FOUNDATION.md đã cung cấp. Không tạo thêm dashboard, danh mục lab, phòng lab, đấu trường hoặc màn hình chức năng khác. Không dùng dữ liệu người dùng, IP, điểm hay thông số giả. Giữ bố cục thoáng để có thể duyệt từng component.
```

## I. Định nghĩa nền và component tái sử dụng

### P00 — Brief dự án và board nền tảng

```text
Thiết kế giao diện web desktop tiếng Việt cho CyberForce, nền tảng học an ninh mạng qua lộ trình, phòng học, lab, CTF/KotH, kỳ thi thực hành, chứng chỉ, Creator Studio và quản trị tổ chức. Dùng Modern Minimal — Navy & Electric Lime theo DESIGN.md, không dùng phong cách Neo-Brutalism hoặc Tactical HUD cũ. Canvas chính 1440×900, light mode mặc định; tạo dark mode như biến thể cùng cấu trúc khi được yêu cầu. Nền light #F9F9FB, surface #FFFFFF, chữ #182031, navy #212C42; CTA lime #A3EA2A với chữ #151C2B; link/focus light #1550F5. Dark: nền #151C2B, surface #182031, chữ #F9F9FB, focus lime. Inter cho giao diện, JetBrains Mono chỉ cho code, terminal, IP và flag. Spacing 4/8/16/24/32/48/64 px; control bo 4 px, panel 8 px, viền 1 px nhẹ; nút và vùng chạm tối thiểu 44×44 px.

Ưu tiên thứ tự đọc: điều hướng → tiêu đề/ngữ cảnh → cảnh báo ảnh hưởng tác vụ → nội dung đang làm → dữ liệu tham khảo. Mỗi vùng tác vụ có một hành động chính rõ. Dùng bảng/danh sách khi cần so sánh, panel chỉ để nhóm nội dung thực sự; không bọc từng dòng thành card. Điều hướng thay đổi theo vai trò khách, học viên, Creator, Admin và quản lý tổ chức; phòng học, trận và kỳ thi dùng thanh ngữ cảnh gọn. Tất cả trạng thái phải có nhãn chữ, không chỉ màu. Form có label luôn hiện, lỗi gần trường, focus rõ và phản hồi tại chỗ. Không dùng emoji, gradient trang trí, glow, bóng offset, pill/badge trang trí, fake terminal, số liệu giả không gắn nhãn, confetti, trophy 3D hoặc thông điệp marketing vô căn cứ. Không hiện đáp án/cờ đúng, secret, dữ liệu riêng tư hoặc quyền chưa được server xác nhận. Nếu cần ví dụ để căn bố cục, ghi rõ Dữ liệu minh họa trên frame.

Đầu ra của prompt này là ĐÚNG MỘT frame “CyberForce UI Foundations — 1440”: bảng nền tảng gồm swatch token, thang chữ, nhịp spacing/radius và một vài mẫu component cơ bản ở light/dark. Đây không phải dashboard hay trang chức năng. Không tạo danh mục lab, phòng thực hành, CTF/KotH, kỳ thi hoặc bất kỳ màn hình sản phẩm nào ở bước P00. Các màn hình đó sẽ được thiết kế sau khi duyệt phạm vi, luồng và component.
```

### P00A — Ma trận vai trò, nội dung và trạng thái

```text
Trước khi vẽ giao diện, từ brief P00 và README Modern Minimal đính kèm, tạo một board kiểm kê: vai trò Khách/Học viên/Creator/Admin/Quản lý tổ chức; mục tiêu chính mỗi vai trò; các nhóm màn hình và ID; dữ liệu cần hiển thị; hành động; trạng thái loading/empty/error/no-access; nội dung nhạy cảm không được công khai. Hiện trạng đã đối chiếu source: `/dashboard` và danh mục `/rooms` chưa có route; phòng chờ/trận KotH và hành động giao lộ trình từ insight chưa có luồng runtime đầy đủ, nên gắn Concept. Các route còn lại trong bộ 35 ID cần được đối chiếu từng luồng, không suy ra route tồn tại là mọi hành vi đã chạy. Gắn nhãn Đã có route hoặc Concept ở từng mục. Đầu ra là bảng review phạm vi, chưa tạo trang đẹp hoặc thêm tính năng.
```

### P01 — Sơ đồ điều hướng và khung trang

```text
Tạo một board kiến trúc thông tin và các shell giao diện CyberForce, dùng P00. Thể hiện menu khách: Lộ trình, Thực hành, Thi đấu, Chứng chỉ, Đăng nhập; menu học viên: Học tập, Thực hành, Thi đấu, Chứng chỉ và tài khoản; Creator/Admin/quản lý tổ chức chỉ có mục tương ứng khi được cấp quyền. Thể hiện shell trang thường, shell phòng lab, shell trận và shell kỳ thi với lối quay lại rõ, tiêu đề, cảnh báo và vùng thao tác. Không đưa EXP, streak, VPN thành ba nhãn thường trực trong navbar. Gắn nhãn Concept cho dashboard và danh mục phòng vì chưa có route. Output là sơ đồ điều hướng và 4 shell riêng, chưa thiết kế màn hình chi tiết.
```

### P01A — Hành trình tài khoản và học tập

```text
Tạo flow board CyberForce theo P00: khách vào HOME-01 → ID-02/ID-01 → HOME-02 Concept hoặc LEARN-01 → LEARN-02 → LEARN-04 → nộp câu hỏi → PROGRESS-01. Vẽ các nhánh chưa đủ điều kiện, tài khoản bị giới hạn, phòng bị khóa, nộp sai, hết phiên và hoàn thành. Mỗi bước ghi hành động, dữ liệu server cần có và màn hình ID tương ứng. Đánh dấu nơi cần quay lại mà không mất bản nháp; không phát minh onboarding bắt buộc.
```

### P01B — Hành trình lab và VPN

```text
Tạo flow board trong phòng thực hành: LEARN-04 → LAB-01 khởi chạy máy → LAB-02 dùng Terminal/AttackBox → VPN-01 cấp cấu hình khi cần máy cá nhân → VPN-02 chẩn đoán → quay lại câu hỏi. Vẽ nhánh máy đang chạy ở phòng khác, khởi tạo lỗi, gia hạn, ân hạn, thu hồi, mất kết nối và reconnect cùng phiên. Ghi rõ dữ liệu phiên/IP/timer do server cấp; không tự reset máy khi đổi tab hay reload. Đầu ra là sơ đồ luồng, chưa phải mockup trang.
```

### P01C — Hành trình thi đấu, thi và chứng chỉ

```text
Tạo flow board cho hai nhóm: CTF-01 → CTF-04 → CTF-05, với nhánh freeze bảng xếp hạng; EXAM-01 → EXAM-02 → EXAM-03 → EXAM-04, với nhánh chưa đủ điều kiện, hết giờ, đang chấm, PDF chưa sẵn sàng và chứng chỉ bị thu hồi. Tách KotH lobby/live CTF-02/03 thành Concept và ghi rõ auto-heal/anti-sabotage còn hoãn. Mỗi bước nêu quyết định và hành động tiếp theo, không dùng kết quả do client tự suy ra.
```

### P01D — Hành trình Creator và Admin

```text
Tạo flow board: ID-06 xin quyền → ID-07 admin xét duyệt → MANAGE-03 Creator soạn bài → MANAGE-04 chạy thử → MANAGE-05 admin duyệt → MANAGE-01/02 quản trị nội dung đã xuất bản. Nhánh bắt buộc: bị từ chối quyền, sửa bài làm mất hiệu lực bằng chứng test, cờ chưa đạt, reviewer yêu cầu chỉnh sửa, xung đột phiên bản và lỗi xuất bản. Ghi rõ vai trò được xem từng bước và nơi cần xác nhận hành động có hậu quả. Không trộn duyệt vai trò với duyệt bài.
```

### P01E — Hành trình phân tích tổ chức

```text
Tạo flow board: quản lý tổ chức vào MANAGE-06 → chọn đúng tổ chức/nhóm → đọc độ phủ hoạt động và ma trận → MANAGE-07 xem insight/benchmark → xuất báo cáo trong phạm vi quyền. Nhánh nhóm chưa có thành viên, thành viên chưa hoạt động, kỹ năng chưa có nội dung xuất bản và đổi tổ chức phải xóa dữ liệu cũ khỏi view. Luồng giao lộ trình từ insight là Concept; tách nó khỏi các hành động đã chạy. Theo CF-803 đã duyệt, thành viên chưa học vẫn có điểm thành thạo 0/100; phân biệt trường hợp đó với thiếu nguồn để tính. EXP cá nhân khác proficiency 0–100.
```

### P01F — Wireframe thô cho mẫu đại diện

```text
Từ các flow P01A–P01E và wireframe Modern Minimal, tạo các khung xám low fidelity cho HOME-02, LEARN-02, LEARN-04, LAB-01, CTF-04, EXAM-02 và MANAGE-03. Chỉ thể hiện vùng thông tin, thứ tự đọc, vị trí hành động chính, điều hướng và vùng cảnh báo; không dùng màu thương hiệu, ảnh, bóng đổ hoặc minh họa trang trí ở bước này. Ghi chú vì sao thông tin quan trọng nằm ở vị trí đó. Tạo hai kiểu LEARN-04: phòng lý thuyết một vùng và phòng thực hành hai vùng. Review bố cục và hành trình trước khi áp token P02 và component P03–P09.
```

### P02 — Token và nhịp bố cục

```text
Tạo style board theo P00 và DESIGN.md: swatch màu light/dark có tên token và mã hex; thang chữ Inter display 48, heading 32/24/20, body 18/16/14, label 14/12; JetBrains Mono 14 cho kỹ thuật; spacing 4/8/16/24/32/48/64; control radius 4, panel radius 8; border/focus/disabled/semantic status. Minh họa container trang 1280 px, auth 440 px, workspace tối đa 1600 px, hàng có gutter 32 px ở desktop. Cho thấy CTA lime với chữ navy, link blue ở light và link sáng có underline ở dark. Không tự tạo token màu mới; nếu thiếu token, ghi chú cần review thay vì đoán.
```

### P03 — Nút, link và điều khiển cơ bản

```text
Tạo component sheet dùng chung theo P00: primary, secondary, destructive, text link, icon button, theme toggle, copy button và tab. Với mỗi loại hiển thị default, hover, focus keyboard, active, disabled, loading; nhãn tiếng Việt thật và kích thước thao tác tối thiểu 44×44 px. Primary dùng lime có chữ navy; chỉ một primary nổi bật trong một vùng tác vụ. Link luôn nhận ra được ngoài màu. Tab đang chọn dùng underline/nét viền; tab hỗ trợ focus độc lập với selection. Không dùng pill hoặc chuyển động nhấc card.
```

### P04 — Form và xác thực

```text
Tạo component sheet form theo P00: field text/email/password/flag, textarea, select, checkbox, switch, tìm kiếm, bộ lọc và nút gửi. Mỗi trường có label luôn hiện, mô tả, placeholder phụ, giá trị, lỗi tại trường, disabled, focus và trạng thái đang gửi. Mẫu mật khẩu có nút Hiện/Ẩn; mẫu flag không tiết lộ đáp án. Trình bày form auth tối đa 440 px và form quản trị nhiều nhóm trường. Khi lỗi ghi, giữ dữ liệu người dùng; lỗi toàn form xuất hiện cạnh hành động. Tạo light và dark cùng bố cục.
```

### P05 — Điều hướng, bảng và danh sách

```text
Tạo bộ component điều hướng và dữ liệu theo P00: navbar khách/học viên, menu tài khoản theo quyền, sidebar quản trị 220 px, breadcrumb, bảng có header/sort/filter/pagination, dòng danh sách lộ trình, hàng trạng thái và empty state. Bảng có tiêu đề cột, số căn phải dạng tabular, hành động đặt gần đối tượng; không biến mỗi hàng thành card trên desktop. Hiển thị phân biệt chưa có dữ liệu, không khớp bộ lọc và lỗi tải. Bảng dữ liệu riêng tư không được lộ trong khung loading khi chưa xác minh quyền.
```

### P06 — Dialog, thông báo và xác nhận

```text
Tạo component sheet theo P00 cho dialog xác nhận, cảnh báo tại chỗ, lỗi form, banner mất mạng, skeleton, toast phụ và trạng thái 403/404. Dialog chỉ cho hành động có hậu quả: mở gợi ý mất điểm, dừng/reset máy, tạo lại VPN, bắt đầu/kết thúc thi, bỏ nháp, đổi quyền, duyệt hoặc lưu trữ nội dung. Mỗi dialog nêu đối tượng, hậu quả, Hủy và nút hành động có tên cụ thể; focus ban đầu ở lựa chọn an toàn. Không dùng modal chúc mừng. Trạng thái thành công quan trọng nằm cạnh đối tượng, không chỉ trong toast.
```

### P07 — Component học tập và lab

```text
Tạo component sheet theo P00 cho path row, module tree, room row, task accordion, form câu hỏi/cờ, hint có chi phí EXP, thanh máy lab, IP copy, lease timer, trạng thái VPN, tab Terminal/AttackBox và vùng reconnect. Task accordion cho mở nhiều mục; đóng không xóa nháp. Phòng lý thuyết là một vùng, phòng thực hành dùng bài học 45% và lab 55%, hai vùng cuộn độc lập, divider có thể điều chỉnh. Thanh IP/timer/cảnh báo luôn nằm ngoài tab dưới 1024 px. Terminal dùng nền dark-surface-deep, không giả lệnh chạy hoặc IP thực.
```

### P08 — Component thi đấu, thi và tiến độ

```text
Tạo component sheet theo P00 cho challenge row, bảng điểm CTF, trạng thái freeze, KotH tick/SLA, đồng hồ thi theo server, câu hỏi thi, kết quả đạt/chưa đạt, trạng thái chứng chỉ, rank/EXP/streak, lịch hoạt động, radar tám kỹ năng và bảng số thay thế. Dùng văn bản và con số làm thông tin chính; biểu đồ có chú giải và dữ liệu số, không chỉ màu. Dữ liệu ví dụ phải có nhãn Dữ liệu minh họa. Không cộng điểm KotH bằng đồng hồ trên client, không hiện thứ hạng khi freeze, không dùng podium/trophy trang trí. KotH auto-heal/anti-sabotage là Concept.
```

### P09 — Component CMS, Creator và phân tích tổ chức

```text
Tạo component sheet theo P00 cho trạng thái draft/published/archived, editor tree, form cấu hình bài/phòng, Markdown/MDX editor và preview hai vùng, checklist dry-run, hàng đợi review, ma trận kỹ năng tám trục, chú giải 0–100 và panel insight. Preview học viên không hiện cờ/đáp án đúng. Thành viên chưa hoạt động hiển thị 0/100 theo CF-803 đã duyệt; trường hợp kỹ năng chưa có nội dung xuất bản hoặc lỗi nguồn phải có lời giải thích riêng. Hiển thị số người có hoạt động, nguồn benchmark và thời điểm cập nhật. Hành động gửi duyệt, phê duyệt, xuất báo cáo và giao lộ trình phải có trạng thái đang xử lý/lỗi. Giao lộ trình từ insight là Concept nếu chưa có runtime tương ứng.
```

### P10 — Kiểm tra thư viện trước khi tạo màn hình

```text
Review toàn bộ component P02–P09 trong cùng một board, đối chiếu P00 và DESIGN.md. Chỉ ra component trùng chức năng, tên gọi không thống nhất, màu sai token, control dưới 44 px, thiếu focus/disabled/error, bảng khó so sánh, nhãn trạng thái chỉ dựa vào màu và component không hợp dark mode. Đề xuất bản chỉnh sửa cụ thể trong chính thư viện; không tạo mẫu phong cách mới. Xuất một component inventory với tên, mục đích, biến thể, trạng thái và màn hình sử dụng.
```

## II. Prompt màn hình theo hành trình

Mỗi prompt dưới đây dùng sau P00 và bộ component đã chốt. Với panel hoặc dialog, yêu cầu Stitch hiển thị nó trong ngữ cảnh màn hình chủ để review kích thước và vị trí. Tất cả màn hình cần có bản light mặc định; chọn bản dark cho mỗi mẫu quan trọng và dùng P90–P94 để tạo trạng thái bổ sung. Liên kết dưới tiêu đề dẫn tới wireframe chi tiết.

### A. Vào sản phẩm và tài khoản

#### HOME-01 — Trang chủ công khai · [wireframe](00-entry.md#home-01)

```text
Tạo một frame HOME-01 cho trang chủ `/`, khách chưa đăng nhập. Navbar khách, hero navy có thông điệp cụ thể “Học an ninh mạng qua thực hành”, mô tả ngắn về bài học và lab trên trình duyệt, primary “Bắt đầu học”, secondary “Xem lộ trình”. Sau hero là lộ trình đã xuất bản trên nền sáng, ba bước Chọn bài → Thực hành → Hoàn thành task, lối tra cứu chứng chỉ và footer gọn. Dùng nội dung minh họa có nhãn, không thêm số học viên/đối tác/chứng chỉ giả, terminal giả hay nhân vật 3D. Tạo biến thể chưa có lộ trình nổi bật nhưng CTA danh mục vẫn hoạt động về mặt thiết kế.
```

#### HOME-02 — Tổng quan học viên **Concept** · [wireframe](00-entry.md#home-02)

```text
Tạo frame HOME-02 Concept cho `/dashboard`, học viên đã đăng nhập. Thứ tự ưu tiên: cảnh báo lab đang chạy hoặc sắp hết giờ nếu có; bài đang làm và nút “Tiếp tục học”; bốn panel riêng “Lộ trình của bạn”, “Thành tích gần đây”, “Tiến độ cá nhân”, “Năng lực đã tích lũy”. Panel có nền surface, viền nhẹ, tiêu đề trong panel; dữ liệu bên trong là danh sách chứ không lồng card từng dòng. Radar nhỏ phải có bảng EXP tám kỹ năng hoặc liên kết chi tiết. Tạo frame riêng cho người học mới: không có lab, không có số liệu giả, CTA “Khám phá lộ trình”.
```

#### ID-01 — Đăng nhập · [wireframe](01-identity.md#id-01)

```text
Tạo frame ID-01 `/login` với form căn giữa tối đa 440 px, logo và theme toggle nhỏ. Thứ tự: tiêu đề Đăng nhập, Google, GitHub, dấu phân cách, Email, Mật khẩu với Hiện/Ẩn, thông báo xác thực gần form, nút Đăng nhập và liên kết Đăng ký. Label luôn hiện, autocomplete hợp lý, không có minh họa lab hoặc số liệu marketing. Tạo thêm trạng thái nhập sai và bị giới hạn thử lại; thông báo chung không xác nhận email có tồn tại, đồng hồ khóa chỉ theo phản hồi server.
```

#### ID-02 — Đăng ký · [wireframe](01-identity.md#id-02)

```text
Tạo frame ID-02 `/register` theo cùng auth shell ID-01. Form tối đa 440 px gồm Google/GitHub, tên người dùng, email, mật khẩu có Hiện/Ẩn, yêu cầu mật khẩu bằng chữ và nút Tạo tài khoản. Lỗi dưới đúng trường, lỗi toàn form phía trên nút gửi; có liên kết Đăng nhập. Tạo biến thể trường chưa hợp lệ và đang tạo tài khoản, giữ giá trị không nhạy cảm. Không thêm onboarding bắt buộc hoặc tự hiển thị EXP/role trước xác nhận server.
```

#### ID-03 — OAuth và liên kết tài khoản · [wireframe](01-identity.md#id-03)

```text
Tạo hai frame cùng mẫu ID-03: `/auth/callback` đang xác minh và dialog liên kết tài khoản khi email trùng. Callback chỉ có logo, trạng thái đang xử lý, kết quả hoặc đường thử lại; không phải trang marketing. Dialog giải thích cần xác thực tài khoản hiện có rồi mới liên kết Google/GitHub; có nút xác thực, Liên kết và Hủy với phản hồi lỗi tại chỗ. Không tự gộp tài khoản, không hứa OTP nếu chưa xác minh dịch vụ, không lộ token hoặc email ngoài quyền.
```

#### ID-04 — Hồ sơ · [wireframe](01-identity.md#id-04)

```text
Tạo frame ID-04 `/user/[username]` với ảnh đại diện, tên/@username, giới thiệu, nút sao chép liên kết, cấp bậc, EXP, streak và chứng chỉ có đường xác thực. Năng lực là radar tám trục kèm bảng EXP tuyệt đối; thành tích là danh sách tên, điều kiện, ngày đạt, không phải badge trang trí. Nút Chỉnh sửa chỉ cho chủ hồ sơ. Tạo biến thể hồ sơ mới chưa có chứng chỉ/kỹ năng và hồ sơ riêng tư nhìn từ khách: không hiển thị dữ liệu cá nhân cũ trong nền, có lời giải thích phù hợp.
```

#### ID-05 — Chỉnh hồ sơ và quyền riêng tư · [wireframe](01-identity.md#id-05)

```text
Tạo dialog ID-05 trong ngữ cảnh ID-04, tối đa 640 px. Các nhóm: ảnh đại diện, tên, giới thiệu, lựa chọn Hồ sơ công khai có diễn giải rõ người khác sẽ thấy gì; cuối dialog là Hủy và Lưu thay đổi. Hiển thị trạng thái chưa lưu, đang lưu, lỗi giữ bản nháp và đã lưu theo phản hồi server. Khi đóng với nội dung chưa lưu, tạo dialog xác nhận tiếp tục sửa hoặc bỏ thay đổi. Không đổi trạng thái công khai trong UI trước khi server xác nhận.
```

#### ID-06 — Đăng ký Creator · [wireframe](01-identity.md#id-06)

```text
Tạo dialog ID-06 từ menu tài khoản học viên: trách nhiệm Creator, thông tin kinh nghiệm/minh chứng mà biểu mẫu hỗ trợ, nút Gửi yêu cầu và Hủy. Cùng component, thể hiện trạng thái chưa gửi, chờ duyệt có ngày gửi, bị từ chối có lý do được phép xem, và đã duyệt có lối vào Creator Studio. Khi lỗi gửi, giữ nội dung. Không cho gửi trùng, không hiện quyền Creator trước khi được xác nhận.
```

#### ID-07 — Xét duyệt Creator và vai trò · [wireframe](01-identity.md#id-07)

```text
Tạo frame ID-07 `/admin/roles` chỉ dành cho Admin. Sidebar quản trị, tab Yêu cầu Creator/Người dùng, tìm kiếm, lọc trạng thái, bảng có phân trang và panel chi tiết bên phải: kinh nghiệm, minh chứng, vai trò hiện tại, ngày gửi, nhận xét. Có hành động Từ chối và Phê duyệt với dialog xác nhận đúng người/quyền; phản hồi chỉ sau khi server cập nhật. Tạo trạng thái hàng đợi rỗng và yêu cầu đã được admin khác xử lý, giữ lời nhận xét khi lỗi. Đây là xét duyệt quyền, khác hàng đợi duyệt nội dung MANAGE-05.
```

#### ID-08 — Không có quyền, không tìm thấy · [wireframe](01-identity.md#id-08)

```text
Tạo ba frame trạng thái dùng chung ID-08: cần đăng nhập, 403 không có quyền, và 404/tài nguyên riêng tư. Mỗi frame có tiêu đề ngắn, giải thích đủ dùng, đường về khu vực hợp lệ và nút Đăng nhập chỉ khi phù hợp. Không xác nhận sự tồn tại của tài nguyên riêng tư, không hiện dữ liệu cũ dưới lớp phủ, không dùng ngôn ngữ quân sự. Giữ cùng shell và typography với các trang khác.
```

### B. Học tập và thực hành

#### LEARN-01 — Danh mục lộ trình · [wireframe](02-learning.md#learn-01)

```text
Tạo frame LEARN-01 `/paths`: tiêu đề Lộ trình, ô tìm, lọc định hướng/trình độ, nút Xóa lọc, danh sách lộ trình đã xuất bản có tên, mô tả ngắn, trình độ, thời lượng ước tính nếu có, tiến độ x/y task bắt buộc và hành động Xem hoặc Tiếp tục. Ưu tiên một hàng/danh sách dễ so sánh thay vì card dày đặc. Hiển thị trạng thái đã đăng ký và nhóm đang học nếu có. Tạo frame không khớp bộ lọc với Xóa lọc; frame lỗi tải giữ bộ lọc và có Thử lại. Không tự tạo rating hoặc khóa học giả.
```

#### LEARN-02 — Chi tiết lộ trình · [wireframe](02-learning.md#learn-02)

```text
Tạo frame LEARN-02 `/paths/[slug]`: breadcrumb, tên/mô tả/trình độ, tiến độ x/y task bắt buộc, CTA Đăng ký hoặc Tiếp tục học theo trạng thái, danh sách module mở/thu gọn với các phòng và bài tiên quyết. Phòng khóa ghi lý do ngay ở hàng và liên kết bài cần hoàn thành; không dùng modal chỉ để báo khóa. Vùng điều kiện dự thi/chứng chỉ ở bên phải nếu có dữ liệu. Tạo biến thể đã hoàn thành và có nội dung mới, giải thích tiến độ thay đổi mà không xóa thành tích đã đạt.
```

#### LEARN-03 — Danh mục phòng **Concept** · [wireframe](02-learning.md#learn-03)

```text
Tạo frame LEARN-03 Concept cho `/rooms`: tên khu Thực hành, tìm phòng, lọc kỹ năng/độ khó/trạng thái, danh sách có tên phòng, kỹ năng, độ khó, x/y task và trạng thái có thể mở hay bị khóa kèm lý do. Có phân trang và CTA Mở phòng cho dòng hợp lệ. Tạo empty state khi lọc không ra kết quả và trường hợp phòng đã ngừng xuất bản. Đây là thiết kế điểm vào bổ sung, chưa có route `/rooms`; không trình bày như sản phẩm đang chạy.
```

#### LEARN-04 — Phòng học · [wireframe](02-learning.md#learn-04)

```text
Tạo hai frame LEARN-04 cho `/rooms/[slug]`: phòng lý thuyết một vùng nhiệm vụ toàn chiều rộng; phòng thực hành có thanh phiên máy trên cùng và hai vùng co giãn, bài học 45%/lab 55%, mỗi vùng cuộn độc lập. Trong vùng bài học, mỗi task là accordion gồm số thứ tự, tiêu đề, trạng thái, lý thuyết, câu hỏi, ô trả lời, Kiểm tra, Gợi ý và phản hồi tại câu; cho mở nhiều task, không mất nháp khi đóng. Vùng lab dùng component LAB-01/02 đã duyệt. Tạo biến thể nộp sai, khóa tạm sau nhiều lần sai và hoàn thành task mới; EXP/streak chỉ hiện từ server, ôn tập không nhận thưởng mới. Không dùng popup chúc mừng.
```

#### LAB-01 — Điều khiển phiên máy · [wireframe](03-lab.md#lab-01)

```text
Tạo frame LAB-01 là thanh máy và panel điều khiển trong phòng thực hành LEARN-04. Trên thanh luôn có trạng thái bằng chữ, IP được server cấp, nút Chép, thời gian thuê còn lại, số lượt gia hạn và đường mở điều khiển. Panel có Khởi chạy, Gia hạn, Khởi động lại, Dừng; dừng/reset phải xác nhận mất dữ liệu máy và giữ tiến độ học đã lưu. Tạo trạng thái chưa chạy, đang khởi tạo, đang chạy, xung đột với máy phòng khác, hết lượt gia hạn, ân hạn ba phút và đã thu hồi. Không vẽ tiến độ provisioning phần trăm hoặc IP minh họa như dữ liệu live.
```

#### LAB-02 — Terminal và AttackBox · [wireframe](03-lab.md#lab-02)

```text
Tạo frame LAB-02 trong vùng thực hành: toolbar chọn Web Terminal/AttackBox, clipboard, mở rộng/toàn màn hình, IP và thời gian từ LAB-01; viewport lớn riêng, lối trở lại câu hỏi. Terminal luôn nền navy sâu kể cả light mode; AttackBox là vùng desktop tương tác, không phải ảnh trang trí. Tạo biến thể đang kết nối, mất kết nối/reconnect cùng phiên, phiên hết hạn và clipboard bị trình duyệt chặn với ô sao chép thủ công. Không tự reset máy khi reconnect, không giả output terminal hoặc lệnh đã chạy.
```

### C. VPN và kết nối lab

#### VPN-01 — Cấu hình VPN · [wireframe](04-vpn.md#vpn-01)

```text
Tạo frame VPN-01 `/access/vpn` cho học viên: trạng thái kết nối bằng chữ kèm thời điểm cập nhật, địa chỉ VPN nếu đã được cấp, mục tiêu lab được phép truy cập, hướng dẫn cài WireGuard, hành động tải cấu hình cá nhân và tạo lại khóa. Tạo lại khóa phải có dialog nói khóa cũ bị thu hồi và kết nối hiện tại ngắt. Chỉ hiển thị kết nối thành công khi dữ liệu handshake/server xác nhận; phân biệt chưa tạo cấu hình, đã tải nhưng chưa kết nối, đang kết nối, mất kết nối. Không hiện private key trong ảnh thiết kế hoặc tự tô xanh trạng thái chỉ vì nút vừa được nhấn.
```

#### VPN-02 — Chẩn đoán VPN · [wireframe](04-vpn.md#vpn-02)

```text
Tạo panel VPN-02 trong VPN-01: các bước chẩn đoán có tên, kết quả và hướng xử lý tương ứng cho cấu hình, handshake, đường tới gateway, quyền tới target lab. Kết quả từng bước là Đang kiểm tra/Đạt/Chưa đạt/Không xác định bằng chữ, kèm thời điểm; không suy ra toàn bộ VPN thành công từ một bước. Lối mở hỗ trợ hoặc thử lại rõ ràng. Tạo biến thể target chưa chạy và dữ liệu kiểm tra quá cũ. Không công khai topology nội bộ hoặc thông tin của người khác.
```

### D. Thi đấu CTF và KotH

#### CTF-01 — Danh mục giải · [wireframe](05-competition.md#ctf-01)

```text
Tạo frame CTF-01 theo route hiện có `/arena`: tiêu đề Đấu trường CTF, danh sách giải có tên, mô tả ngắn, thời gian bắt đầu/kết thúc, trạng thái và CTA Xem giải đấu; phân biệt sắp diễn ra, đang mở, đã kết thúc theo dữ liệu server. Nếu mô tả sảnh KotH, tạo frame Concept riêng thay vì giả có route `/koth`. Quy tắc tham gia và điểm được đọc trước khi vào, không dùng số liệu/thứ hạng giả. Tạo trạng thái không có giải đã công bố và lỗi tải danh mục.
```

#### CTF-02 — Phòng chờ KotH **Concept** · [wireframe](05-competition.md#ctf-02)

```text
Tạo frame CTF-02 Concept cho phòng chờ KotH: tên trận, thời gian bắt đầu do server cung cấp, điều kiện tham gia, luật giữ King/tick/điểm, danh sách người tham gia và trạng thái sẵn sàng, thông tin cần kết nối lab. Có hành động Vào trận khi đủ điều kiện, đường rời phòng và giải thích nếu chưa đủ điều kiện. Tạo trạng thái chờ người chơi, đã đủ người và trận bị hủy. Không thể hiện countdown client như nguồn quyết định hoặc tuyên bố phòng chờ này đã triển khai.
```

#### CTF-03 — Trận KotH trực tiếp **Concept** · [wireframe](05-competition.md#ctf-03)

```text
Tạo frame CTF-03 Concept cho trận KotH đang diễn ra: thanh ngữ cảnh trận, mục tiêu lab và IP được phép, thời gian trận, King hiện tại, kết quả tick gần nhất, SLA dịch vụ, bảng điểm cập nhật từ server và cảnh báo quy tắc. Bố cục tập trung vào hành động và trạng thái, không thành HUD game. Tạo frame SLA failed: tick không cộng điểm, lý do và tình trạng khôi phục hiển thị riêng. Auto-heal và xử lý chống phá hoại chưa được triển khai theo CF-502/503, nên gắn nhãn Concept; không ghi hình phạt hoặc kết quả phục hồi như đã xảy ra.
```

#### CTF-04 — Thử thách Jeopardy · [wireframe](05-competition.md#ctf-04)

```text
Tạo frame CTF-04 cho `/arena/[slug]`: thông tin giải, thời gian, danh sách challenge có tên, mô tả, điểm cố định, trạng thái đã giải, ô nhập flag và nút Nộp; bảng xếp hạng cùng trạng thái đóng băng nếu server bật. Điểm giữ nguyên qua lượt giải; phá hòa theo thời điểm đạt tổng điểm, không tự giảm điểm theo số lượt. Phản hồi đúng/sai tại challenge, không lộ cờ đúng. Tạo biến thể bảng xếp hạng đang đóng băng: không tiết lộ hạng chưa công bố; mọi con số demo ghi Dữ liệu minh họa.
```

#### CTF-05 — Kết quả thi đấu · [wireframe](05-competition.md#ctf-05)

```text
Tạo frame CTF-05 kết quả sau khi giải kết thúc/công bố: kết quả cá nhân, tổng điểm, thời điểm đạt điểm để phá hòa, bảng xếp hạng chính thức, trạng thái công bố và liên kết xem thử thách. Nếu là KotH, nêu điểm từ các tick hợp lệ và SLA theo dữ liệu server. Tạo biến thể chưa công bố: chỉ hiển thị thông tin được phép, không hé thứ hạng đóng băng. Dùng bảng có header rõ, không podium, trophy 3D, confetti hay hiệu ứng chiến thắng.
```

### E. Kỳ thi và chứng chỉ

#### EXAM-01 — Danh mục và chi tiết kỳ thi · [wireframe](06-exams.md#exam-01)

```text
Tạo hai frame EXAM-01 dùng cùng component: `/exams` danh mục kỳ thi và `/exams/[slug]` chi tiết. Trình bày tên, lộ trình/điều kiện hoàn thành, thời lượng do admin cấu hình, ngưỡng đạt, quy chế, khả năng bắt đầu và lý do bị khóa. Trước bắt đầu cần xác nhận hậu quả mở phiên thi, họ tên dùng trên chứng chỉ và thời hạn. Tạo biến thể chưa đủ điều kiện, đủ điều kiện, đã có phiên và chưa đến lượt thi lại; thời điểm/điểm chỉ theo server, không tự hiển thị chứng chỉ.
```

#### EXAM-02 — Không gian làm bài · [wireframe](06-exams.md#exam-02)

```text
Tạo frame EXAM-02 `/exams/[slug]/session` với thanh tác vụ kỳ thi riêng: tên bài, thời gian còn lại từ server, trạng thái kết nối, tiến độ câu hỏi, danh sách câu, vùng thực hành được phép, nộp cờ và nút Kết thúc bài. Cảnh báo hết giờ/mất mạng ở ngoài tab. Không có gợi ý hoặc hành động đổi VPN trong phiên. Tạo biến thể 5 phút cuối, nộp bài đang xử lý và dialog xác nhận kết thúc có tên bài/số câu chưa làm; không tự suy ra kết quả từ đồng hồ client hoặc gửi lại khi chưa biết tác vụ trước đã thành công.
```

#### EXAM-03 — Kết quả và chứng chỉ · [wireframe](06-exams.md#exam-03)

```text
Tạo frame EXAM-03 `/exams/[slug]/results`: kết luận đạt/chưa đạt, điểm và ngưỡng đạt, thời gian hoàn thành, thông tin cần ôn tập và vùng chứng chỉ. Thiết kế bốn trạng thái riêng: đang chấm, đạt nhưng PDF đang tạo, tạo PDF lỗi nhưng kết quả đạt vẫn giữ, và đã cấp có Tải PDF/Tra cứu công khai. Với chưa đạt, nêu điều kiện và thời điểm thi lại theo server. Không có nút tải file khi chưa sẵn sàng, không popup chúc mừng, mã chứng chỉ lấy nguyên từ server.
```

#### EXAM-04 — Xác thực chứng chỉ công khai · [wireframe](06-exams.md#exam-04)

```text
Tạo hai frame EXAM-04 cho `/verify` và `/verify/[code]`, không cần đăng nhập. Form nhập mã có label và Tra cứu; ở trang kết quả, kết luận xác thực nằm trên cùng trước tên người nhận, kỳ thi, điểm, ngày cấp và trạng thái chữ ký/PDF được server xác minh. Tạo bốn biến thể hợp lệ, bị thu hồi, không tìm thấy và dịch vụ tạm chưa xác minh; không gọi lỗi dịch vụ là chứng chỉ giả. Không công khai PDF, email, dữ liệu nội bộ hoặc kết luận chỉ dựa vào màu. QR dẫn vào đúng trang kết quả.
```

### F. Tiến độ cá nhân

#### PROGRESS-01 — EXP, streak và năng lực · [wireframe](07-progress.md#progress-01)

```text
Tạo frame PROGRESS-01 là khu vực tiến độ trong hồ sơ/dashboard: cấp bậc, tổng EXP, mốc cấp tiếp theo, chuỗi ngày hiện tại/dài nhất, múi giờ hồ sơ, hôm nay đã ghi nhận chưa, lịch hoạt động, ưu đãi EXP nếu đang hiệu lực, radar tám trục kèm bảng số và danh sách thành tích thật. Chỉ hoàn thành task mới tính streak; giải lại không cộng EXP học tập. Radar dùng EXP kỹ năng tuyệt đối, không tự chuyển thành proficiency %. Tạo trạng thái người học mới: không vẽ radar giả; CTA tới bài đầu tiên. Mốc 7/30 ngày và hệ số thưởng chỉ hiện khi server trả về; không cộng dồn hai hệ số.
```

### G. Quản trị, Creator và tổ chức

#### MANAGE-01 — Danh mục nội dung CMS · [wireframe](08-management.md#manage-01)

```text
Tạo frame MANAGE-01 `/admin/cms` cho Admin: sidebar, tiêu đề Quản trị nội dung, tab Lộ trình/Module/Phòng, tìm kiếm, lọc trạng thái và lộ trình, bảng tên/thuộc nhóm/trạng thái/cập nhật/hành động, phân trang và nút Tạo mới. Trạng thái draft/published/archived là chữ, không chỉ màu. Tạo empty state cho từng loại nội dung và trạng thái lọc không có kết quả. Không thêm Xuất bản hàng loạt hoặc xóa dây chuyền; hành động lưu trữ/xóa có xác nhận ảnh hưởng.
```

#### MANAGE-02 — Editor CMS · [wireframe](08-management.md#manage-02)

```text
Tạo frame MANAGE-02 cho `/admin/cms/[kind]/[id]`: thanh trên có tên nội dung, trạng thái và lần lưu cuối, hành động Lưu nháp/Xuất bản; cây cấu trúc lộ trình–module–phòng–task bên trái, form mục đang chọn bên phải, tab Thông tin/Nội dung/Câu hỏi/Môi trường. Form thay đổi theo loại nội dung; phòng thực hành có image, giới hạn CPU/RAM và cổng; câu hỏi có loại cờ, EXP và gợi ý. Lỗi xuất bản liệt kê và dẫn tới đúng trường. Tạo biến thể image không tồn tại, phiên bản xung đột và lưu lỗi: giữ nháp, không tự chuyển sang Published. Không đưa cờ gốc vào preview học viên.
```

#### MANAGE-03 — Creator Studio · [wireframe](08-management.md#manage-03)

```text
Tạo hai frame MANAGE-03: `/creator` là danh sách bài thuộc Creator với trạng thái, cập nhật và Tạo bài; `/creator/rooms/[id]` là editor hai vùng Soạn nội dung/Preview học viên, có phần Câu hỏi, Môi trường, File đính kèm riêng tư và Kiểm thử. Thanh trên có trạng thái lưu, Lưu nháp, Chạy thử lab và Gửi duyệt; preview không hiện cờ/đáp án đúng. Tạo biến thể lỗi soạn Markdown/MDX giữ bản thảo và preview hợp lệ trước đó có nhãn cũ. Gửi duyệt chỉ được bật khi backend xác nhận kiểm thử hợp lệ cho đúng phiên bản nội dung; không cho sửa nội dung rồi dùng lại bằng chứng cũ.
```

#### MANAGE-04 — Kiểm thử lab bản nháp · [wireframe](08-management.md#manage-04)

```text
Tạo frame MANAGE-04 là tab Kiểm thử trong Creator Studio, đánh dấu rõ phiên staging không cộng EXP/streak. Hiển thị phiên bản nội dung, trạng thái máy thử, IP/thời gian nếu server đã cấp, câu hỏi/ô nộp thử ở trái, Terminal/AttackBox ở phải và x/y cờ bắt buộc đã xác minh. Có Chạy thử, Chạy lại, Dừng máy thử và Gửi duyệt khi đủ điều kiện; chạy lại/dừng có xác nhận mất trạng thái máy. Tạo biến thể provisioning lỗi, cờ chưa đạt, tất cả cờ đạt, gửi duyệt lỗi và đã gửi. Không tự xuất bản sau khi test đạt.
```

#### MANAGE-05 — Hàng đợi duyệt nội dung · [wireframe](08-management.md#manage-05)

```text
Tạo frame MANAGE-05 `/admin/cms/queue`: bảng bài/tác giả/phiên bản/thời gian gửi/trạng thái test, tìm kiếm/lọc, panel chi tiết với preview học viên, cấu hình môi trường, bằng chứng kiểm thử và nhận xét. Hành động Yêu cầu chỉnh sửa, Từ chối và Phê duyệt có dialog xác nhận đúng bài và phiên bản. Tạo empty state, bằng chứng test thiếu hoặc hết hiệu lực, đã được người khác xử lý, quyết định lỗi nhưng nhận xét còn giữ. Không gọi bài Published nếu server chỉ trả Approved. Đây là duyệt bài, khác xét duyệt vai trò ở ID-07.
```

#### MANAGE-06 — Phân tích tổ chức · [wireframe](08-management.md#manage-06)

```text
Tạo frame MANAGE-06 cho route hiện có `/org/analytics`, chỉ người quản lý có quyền trong tổ chức. Header chọn tổ chức/nhóm, số thành viên có hoạt động trên tổng và thời điểm cập nhật; vùng insight có căn cứ; ma trận 8 kỹ năng gồm tên thành viên, điểm 0–100 trong ô, sắc độ hỗ trợ và chú giải thang đo. Theo CF-803 đã duyệt, thành viên chưa hoạt động vẫn hiển thị 0/100; thêm nhãn “Chưa hoạt động” để người xem hiểu nguồn điểm. Nếu kỹ năng chưa có nội dung xuất bản hoặc nguồn tính điểm bị lỗi, giải thích riêng thay vì coi là 0 đo được. Có lọc nhóm và Xuất PDF/CSV trong phạm vi quyền hiện tại. Tạo trạng thái nhóm mới chưa có hoạt động; không gọi 0/100 là điểm thi thất bại. Không lấy EXP radar cá nhân làm phần trăm thành thạo trực tiếp.
```

#### MANAGE-07 — Chi tiết kỹ năng và giao lộ trình **Concept cho hành động giao** · [wireframe](08-management.md#manage-07)

```text
Tạo panel MANAGE-07 mở từ ma trận MANAGE-06: tên kỹ năng, điểm nhóm, benchmark có nguồn, số người đủ dữ liệu, danh sách người dưới chuẩn nếu có, lộ trình liên quan và lý do gợi ý. Tạo một frame Concept riêng cho bước chọn lộ trình/nhóm nhận và dialog xác nhận chính xác người nhận; không tự giao dựa trên insight. Nếu API giao lộ trình chưa có, frame hiện trạng chỉ xem phân tích và đề xuất, không trình bày nút giao như đã hoạt động. Tạo biến thể không có benchmark, không có lộ trình phù hợp và đổi nhóm làm mất lựa chọn cũ.
```

## III. Prompt trạng thái, biến thể và review

Các prompt dưới đây áp dụng **sau** một ID màn hình đã tạo. Thay `[ID]` bằng mã màn hình đang sửa; chỉ yêu cầu các trạng thái phù hợp với màn hình đó.

### P90 — Loading, rỗng, lỗi và retry

```text
Giữ nguyên cấu trúc, token và component của [ID]. Tạo ba frame tách biệt: đang tải lần đầu với skeleton đúng khối nội dung và nhãn Đang tải; không có dữ liệu với lời giải thích và một hành động tiếp theo; lỗi đọc dữ liệu với Thử lại ngay trong vùng lỗi. Nếu chỉ một nguồn dữ liệu lỗi, các vùng đã tải vẫn hiển thị. Phân biệt danh sách thật sự rỗng với bộ lọc không có kết quả. Không dùng spinner toàn màn hình mãi mãi hoặc dữ liệu demo như nội dung live.
```

### P91 — Hành động ghi, xung đột và mất mạng

```text
Giữ nguyên cấu trúc của [ID]. Tạo trạng thái đang gửi, lỗi ghi, thành công, tác vụ chưa rõ đã thành công hay chưa và mất mạng. Chỉ khóa vùng đang gửi, chống gửi trùng; lỗi giữ bản nháp và nêu bước tiếp theo; thành công dựa vào phản hồi server và xuất hiện cạnh đối tượng. Khi mất mạng, cho đọc dữ liệu đã tải nhưng ghi rõ nội dung chưa gửi; không tự nộp lại tác vụ có hậu quả. Khi không rõ kết quả, kiểm tra trạng thái trước khi cho thử lại.
```

### P92 — Quyền và nội dung nhạy cảm

```text
Giữ shell của [ID] và tạo frame khách, chủ sở hữu, người có quyền phù hợp, không đủ quyền và hết phiên. Điều hướng chỉ hiện mục phù hợp; dữ liệu nhạy cảm không xuất hiện trong loading hoặc phía sau lớp che. Trạng thái 403/404 dùng lời giải thích và đường quay lại hợp lệ, không tiết lộ tài nguyên riêng tư có tồn tại. Chỉ gọi hành động thành công hoặc quyền mới có hiệu lực sau xác nhận server.
```

### P93 — Dark mode, 1024 px và zoom

```text
Từ frame light 1440 của [ID], tạo dark 1440 với cùng thứ tự thông tin và token dark trong DESIGN.md; tạo bản desktop 1024 px và bản zoom 200% để kiểm tra bố cục. Không đảo màu ảnh/canvas, không đổi vị trí hành động chính tùy tiện; terminal vẫn nền navy sâu. Giữ chữ/lỗi/placeholder/focus đọc được, không cuộn ngang toàn trang. Với phòng thực hành dưới 1024 px, dùng tab Bài học/Thực hành và giữ IP/timer/cảnh báo ngoài tab. Đây là kiểm tra responsive desktop, không phải yêu cầu tạo bộ mobile riêng.
```

### P94 — Audit khả năng sử dụng và tính nhất quán

```text
Review frame [ID] cùng component library P02–P09 và wireframe ID tương ứng. Liệt kê cụ thể các sai khác về thứ tự thông tin, vai trò/quyền, nhãn, hành động chính, trạng thái thiếu, màu/token, tương phản, touch target 44×44, focus bàn phím, tab order, dark mode, dữ liệu ví dụ không gắn nhãn và nội dung nhạy cảm. Đề xuất prompt sửa đúng từng lỗi rồi tạo frame đã sửa; không thay đổi nghiệp vụ hoặc phát minh tính năng mới chỉ để đẹp hơn.
```

## IV. Checklist duyệt trước khi dùng làm nguồn triển khai

- [ ] Đủ **35 ID** trong README và traceability, không coi panel/dialog là route mới.
- [ ] Mỗi màn hình dùng cùng component library; light/dark cùng cấu trúc; nguồn token đúng DESIGN.md.
- [ ] Mỗi luồng có màn hình bắt đầu, hành động chính, thành công và cách xử lý lỗi/quyền.
- [ ] Dữ liệu demo có nhãn; không tiết lộ đáp án, private key, thông tin cá nhân hoặc thứ hạng bị freeze.
- [ ] Các mục **Concept** được đánh dấu trên frame; so lại với code trước khi viết frontend.
- [ ] Review desktop 1440 và 1024 px, zoom 200%, bàn phím, focus, tương phản và trạng thái không có dữ liệu.
- [ ] Người dùng duyệt các mẫu nền và component trước khi duyệt hàng loạt màn hình; sau đó duyệt từng luồng và các sửa đổi chung.

Stitch tạo phương án thiết kế để review. Ảnh xuất ra không xác nhận API, quyền truy cập, tốc độ lab hay tính đúng của dữ liệu; khi triển khai vẫn phải đối chiếu source và kiểm thử luồng thật.
