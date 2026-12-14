# CyberForce — Tài liệu tổng quan hệ thống

> Cập nhật: 14/12/2026. Tài liệu này giải thích hệ thống đang có trong repository theo góc nhìn người dùng, sản phẩm và kỹ thuật. Mã nguồn, schema Prisma và Docker Compose là nguồn kiểm chứng cuối cùng khi triển khai. Một route hoặc API tồn tại không đồng nghĩa mọi luồng đã được kiểm thử trong môi trường production.

## 1. CyberForce là gì?

CyberForce là nền tảng học và thực hành an ninh mạng. Người học đi theo lộ trình, đọc bài trong các phòng học, trả lời câu hỏi hoặc nộp cờ, khởi động môi trường lab cô lập, tham gia CTF và King of the Hill (KotH), làm kỳ thi thực hành, nhận chứng chỉ và theo dõi năng lực. Người tạo nội dung soạn lab để quản trị viên duyệt. Quản trị viên quản lý nội dung và quyền; quản trị tổ chức xem báo cáo kỹ năng của thành viên.

Tên thư mục repository là **CyberForge**, còn tên sản phẩm hiển thị là **CyberForce**. Dự án là monorepo gồm ứng dụng web, API và các dịch vụ chuyên trách chạy bằng Docker Compose. Mục tiêu hiện tại là môi trường local/demo phục vụ phát triển và bảo vệ đồ án; không nên suy ra cấu hình Compose mặc định đã sẵn sàng cho production.

### Một hành trình điển hình

1. Khách xem trang chủ và danh mục lộ trình.
2. Học viên đăng ký/đăng nhập, chọn lộ trình và vào phòng học.
3. Trong phòng, học viên đọc nội dung, làm task, có thể dùng gợi ý rồi nộp đáp án/cờ.
4. Với phòng thực hành, học viên khởi động target Docker, dùng Web Terminal/Kali AttackBox hoặc VPN để tiếp cận máy.
5. Hệ thống ghi kết quả, EXP, streak, cấp bậc, huy hiệu và các trục kỹ năng.
6. Học viên có thể tham gia CTF/KotH và kỳ thi Capstone; chứng chỉ được cấp theo kết quả đủ điều kiện và có trang xác minh công khai.

## 2. Đối tượng sử dụng và quyền

| Vai trò | Mục đích và khả năng chính |
| --- | --- |
| Khách | Xem nội dung công khai, danh mục/chi tiết lộ trình, hồ sơ công khai, tra cứu chứng chỉ theo mã. Phòng học và chức năng cá nhân yêu cầu đăng nhập. |
| Student | Học, thực hành lab, dùng VPN, nộp bài, thi đấu, làm bài thi, xem hồ sơ/thành tích/chứng chỉ và gửi yêu cầu trở thành Creator. |
| Creator | Soạn phòng/lab nháp của mình, thêm task/câu hỏi/tệp, chạy thử, gửi duyệt và theo dõi phản hồi. |
| Instructor | Vai trò có trong mô hình phân quyền; các quyền cụ thể phụ thuộc kiểm tra ở từng route/API. Checklist E2E riêng cho vai trò này chưa hoàn tất. |
| Org Admin | Quản lý tổ chức/nhóm/thành viên trong phạm vi quyền và xem, xuất báo cáo kỹ năng. Checklist browser E2E chưa hoàn tất. |
| Superadmin | Duyệt quyền Creator, quản lý CMS và hàng đợi duyệt, quản lý các nội dung/sự kiện được cấp phép và xem audit log qua API. |

Phân quyền được áp dụng ở API, không chỉ ẩn nút trên giao diện. Các màn hình dùng điều hướng và kiểm tra quyền tương ứng. Xem thêm [checklist vai trò](testing/ROLE-E2E-CHECKLIST.md) để biết mục nào đã kiểm thử qua browser.

## 3. Các phân hệ chức năng

### 3.1. Tài khoản, hồ sơ và vai trò

