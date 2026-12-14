import type { SkillAxis } from '@prisma/client';

// Fictional organizations, reserved addresses and synthetic logs. Each case is
// designed to be reasoned through without a live target or private third-party data.
export type DemoCase = {
  title: string;
  context: string;
  evidence: string;
  observation: string;
  observationAnswer: string;
  decision: string;
  decisionAnswer: string;
  takeaway: string;
};

export type DemoCaseTrack = {
  slug: string;
  title: string;
  category: string;
  difficulty: string;
  description: string;
  skill: SkillAxis;
  cases: DemoCase[];
};

export const caseTracks: DemoCaseTrack[] = [
  {
    slug: 'web-investigation',
    title: 'Điều tra bảo mật ứng dụng web',
    category: 'Offense',
    difficulty: 'Intermediate',
    description:
      'Phân tích request, log và hành vi phân quyền trong những tình huống web mô phỏng.',
    skill: 'web',
    cases: [
      {
        title: 'Cookie phiên thiếu SameSite',
        context:
          'Nhóm phát triển đang rà lại phiên đăng nhập của cổng học tập trước ngày phát hành.',
        evidence:
          'Set-Cookie: session=REDACTED; Path=/; Secure; HttpOnly\nOrigin: https://portal.example.test',
        observation: 'Thuộc tính cookie nào chưa xuất hiện trong header Set-Cookie?',
        observationAnswer: 'SameSite',
        decision: 'Kiểm soát nào giúp hạn chế việc cookie được gửi trong request từ site khác?',
        decisionAnswer: 'SameSite',
        takeaway:
          'Secure và HttpOnly giải quyết những rủi ro khác; SameSite cần được đánh giá riêng theo luồng đăng nhập.',
      },
      {
        title: 'Lỗi truy cập hóa đơn theo ID',
        context: 'Người dùng A thay ID hóa đơn trong URL và nhìn thấy dữ liệu của người dùng B.',
        evidence:
          'GET /api/invoices/2041 → 200 owner=user-a\nGET /api/invoices/2042 → 200 owner=user-b\nauthenticated_user=user-a',
        observation: 'Loại lỗi phân quyền đối tượng nào được minh họa?',
        observationAnswer: 'IDOR',
        decision: 'Lớp nào phải kiểm tra người yêu cầu có quyền với từng hóa đơn?',
        decisionAnswer: 'server',
        takeaway:
          'Không dựa vào việc ẩn link hoặc ID khó đoán; kiểm tra quyền trên từng đối tượng ở server.',
      },
      {
        title: 'Đầu vào đi vào câu lệnh SQL',
        context: 'Một endpoint tìm kiếm dựng câu lệnh truy vấn bằng cách nối chuỗi từ tham số `q`.',
        evidence:
          'sql = "SELECT * FROM products WHERE name = \'" + q + "\'"\nrequest: GET /search?q=adapter',
        observation: 'Cách dựng truy vấn nào tạo ra ranh giới không an toàn?',
        observationAnswer: 'string concatenation',
        decision: 'Cơ chế truy vấn nào giữ dữ liệu đầu vào tách khỏi cấu trúc SQL?',
        decisionAnswer: 'prepared statement',
        takeaway:
          'Dùng tham số ràng buộc và quyền DB tối thiểu; lọc ký tự đơn lẻ không thay thế truy vấn tham số.',
      },
      {
        title: 'HTML không mã hóa đầu ra',
        context: 'Tên hiển thị từ hồ sơ được ghép thẳng vào innerHTML của bảng xếp hạng.',
        evidence: 'name = profile.displayName\nrow.innerHTML = "<td>" + name + "</td>"',
        observation: 'Điểm nhận dữ liệu không tin cậy trong DOM ở đây là thuộc tính nào?',
        observationAnswer: 'innerHTML',
        decision: 'Khi chỉ cần hiển thị chữ thuần, nên dùng thuộc tính nào?',
        decisionAnswer: 'textContent',
        takeaway: 'Chọn API tạo text hoặc mã hóa theo context trước khi tạo HTML.',
      },
    ],
  },
  {
    slug: 'soc-triage-cases',
    title: 'SOC: từ cảnh báo đến quyết định',
    category: 'Defense',
    difficulty: 'Intermediate',
    description: 'Đọc sự kiện xác thực, DNS và endpoint để phân loại cảnh báo có bằng chứng.',
    skill: 'defensive',
    cases: [
      {
        title: 'Đăng nhập sai rồi thành công',
        context: 'Tài khoản trực ca xuất hiện một chuỗi xác thực đáng chú ý trong 4 phút.',
        evidence:
          '09:10 198.51.100.24 user=analyst result=fail\n09:11 198.51.100.24 user=analyst result=fail\n09:13 198.51.100.24 user=analyst result=success',
        observation: 'Địa chỉ IP nào cần đưa vào điều tra đầu tiên?',
        observationAnswer: '198.51.100.24',
        decision: 'Nên xác minh loại sự kiện nào ngay sau chuỗi đăng nhập sai?',
        decisionAnswer: 'successful login',
        takeaway:
          'Số lần sai riêng lẻ chưa kết luận xâm nhập; sự kiện thành công tiếp theo tăng mức ưu tiên điều tra.',
      },
      {
        title: 'PowerShell từ tài liệu văn phòng',
        context: 'EDR báo cây tiến trình lạ trên máy nhân sự.',
        evidence:
          'WINWORD.EXE pid=4120\n└─ powershell.exe pid=4388 parent=4120\ncommand_line=powershell -EncodedCommand [redacted]',
        observation: 'Tiến trình cha của PowerShell là chương trình nào?',
        observationAnswer: 'WINWORD.EXE',
        decision: 'Nguồn bằng chứng nào nên thu thêm để hiểu tài liệu đã mở?',
        decisionAnswer: 'office document',
        takeaway:
          'Tương quan cây tiến trình, tài liệu, người dùng và thời điểm trước khi cô lập máy.',
      },
      {
        title: 'DNS truy vấn bất thường',
        context: 'Một máy trạm liên tục hỏi những tên miền con dài và hiếm gặp.',
        evidence:
          '10:01 host=ws-17 query=a1b2c3.sync.example.test\n10:02 host=ws-17 query=d4e5f6.sync.example.test\n10:03 host=ws-17 query=g7h8i9.sync.example.test',
        observation: 'Máy nào là nguồn phát các truy vấn DNS?',
        observationAnswer: 'ws-17',
        decision: 'Cần đối chiếu log DNS với loại log nào để tìm tiến trình tạo truy vấn?',
        decisionAnswer: 'endpoint',
        takeaway:
          'DNS bất thường là tín hiệu; cần liên kết endpoint và lưu lượng trước khi kết luận.',
      },
      {
        title: 'Cảnh báo đăng nhập từ hai nơi',
        context: 'Hệ thống nhận hai lần đăng nhập hợp lệ quá gần nhau từ các địa chỉ khác nhau.',
        evidence:
          '14:00 user=mai ip=203.0.113.8 result=success\n14:02 user=mai ip=198.51.100.81 result=success',
        observation: 'Tài khoản nào có hai sự kiện thành công cần xác minh?',
        observationAnswer: 'mai',
        decision: 'Dữ liệu nào cần kiểm tra để tránh kết luận sai do VPN hoặc proxy?',
        decisionAnswer: 'VPN logs',
        takeaway: 'Impossible travel cần ngữ cảnh thiết bị, VPN, proxy và vị trí đáng tin cậy.',
      },
    ],
  },
  {
    slug: 'network-operations',
    title: 'An ninh mạng và phân tích lưu lượng',
    category: 'Network',
    difficulty: 'Beginner',
    description: 'Thực hành đọc flow, rule, TLS và phân đoạn mạng trên địa chỉ mô phỏng.',
    skill: 'network',
    cases: [
      {
        title: 'Flow tới dịch vụ quản trị',
        context: 'Firewall ghi nhận máy người dùng kết nối tới cổng quản trị của server.',
        evidence: 'src=192.0.2.34 dst=198.51.100.10 proto=TCP dport=22 action=allow',
        observation: 'Cổng đích của flow là số nào?',
        observationAnswer: '22',
        decision: 'Dịch vụ phổ biến dùng cổng TCP 22 là gì?',
        decisionAnswer: 'SSH',
        takeaway:
          'Một cổng mở không chứng minh có xâm nhập; xác minh tài sản, chủ thể và chính sách truy cập.',
      },
      {
        title: 'Rule firewall quá rộng',
        context: 'Một rule mở dịch vụ quản trị cho mọi nguồn Internet.',
        evidence: 'source=0.0.0.0/0 destination=198.51.100.20 port=3389/tcp action=allow',
        observation: 'CIDR nào biểu thị mọi địa chỉ IPv4?',
        observationAnswer: '0.0.0.0/0',
        decision: 'Nguyên tắc nào nên áp dụng khi thu hẹp nguồn được phép?',
        decisionAnswer: 'least privilege',
        takeaway:
          'Giới hạn nguồn, xác thực mạnh và nhật ký truy cập trước khi mở dịch vụ quản trị.',
      },
      {
        title: 'Chứng chỉ TLS không khớp tên',
        context: 'Trình duyệt cảnh báo khi truy cập cổng nội bộ qua HTTPS.',
        evidence:
          'requested_host=portal.example.test\ncertificate_SAN=api.example.test\nnot_after=2027-06-01',
        observation: 'Tên nào có trong trường SAN của chứng chỉ?',
        observationAnswer: 'api.example.test',
        decision: 'Thuộc tính nào phải khớp hostname mà người dùng truy cập?',
        decisionAnswer: 'SAN',
        takeaway: 'Chứng chỉ còn hạn vẫn không hợp lệ cho hostname khác.',
      },
      {
        title: 'Phân đoạn mạng ứng dụng',
        context: 'Máy web cần kết nối DB nhưng máy người dùng không nên truy cập DB trực tiếp.',
        evidence: 'web=192.0.2.10 db=192.0.2.20 client=198.51.100.42\nrequired: web → db:5432',
        observation: 'Máy nào cần được cho phép tới DB cổng 5432?',
        observationAnswer: 'web',
        decision: 'Hành động mặc định cho kết nối client → DB nên là gì?',
        decisionAnswer: 'deny',
        takeaway: 'Chỉ mở luồng tối thiểu giữa các tier và ghi lại ngoại lệ có chủ sở hữu.',
      },
    ],
  },
  {
    slug: 'cloud-response',
    title: 'Cloud và DevSecOps thực chiến',
    category: 'Cloud',
    difficulty: 'Intermediate',
    description: 'Tình huống IAM, secret, image container và pipeline có dữ liệu để phân tích.',
    skill: 'cloud_devsecops',
    cases: [
      {
        title: 'Role đọc object vượt phạm vi',
        context:
          'Ứng dụng báo cáo chỉ cần đọc bucket báo cáo nhưng policy được cấp mọi tài nguyên.',
        evidence: 'Action: s3:GetObject\nResource: *\nNeeded: arn:aws:s3:::reports-demo/*',
        observation: 'Trường policy nào đang quá rộng?',
        observationAnswer: 'Resource',
        decision: 'Nguyên tắc phân quyền nào giúp giới hạn role vào bucket cần thiết?',
        decisionAnswer: 'least privilege',
        takeaway:
          'Thu hẹp action và resource, kiểm thử bằng role thực tế, không dùng wildcard mặc định.',
      },
      {
        title: 'Secret xuất hiện trong image',
        context: 'Quá trình build đưa file cấu hình chứa khóa vào một layer container.',
        evidence:
          'Dockerfile: COPY .env /app/.env\nimage-layer: /app/.env\nregistry: internal-demo',
        observation: 'File nào chứa secret đã bị đưa vào image?',
        observationAnswer: '.env',
        decision: 'Nơi nào nên cấp secret cho ứng dụng ở runtime?',
        decisionAnswer: 'secret manager',
        takeaway:
          'Xóa file ở layer sau không loại secret khỏi lịch sử image; phải rotate khóa đã lộ.',
      },
      {
        title: 'Container chạy với quyền quá cao',
        context: 'Manifest cho một job xử lý tài liệu bật quyền kernel không cần thiết.',
        evidence: 'securityContext:\n  privileged: true\n  runAsUser: 0',
        observation: 'Giá trị nào cho phép container đặc quyền cao nhất?',
        observationAnswer: 'privileged: true',
        decision: 'Kiểu tài khoản nào nên chạy tiến trình ứng dụng khi có thể?',
        decisionAnswer: 'non-root',
        takeaway: 'Giảm quyền runtime, bỏ capability thừa và tách job cần đặc quyền.',
      },
      {
        title: 'CI bỏ qua kiểm tra dependency',
        context: 'Pipeline deploy ngay sau build, không kiểm tra thành phần và CVE.',
        evidence: 'steps: install → build → deploy\nmissing: dependency scan, SBOM review',
        observation: 'Tài liệu liệt kê thành phần phần mềm thường viết tắt là gì?',
        observationAnswer: 'SBOM',
        decision: 'Kiểm tra bảo mật nên chạy trước bước nào?',
        decisionAnswer: 'deploy',
        takeaway:
          'Đặt gate có ngưỡng rõ và quy trình xử lý false positive, không chỉ tạo báo cáo sau release.',
      },
    ],
  },
  {
    slug: 'forensic-cases',
    title: 'Điều tra số có chứng cứ',
    category: 'Defense',
    difficulty: 'Intermediate',
    description: 'Tái dựng timeline, bảo toàn bằng chứng và phân tích dấu vết trên máy trạm.',
    skill: 'forensics',
    cases: [
      {
        title: 'Hash ảnh đĩa trước và sau sao chép',
        context: 'Điều tra viên tạo bản sao ổ đĩa để phân tích, giữ bản gốc niêm phong.',
        evidence: 'source_sha256=7c1f...e9a2\ncopy_sha256=7c1f...e9a2\nalgorithm=SHA-256',
        observation: 'Thuật toán dùng để so sánh tính toàn vẹn là gì?',
        observationAnswer: 'SHA-256',
        decision: 'Hai giá trị hash giống nhau hỗ trợ kết luận gì về bản sao?',
        decisionAnswer: 'integrity',
        takeaway:
          'Ghi đủ hash, thời điểm, công cụ và người thực hiện; hash giống nhau không chứng minh nguồn gốc hợp pháp.',
      },
      {
        title: 'Timeline lệch múi giờ',
        context: 'Log proxy và máy trạm dùng hai múi giờ khác nhau.',
        evidence: 'proxy: 2026-12-14T03:00:00Z\nendpoint: 2026-12-14 10:00:00 +07:00',
        observation: 'Ký hiệu Z ở timestamp proxy chỉ múi giờ nào?',
        observationAnswer: 'UTC',
        decision: 'Nên chuẩn hóa timeline về múi giờ nào trước khi ghép sự kiện?',
        decisionAnswer: 'UTC',
        takeaway:
          'Lưu cả timestamp gốc và giá trị chuẩn hóa để có thể kiểm tra lại phép chuyển đổi.',
      },
      {
        title: 'Thu thập dữ liệu dễ mất',
        context: 'Máy nghi bị xâm nhập vẫn đang bật; một số chứng cứ biến mất khi tắt nguồn.',
        evidence:
          'live_artifacts: memory, active_connections, running_processes\npersistent_artifacts: disk_image',
        observation: 'Loại chứng cứ nào chứa tiến trình và kết nối đang chạy?',
        observationAnswer: 'memory',
        decision: 'Nhóm chứng cứ nào cần ưu tiên thu trước khi tắt máy?',
        decisionAnswer: 'volatile',
        takeaway:
          'Thu thập theo thứ tự biến động và quy trình được phê duyệt, tránh làm mất chứng cứ.',
      },
      {
        title: 'Chuỗi bàn giao chứng cứ',
        context: 'Một ổ đĩa được chuyển qua ba người mà thiếu chữ ký ở lần cuối.',
        evidence: '09:00 A → B signed\n13:00 B → C signed\n16:00 C → lab signature=missing',
        observation: 'Mốc bàn giao nào thiếu chữ ký?',
        observationAnswer: '16:00',
        decision: 'Loại sổ theo dõi nào cần hoàn chỉnh để chứng minh lịch sử giữ chứng cứ?',
        decisionAnswer: 'chain of custody',
        takeaway: 'Ghi người giao/nhận, thời gian, tình trạng niêm phong và chữ ký mỗi lần chuyển.',
      },
    ],
  },
  {
    slug: 'windows-identity',
    title: 'Windows và Active Directory',
    category: 'Defense',
    difficulty: 'Intermediate',
    description: 'Đọc sự kiện Windows, đánh giá nhóm quyền và phiên truy cập từ xa.',
    skill: 'windows_ad',
    cases: [
      {
        title: 'Sự kiện đăng nhập thành công',
        context: 'Đội SOC cần xác định một phiên đăng nhập tương tác trên máy Windows.',
        evidence:
          'EventID=4624\nAccountName=helpdesk-demo\nLogonType=10\nSourceNetworkAddress=192.0.2.60',
        observation: 'Event ID nào xuất hiện trong bản ghi đăng nhập thành công?',
        observationAnswer: '4624',
        decision: 'Logon Type 10 thường gắn với phương thức truy cập nào?',
        decisionAnswer: 'RDP',
        takeaway:
          'Kiểm tra thêm máy nguồn, phiên làm việc và quyền tài khoản; event ID một mình chưa là sự cố.',
      },
      {
        title: 'Tài khoản dịch vụ trong nhóm quản trị',
        context: 'Một service account chỉ cần đọc dữ liệu nhưng được đưa vào nhóm quản trị domain.',
        evidence: 'account=svc-report\nmemberOf=Domain Admins\nrequired=read reports share',
        observation: 'Nhóm quyền nào đang cấp quá mức cho tài khoản?',
        observationAnswer: 'Domain Admins',
        decision: 'Nguyên tắc nào cần dùng khi cấp lại quyền cho service account?',
        decisionAnswer: 'least privilege',
        takeaway:
          'Tách tài khoản dịch vụ khỏi nhóm quản trị rộng; dùng quyền tài nguyên cụ thể và giám sát thay đổi.',
      },
      {
        title: 'Thay đổi nhóm đặc quyền',
        context: 'Audit log ghi nhận một tài khoản được thêm vào nhóm cục bộ quan trọng.',
        evidence: 'EventID=4732\nMember=intern-demo\nTargetGroup=Administrators\nActor=ops-demo',
        observation: 'Tài khoản nào vừa được thêm vào nhóm Administrators?',
        observationAnswer: 'intern-demo',
        decision: 'Nguồn nào nên kiểm tra để xác nhận thay đổi đã được phê duyệt?',
        decisionAnswer: 'change ticket',
        takeaway: 'Liên kết sự kiện quyền với yêu cầu thay đổi và người thực hiện.',
      },
      {
        title: 'Tài khoản cũ vẫn hoạt động',
        context: 'Tài khoản của nhân sự đã rời tổ chức vẫn có đăng nhập thành công.',
        evidence: 'account=former-contractor\nstatus=enabled\nlast_successful_logon=2026-12-14',
        observation: 'Trạng thái hiện tại của tài khoản là gì?',
        observationAnswer: 'enabled',
        decision: 'Hành động kiểm soát đầu tiên với tài khoản không còn người sở hữu là gì?',
        decisionAnswer: 'disable account',
        takeaway:
          'Quy trình offboarding phải thu hồi phiên, khóa và quyền liên quan sau khi xác minh chủ sở hữu.',
      },
    ],
  },
  {
    slug: 'crypto-decisions',
    title: 'Mật mã ứng dụng và quản lý khóa',
    category: 'Cloud',
    difficulty: 'Intermediate',
    description: 'Tình huống hash, chữ ký số, nonce và chứng chỉ trong sản phẩm thực tế.',
    skill: 'crypto',
    cases: [
      {
        title: 'Hash mật khẩu quá nhanh',
        context: 'Thiết kế cũ lưu mật khẩu bằng SHA-256 trực tiếp và không có salt.',
        evidence: 'stored_password=SHA256(password)\nsalt=none\nwork_factor=none',
        observation:
          'Thuộc tính bảo vệ nào đang thiếu để tránh hash giống nhau cho mật khẩu giống nhau?',
        observationAnswer: 'salt',
        decision: 'Thuật toán chuyên dụng nào trong stack dự án phù hợp để băm mật khẩu?',
        decisionAnswer: 'Argon2id',
        takeaway:
          'Dùng KDF chậm có salt và tham số được quản lý; hash thông dụng không đủ cho mật khẩu.',
      },
      {
        title: 'Nonce AES-GCM bị lặp',
        context: 'Một dịch vụ dùng lại nonce khi mã hóa hai thông điệp dưới cùng một khóa.',
        evidence: 'key_id=key-7 nonce=00000001 message=A\nkey_id=key-7 nonce=00000001 message=B',
        observation: 'Giá trị nào bị tái sử dụng với cùng key?',
        observationAnswer: 'nonce',
        decision: 'Đặc tính nào nonce phải đảm bảo trong phạm vi một khóa AES-GCM?',
        decisionAnswer: 'unique',
        takeaway:
          'Tái dùng nonce với GCM phá giả định bảo mật; thiết kế bộ đếm/nguồn nonce có kiểm soát.',
      },
      {
        title: 'Kiểm tra chữ ký gói phát hành',
        context: 'Client tải manifest cập nhật cùng chữ ký từ máy phát hành.',
        evidence:
          'manifest_hash=sha256:abcd...\nsignature=base64:[redacted]\ntrusted_public_key=release-2026',
        observation: 'Loại khóa nào client dùng để kiểm tra chữ ký?',
        observationAnswer: 'public key',
        decision: 'Chữ ký giúp kiểm tra nguồn gốc và thuộc tính nào của manifest?',
        decisionAnswer: 'integrity',
        takeaway:
          'Khóa công khai phải đến từ kênh tin cậy; chữ ký không thay thế kiểm tra phiên bản.',
      },
      {
        title: 'Chứng chỉ hết hạn',
        context: 'API nội bộ ngừng được client tin cậy sau ngày hết hạn chứng chỉ.',
        evidence:
          'hostname=api.example.test\nnot_before=2025-01-01\nnot_after=2026-12-01\ncurrent_date=2026-12-14',
        observation: 'Trường nào ghi ngày chứng chỉ hết hiệu lực?',
        observationAnswer: 'not_after',
        decision: 'Hành động vận hành nào cần hoàn thành trước hạn để tránh gián đoạn?',
        decisionAnswer: 'renew certificate',
        takeaway:
          'Theo dõi hạn và tự động gia hạn có kiểm chứng; không tắt xác minh TLS để xử lý lỗi.',
      },
    ],
  },
  {
    slug: 'binary-analysis',
    title: 'Phân tích chương trình và tệp thực thi',
    category: 'Reverse Engineering',
    difficulty: 'Intermediate',
    description: 'Đọc metadata tệp, quyền thực thi và hành vi tiến trình ở mức nhập môn.',
    skill: 'binary',
    cases: [
      {
        title: 'Nhận diện định dạng tệp',
        context: 'Một tệp mang đuôi .txt nhưng có header của chương trình Windows.',
        evidence: 'filename=invoice.txt\nmagic_bytes=4D 5A\nreported_type=PE executable',
        observation: 'Hai byte đầu của tệp PE Windows thường được đọc thành ký tự gì?',
        observationAnswer: 'MZ',
        decision: 'Nên ưu tiên tin vào phần mở rộng hay header khi xác định loại tệp?',
        decisionAnswer: 'header',
        takeaway: 'Tên tệp có thể đánh lừa; kết hợp magic bytes, cấu trúc tệp và hash.',
      },
      {
        title: 'Checksum của bản phát hành',
        context: 'Người vận hành cần so bản tải về với giá trị do nhà phát hành công bố.',
        evidence: 'published_sha256=ab12...ef90\ndownload_sha256=ab12...ef90',
        observation: 'Thuật toán hash được dùng trong bằng chứng là gì?',
        observationAnswer: 'SHA-256',
        decision: 'Nếu hai digest khác nhau, có nên chạy bản tải về ngay không?',
        decisionAnswer: 'no',
        takeaway: 'Checksum kiểm tra toàn vẹn, nhưng phải lấy giá trị chuẩn từ nguồn đáng tin.',
      },
      {
        title: 'Tiến trình con bất thường',
        context: 'Ứng dụng đọc PDF bất ngờ tạo shell trên máy trạm.',
        evidence: 'parent=pdf-reader.exe\nchild=cmd.exe\nchild_command=whoami',
        observation: 'Tiến trình con được tạo là chương trình nào?',
        observationAnswer: 'cmd.exe',
        decision: 'Loại dữ liệu nào cần xem trước khi kết luận hành vi xấu?',
        decisionAnswer: 'process tree',
        takeaway: 'Tương quan cây tiến trình, command line, tệp nguồn và uy tín chữ ký.',
      },
      {
        title: 'Executable có chữ ký không hợp lệ',
        context: 'Một binary tự nhận là công cụ nội bộ nhưng chữ ký không qua kiểm tra.',
        evidence: 'file=agent-updater.exe\nsigner=Example IT\nsignature_status=invalid',
        observation: 'Trạng thái chữ ký trong báo cáo là gì?',
        observationAnswer: 'invalid',
        decision: 'Có nên cho chạy tệp chỉ dựa vào tên signer hiển thị?',
        decisionAnswer: 'no',
        takeaway:
          'Tên signer là metadata; phải xác minh chuỗi chứng chỉ, chữ ký và nguồn phát hành.',
      },
    ],
  },
];