- Đăng ký bằng email/mật khẩu, đăng nhập, làm mới phiên và đăng xuất.
- Có mã nguồn cho OAuth Google/GitHub và luồng liên kết tài khoản. Muốn sử dụng với nhà cung cấp thật phải cấu hình client ID/secret và callback tương ứng; không coi kiểm thử local là bằng chứng OAuth bên ngoài đã hoạt động.
- Mật khẩu được băm bằng Argon2id; phiên dùng access token và refresh token/cookie. API có rate limit, CORS và security headers.
- Hồ sơ cá nhân gồm tên hiển thị/username, ảnh, mô tả, chuyên môn, quyền công khai, EXP, rank, streak, huy hiệu và radar kỹ năng. Trang hồ sơ công khai không được trả thông tin riêng như email cho khách.
- Student gửi đơn xin quyền Creator; Superadmin duyệt/từ chối, lý do và lịch sử được lưu. API có audit log cho thay đổi quản trị.

**Màn hình tiêu biểu:** `/login`, `/register`, `/user/[username]`, `/admin/roles`.

### 3.2. Lộ trình và phòng học

- Danh mục lộ trình hỗ trợ khám phá, tìm kiếm/lọc và trang chi tiết. Nội dung được tổ chức theo `LearningPath → Module → Room → Task → Question`.
- Học viên đăng ký lộ trình, mở phòng, đọc nội dung Markdown/MDX, theo dõi tiến độ và lưu bản nháp trả lời.
- Phòng có các kiểu `walkthrough`, `challenge`, `koth`, `exam`; nội dung draft/archived được kiểm soát khác nội dung published.
- Câu hỏi hỗ trợ cờ tĩnh, biểu thức chính quy và cờ động HMAC. Nộp sai/đúng trả phản hồi; nộp đúng có thể làm thay đổi tiến độ, EXP và kỹ năng. Gợi ý có cấp độ và chi phí EXP theo luật của bài.

**Màn hình:** `/paths`, `/paths/[slug]`, `/rooms/[slug]`.

### 3.3. Lab thực hành, terminal và AttackBox

- API quản lý vòng đời lab; Go Orchestrator dùng Docker Engine để tạo target trong network riêng cho phiên, áp giới hạn tài nguyên, cấp thông tin kết nối, dừng và dọn phiên.
- Phiên có thời hạn, gia hạn giới hạn và reaper xử lý phiên hết hạn hoặc dọn dở. Trạng thái gồm `provisioning`, `running`, `terminating`, `terminated`.
- Web Terminal sử dụng xterm.js và WebSocket ticket dùng một lần để nối terminal sidecar.
- Kali AttackBox hiển thị desktop từ TigerVNC qua `guacd`/WebSocket. Khung desktop có thể co giãn theo vùng hiển thị; giao diện phòng có split pane.
- Với câu hỏi `dynamic_hmac`, cờ riêng của phiên được đưa vào target khi khởi tạo thay vì dùng cùng một cờ cho mọi người.

Một lab thật cần image target tương ứng tồn tại trên Docker host và các dịch vụ Docker/Orchestrator hoạt động. Seed demo bền vững hiện chủ yếu tạo bài lý thuyết, không kèm image lab.

### 3.4. VPN và cách ly mạng

- Học viên tạo/tải cấu hình WireGuard riêng; hệ thống giữ public key và IP trong DB, private key được cấp khi tạo hoặc tạo lại cấu hình.
- Gateway WireGuard trong Compose cấp IP ở dải VPN riêng. API chỉ cho peer truy cập target của lab đang chạy thuộc đúng học viên; gateway thực thi chính sách mặc định chặn bằng iptables.
- Orchestrator nối gateway với network nội bộ của đúng lab và tháo khi dừng/dọn. Trang `/access/vpn` và badge navbar hiển thị trạng thái bắt tay từ gateway qua API/WebSocket.
- File Cilium trong `infra/wireguard/` là mẫu cho một môi trường Kubernetes về sau, không phải chính sách đang chạy trong Compose.

VPN local đã có kiểm thử chức năng, nhưng chưa có chứng cứ throughput/latency dưới tải hoặc vận hành nhiều host. Xem [thiết kế cách ly](tasks/cf-402-network-isolation.md).

### 3.5. Thi đấu CTF và King of the Hill

- CTF có sự kiện, thử thách, tham gia, nộp cờ, điểm thử thách và bảng điểm. API quản trị cho phép tạo/publish sự kiện và điều chỉnh trạng thái theo quyền.
- KotH có trận, người tham gia, lobby/bảng điểm và cập nhật real time qua WebSocket. Go KotH engine thực hiện tick định kỳ, kiểm tra quyền kiểm soát target và ghi điểm qua API nội bộ.
- Đây là hai hình thức thi đấu khác nhau: CTF tính việc giải challenge; KotH tính việc duy trì quyền kiểm soát mục tiêu theo tick.
- API và browser đã kiểm tra một số luồng tham gia/lobby. Một **trận KotH thật trọn vẹn với máy mục tiêu, VPN và người chơi cạnh tranh** chưa được xác nhận trong checklist hiện tại.

**Màn hình:** `/arena`, `/arena/[slug]`, `/arena/koth/[id]`.

### 3.6. Kỳ thi, chứng chỉ và xác minh

- Capstone Exam có đề, target, objective, phiên thi, nộp cờ, kết thúc và trang kết quả. Phiên thi được quản lý riêng với lab học tập thông thường.
- Khi đủ điều kiện, quy trình phát hành chứng chỉ tạo PDF, ký bằng chứng thư P12 qua dịch vụ Cert Signer và lưu vào object storage S3 tương thích (MinIO local). Bản ghi issuance theo dõi trạng thái chờ/đang xử lý/lỗi/đã cấp.
- Học viên tải chứng chỉ; khách có thể nhập mã hoặc dùng liên kết xác minh. Dịch vụ xác minh đối chiếu chữ ký, trạng thái thu hồi và chỉ trả thông tin công khai phù hợp.
- Kết quả phụ thuộc chứng thư tin cậy, dịch vụ ký và object storage. Trong E2E, nhánh xác minh mã hợp lệ đã được kiểm tra bằng dữ liệu thi mẫu; checklist khách riêng vẫn còn một mục chưa tích vì chưa tái kiểm tra nhánh thành công trong flow khách.

**Màn hình:** `/exams`, `/exams/[slug]`, `/exams/[slug]/session`, `/exams/[slug]/results`, `/verify`, `/verify/[code]`.

### 3.7. Thành tích và năng lực

- EXP, cấp bậc, streak theo ngày địa phương, huy hiệu và radar 8 trục kỹ năng được lưu trong dữ liệu hệ thống.
- Tám trục trong schema: web, network, binary, crypto, forensics, Windows/AD, defensive, cloud/DevSecOps.
- Một số số liệu hồ sơ lịch sử có thể phụ thuộc dữ liệu seed/fixture; khi trình diễn nên dùng tài khoản và dữ liệu được kiểm tra riêng.

### 3.8. CMS, Creator Studio và tổ chức

- **Admin CMS:** danh sách/tìm/lọc/phân trang, tạo/sửa/xóa và chuyển trạng thái `draft`, `published`, `archived` cho nội dung. API kiểm tra dữ liệu, quyền, version để tránh ghi đè đồng thời và ghi audit.
- **Hàng đợi duyệt:** Creator gửi bản nháp sau khi chạy thử; Admin xem nội dung, duyệt/xuất bản, yêu cầu sửa hoặc từ chối kèm nhận xét.
- **Creator Studio:** soạn Markdown, task/câu hỏi, upload tệp, cấu hình image lab, chạy thử terminal/flag và gửi duyệt. Người tạo chỉ thao tác trên bản nháp thuộc quyền mình.
- **Tổ chức:** organization, group, membership và báo cáo ma trận kỹ năng; có đầu ra CSV/PDF theo phạm vi. API kiểm soát tổ chức và quyền thành viên.

**Màn hình:** `/admin/cms`, `/admin/cms/queue`, `/creator`, `/creator/rooms/[id]`, `/org/analytics`. CMS/Admin đã có E2E theo checklist; Creator/Org Admin còn nhiều dòng chưa hoàn tất browser E2E.

## 4. Kiến trúc kỹ thuật

```mermaid
flowchart LR
  U[Khách / Student / Creator / Admin] --> W[Next.js Web]
  W --> A[Fastify API Core]
  A --> P[(PostgreSQL)]
  A --> R[(Redis)]
  A --> O[Go Orchestrator]
  A --> V[Go VPN Gateway]
  A --> S[Cert Signer]
  A --> M[(MinIO)]
  K[Go KotH Engine] --> A
  O --> D[Docker target + terminal + Kali AttackBox]
  O --> G[guacd]
  V --> D
  S --> M
```

### Trách nhiệm từng thành phần

| Thành phần | Nhiệm vụ |
| --- | --- |
| `apps/web` | Giao diện Next.js App Router, hiển thị route theo vai trò, gọi API, WebSocket terminal/arena/VPN, thiết kế responsive. |
| `services/api-core` | Nghiệp vụ và quyền truy cập, REST/WebSocket, Prisma, Redis, phối hợp Orchestrator, VPN và Cert Signer. |
| `services/orchestrator` | Quản lý Docker target/sidecar/AttackBox, network lab, tài nguyên, terminal/guacd và reaper. |
| `services/vpn-gateway` | WireGuard peer, handshake, route/grant và iptables cho lab đang chạy. |
| `services/koth-engine` | Tick trận KotH và gọi API nội bộ để cập nhật kết quả. |
| `services/cert-signer` | Tạo/ký PDF chứng chỉ, mã QR và lưu object. |
| PostgreSQL | Dữ liệu bền vững: tài khoản, nội dung, tiến độ, phiên, sự kiện, chứng chỉ, tổ chức. |
| Redis | Rate limit, trạng thái/ticket tạm thời và các hỗ trợ thời gian thực. |
| MinIO | Lưu object S3 tương thích, gồm PDF chứng chỉ và tệp nội dung theo cấu hình. |
| `guacd` | Cầu nối desktop từ AttackBox tới trình duyệt. |
| Traefik | Reverse proxy có trong Compose local; cổng web/API cũng được publish trực tiếp trong cấu hình hiện tại. |

Docker Compose gốc `docker-compose.yml` include `infra/docker-compose.yml`. `db-init` đồng bộ Prisma schema và thiết lập bổ sung trước khi API khởi động. Volume có tên giữ PostgreSQL, Redis, MinIO và trạng thái gateway khi `docker compose down` thông thường.

### Luồng một phiên lab

```mermaid
sequenceDiagram
  participant H as Học viên
  participant W as Web
  participant A as API Core
  participant O as Orchestrator
  participant D as Docker target
  participant V as VPN Gateway
  H->>W: Bấm khởi động máy
  W->>A: Yêu cầu tạo phiên lab
  A->>O: Spawn target của phòng
  O->>D: Tạo network và container có giới hạn
  O-->>A: Instance/IP/trạng thái
  A->>V: Đồng bộ quyền peer → target (nếu có VPN)
  A-->>W: Phiên running và thông tin kết nối
  H->>W: Terminal / AttackBox / VPN / nộp cờ
  W->>A: Yêu cầu có xác thực
  H->>W: Dừng hoặc hết hạn
  A->>O: Dọn target và network
  O->>V: Thu hồi quyền truy cập
```

## 5. Tech stack

| Lớp | Công nghệ đang có trong repository |
| --- | --- |
| Ngôn ngữ | TypeScript cho web/API/Cert Signer; Go 1.24 cho Orchestrator, VPN Gateway và KotH Engine. |
| Web | Next.js 14.2, React 18, Tailwind CSS 3.4, Radix UI, Lucide, React Hook Form, Zod, Zustand, xterm.js, React Markdown. |
| API | Fastify 5, Prisma 6, Zod 4, `@fastify/websocket`, cookie/CORS/helmet/rate-limit. |
| Dữ liệu | PostgreSQL 16, Redis 7.2, MinIO (S3 API). |
| Lab/mạng | Docker Engine/Compose, WireGuard, iptables, Apache Guacamole `guacd`, TigerVNC/Kali AttackBox. |
| PDF/ký số | PDFKit, `@signpdf`, P12, QR code, S3 storage. |
| Kiểm thử/chất lượng | Vitest, Playwright, Go tests, ESLint, TypeScript, Prettier, Husky/Commitlint. |
| Proxy | Traefik v3 trong Compose local. |

Các phiên bản cụ thể được khóa/khai báo trong `package.json`, `pnpm-lock.yaml`, các `go.mod`, `docker-compose.yml` và `infra/docker-compose.yml`. README cũ có vài nhãn công nghệ/lộ trình theo thiết kế ban đầu; ưu tiên manifest hiện tại nếu có khác biệt.

## 6. Mô hình dữ liệu

Schema chính ở [`services/api-core/prisma/schema.prisma`](../services/api-core/prisma/schema.prisma). Các nhóm bảng quan trọng:

| Nhóm | Bảng/model tiêu biểu | Ý nghĩa |
| --- | --- | --- |
| Danh tính | `User`, `OAuthAccount`, `RefreshToken`, `RoleRequest`, `AuditLog` | Tài khoản, phiên, liên kết OAuth, đơn quyền và lịch sử quản trị. |
| Học tập | `LearningPath`, `Module`, `Room`, `Task`, `Question`, `PathEnrollment`, `Submission`, `HintUnlock` | Cấu trúc nội dung, đăng ký, đáp án và gợi ý. |
| Lab/VPN | `LabInstance`, `VpnPeer` | Phiên máy thực hành và cấu hình peer. |
| Thi đấu | `CtfEvent`, `CtfChallenge`, `CtfParticipant`, `CtfSolve`, `KothMatch`, `KothParticipant`, `KothTick` | Giải, bài, người tham gia và bảng điểm. |
| Thi/chứng chỉ | `Exam`, `ExamTarget`, `ExamObjective`, `ExamSession`, `ExamSubmission`, `Certificate`, `CertificateIssuance` | Đề, phiên thi, kết quả và phát hành chứng chỉ. |
| Gamification | `StreakDay`, `UserBadge`, `SkillAward` | Chuỗi ngày học, huy hiệu và điểm kỹ năng. |
| Quản trị/tổ chức | `CreatorTestRun`, `CreatorAttachment`, `Organization`, `OrgGroup`, `OrgMembership` | Chạy thử nội dung, tệp và phạm vi tổ chức. |

Quan hệ cốt lõi: một lộ trình có nhiều module/phòng; phòng có task/câu hỏi; người học có enrollment/submission/lab instance; kỳ thi có session và có thể có issuance/chứng chỉ; tổ chức có nhóm và thành viên. Schema có nhiều ràng buộc/unique/index để giữ tính nhất quán. Những thay đổi DB hiện có phải xem SQL bổ sung và quy trình migration riêng; `db push` ở Compose local không phải kế hoạch migration production.

## 7. API, trang và giao tiếp thời gian thực

API Core dùng tiền tố `/api/v1`. Các nhóm route đã đăng ký trong `src/app.ts`:

| Nhóm API | Chức năng |
| --- | --- |
| `/auth`, `/users`, `/roles`, `/admin` | Đăng nhập/hồ sơ/quyền/audit. |
| `/paths`, `/rooms`, `/tasks`, `/questions` | Danh mục, phòng, lab, submission và gợi ý. |
| `/vpn` | Cấu hình, trạng thái và stream VPN. |
| `/ctf`, `/koth` | Sự kiện CTF, trận KotH, tham gia và điểm. |
| `/exams`, `/certificates` | Thi, chứng chỉ, xác minh và thu hồi theo quyền. |
| `/creator`, `/admin/cms`, `/admin/creator-reviews` | Tạo và duyệt nội dung. |
| `/org` | Tổ chức, nhóm, thành viên, analytics CSV/PDF. |

WebSocket phục vụ terminal/AttackBox, trạng thái VPN và bảng điểm KotH. Endpoint `/health` trả trạng thái API cùng PostgreSQL/Redis. Bảng trên là bản đồ nhóm, không phải hợp đồng đầy đủ của từng endpoint; xem các `*.routes.ts`, schema validation và test tương ứng trước khi tích hợp client mới.

## 8. Bảo mật và ranh giới tin cậy

- API xác thực/phân quyền tại route/service; role giao diện chỉ phục vụ trải nghiệm, không thay thế kiểm tra server.
- Mật khẩu dùng Argon2id; access/refresh secret, token nội bộ, OAuth secret, khóa ký và thông tin S3 phải được cấp riêng ngoài local.
- Các stream nhạy cảm dùng ticket có thời hạn/một lần, giảm việc đưa access token trực tiếp trong URL.
- Lab được tách mạng theo instance và giới hạn CPU/RAM; VPN chỉ cấp route đúng peer–target, chặn mặc định và thu hồi khi kết thúc.
- Docker socket chỉ được mount vào Orchestrator trong Compose hiện tại. Đây vẫn là quyền hạ tầng nhạy cảm, cần thiết kế vận hành riêng khi triển khai bên ngoài máy phát triển.
- Chứng chỉ được ký; public verify có kiểm soát dữ liệu trả về, rate limit và trạng thái thu hồi. Không công bố email/ID nội bộ qua trang tra cứu.
- Compose local có giá trị mặc định cho một số secret và Traefik dashboard insecure. Phải thay cấu hình, secret, TLS, network exposure và chính sách backup trước production.

## 9. Chạy và phát triển cục bộ

### Yêu cầu

- Docker Engine với Docker Compose plugin; Linux host phù hợp cho lab/WireGuard và quyền Docker cần thiết.
- Node.js/pnpm theo môi trường dự án nếu chạy web/API ngoài container; Go 1.24 nếu tự build các dịch vụ Go.
- Cổng mặc định: web `3000`, API `4000`, PostgreSQL `5432`, Redis `6379`, MinIO `9000/9001`, WireGuard UDP `51820`, Traefik `8088/8080` (có thể đổi bằng biến môi trường).

### Khởi động

```bash
pnpm install
pnpm docker:up
```

Sau khi healthy: web `http://localhost:3000`, API health `http://localhost:4000/health`. Có thể dùng `docker compose ps` và `pnpm docker:logs` để xem trạng thái. Dừng mà giữ volume bằng `pnpm docker:down`. Không dùng `docker compose down -v` nếu cần giữ dữ liệu.

File `.env.example` liệt kê biến môi trường. Các nhóm quan trọng: `DATABASE_URL`, `REDIS_URL`, `NEXT_PUBLIC_API_URL`, `WEB_ORIGIN`, JWT secrets, token nội bộ Orchestrator/VPN/Cert Signer, cấu hình OAuth, MinIO/S3, chứng thư P12 và VPN endpoint. Không đưa secret thực vào tài liệu hoặc commit. Chi tiết chạy local nằm ở [README](../README.md).

### Dữ liệu mẫu

- `services/api-core/prisma/seed.ts` là seed lịch sử có thao tác xóa một số dữ liệu mẫu; tránh chạy trên DB cần giữ.
- `services/api-core/prisma/seed-demo.ts` tạo nội dung demo theo khóa ổn định và không ghi đè bản ghi đã có. Bộ dữ liệu gồm 6 lộ trình, 30 phòng, 30 task, 60 câu hỏi, 2 giải CTF và 6 thử thách theo [hướng dẫn seed](SEED_DEMO.md). Đây là dữ liệu demo, không thay thế image lab, tài khoản hoặc chứng chỉ thật.
- Dữ liệu bền vững nằm ở PostgreSQL volume và backup. E2E runner tạo project riêng rồi dọn volume của project test.

## 10. Kiểm thử và mức độ xác nhận

| Cấp | Cách chạy/tài liệu | Xác nhận điều gì |
| --- | --- | --- |
| Unit/API | `pnpm test`, test Vitest trong `apps/web` và `services/api-core` | Luật nghiệp vụ, validation, route/API với fixture. |
| Kiểu/lint/build | `pnpm typecheck`, `pnpm lint`, `pnpm build` | Kiểu, quy tắc mã và khả năng build. |
| Go | `go test ./...` trong từng service Go | Luật/handler/hạ tầng Go có test. |
| E2E tự động | `pnpm test:e2e` → `scripts/run-e2e.sh` → Playwright | Stack Compose cô lập và luồng trình duyệt được viết trong `tests/e2e`. Runner tự dọn tài nguyên test. |
| E2E thủ công | [Student](testing/STUDENT-E2E-CHECKLIST.md), [vai trò khác](testing/ROLE-E2E-CHECKLIST.md) | Bằng chứng theo từng thao tác/role trong browser; `[ ]` là chưa đủ bằng chứng, không tự động có nghĩa là lỗi. |

Không suy ra mọi chức năng đã pass E2E chỉ vì route/API có test. Checklist hiện tại xác nhận nhiều flow Student và Admin; Creator, Org Admin, Instructor và một nhánh guest verify còn thiếu kiểm thử browser đầy đủ. Các kết quả cũ trong `task-breakdown.md` là nhật ký theo thời điểm, không phải số test live hôm nay.

## 11. Trạng thái hiện tại và giới hạn quan trọng

1. **Môi trường triển khai:** Compose chủ yếu phục vụ local/demo. Chưa có bằng chứng triển khai production, HA, multi-host, backup/restore vận hành hoặc kiểm thử tải đầy đủ.
2. **Lab:** Cần image đúng trên Docker host. Seed demo bền vững không tự biến tất cả phòng thành lab có máy. SLA terminal/AttackBox và mạng dưới tải chưa được chứng minh đầy đủ.
3. **KotH:** API/lobby/tick có test; checklist Student ghi rõ chưa kiểm thử một trận thật end-to-end với target/VPN và nhiều người tranh quyền.
4. **OAuth bên ngoài:** Có implementation, nhưng cần credential/callback thật để kiểm chứng đầy đủ.
5. **Dữ liệu và migration:** Một số task cũ nêu SQL đã thử trên DB cô lập nhưng chưa áp dụng vào DB hiện có tại thời điểm ghi. Cần kiểm tra schema/migration của đúng môi trường trước khi nâng cấp.
6. **Chứng chỉ:** Phát hành/ký/xác minh phụ thuộc chứng thư, Cert Signer và MinIO; nhánh guest verify hợp lệ còn chưa được tích trong checklist guest.
7. **Quyền nâng cao:** Creator, Org Admin và Instructor còn mục E2E thủ công chưa hoàn tất; không dùng checklist Admin thay cho kiểm chứng các role đó.
8. **Giấy phép:** `package.json` khai báo `UNLICENSED`, trong khi README lịch sử ghi MIT. Cần chủ dự án xác định giấy phép trước khi công bố; tài liệu này không tự chọn thay.

## 12. Bản đồ repository và tài liệu liên quan

| Đường dẫn | Tìm gì ở đó |
| --- | --- |
| [`apps/web/src/app`](../apps/web/src/app) | Route và trang web. |
| [`apps/web/src/components`](../apps/web/src/components) | Thành phần giao diện dùng lại. |
| [`services/api-core/src/modules`](../services/api-core/src/modules) | API và nghiệp vụ theo phân hệ. |
| [`services/api-core/prisma`](../services/api-core/prisma) | Schema, SQL và seed. |
| [`services/orchestrator`](../services/orchestrator) | Vòng đời lab, terminal, AttackBox, reaper. |
| [`services/vpn-gateway`](../services/vpn-gateway) | WireGuard và chính sách mạng. |
| [`services/koth-engine`](../services/koth-engine) | Tick King of the Hill. |
| [`services/cert-signer`](../services/cert-signer) | Tạo và ký PDF. |
| [`infra`](../infra) | Compose nền, image, WireGuard/guacd. |
| [`docs/01-product`](01-product) | PRD và roadmap. |
| [`docs/02-architecture`](02-architecture) | TDD và sơ đồ kỹ thuật. |
| [`docs/05-epics`](05-epics) | Epic và user story. |
| [`docs/06-user-flow`](06-user-flow) | Luồng nghiệp vụ chi tiết. |
| [`docs/07-wireframes`](07-wireframes) | Thiết kế màn hình và design notes. |
| [`docs/tasks`](tasks) | Task breakdown và kế hoạch triển khai từng CF. |
| [`docs/testing`](testing) | Checklist E2E theo vai trò. |
| [`tests/e2e`](../tests/e2e) | Test Playwright. |

### Thuật ngữ nhanh

- **Path/Lộ trình:** chuỗi module/phòng theo chủ đề hoặc mức độ.
- **Room/Phòng:** đơn vị bài học hoặc bài thử thách; gồm task/câu hỏi và có thể có lab.
- **Task/Câu hỏi:** mục công việc và phép kiểm tra đáp án/cờ trong phòng.
- **Flag/Cờ:** đáp án xác thực một thử thách an ninh mạng.
- **Lab instance:** máy/network được cấp cho một phiên thực hành cụ thể.
- **AttackBox:** desktop Kali chạy trong browser để thao tác với lab.
- **CTF:** cuộc thi giải thử thách để lấy điểm.
- **KotH:** cuộc thi giành và giữ quyền điều khiển target theo các tick chấm điểm.
- **Capstone:** kỳ thi thực hành tổng hợp sau quá trình học.
