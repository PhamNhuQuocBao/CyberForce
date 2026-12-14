// Synthetic but solvable CTF tasks. Reserved IP ranges and .example.test domains
// keep the dataset safe to share without relying on live external services.
export const detailedCompetitions = [
  {
    slug: 'demo-incident-response-sprint',
    title: 'Incident Response Sprint',
    description:
      'Phân tích log xác thực, tiến trình và timeline của một sự cố giả lập. Mỗi flag được suy ra từ chứng cứ ngay trong đề.',
    challenges: [
      {
        title: 'Nguồn đăng nhập bất thường',
        description:
          'Log: 09:10 fail user=analyst src=198.51.100.24; 09:11 fail cùng nguồn; 09:13 success cùng nguồn. Nộp IP cần điều tra đầu tiên dưới dạng CF{ip_A_B_C_D}.',
        points: 100,
        flag: 'CF{ip_198_51_100_24}',
      },
      {
        title: 'Tiến trình cha đáng chú ý',
        description:
          'EDR: WINWORD.EXE (pid 4120) → powershell.exe (pid 4388). Nộp tên tiến trình cha viết chữ thường, bỏ phần .exe, dạng CF{ten}.',
        points: 150,
        flag: 'CF{winword}',
      },
      {
        title: 'Tài khoản bị ảnh hưởng',
        description:
          'Log: user=mai src=203.0.113.8 success 14:00; user=mai src=198.51.100.81 success 14:02. Nộp username cần xác minh dạng CF{username}.',
        points: 200,
        flag: 'CF{mai}',
      },
      {
        title: 'Chuẩn hóa thời gian',
        description:
          'Proxy ghi 2026-12-14T03:00:00Z; endpoint ghi 10:00:00+07:00. Hai dòng là cùng một thời điểm. Nộp tên chuẩn thời gian của ký hiệu Z dạng CF{TEN} viết hoa.',
        points: 250,
        flag: 'CF{UTC}',
      },
      {
        title: 'Kiểm soát lan rộng',
        description:
          'Một máy trạm có bằng chứng đang bị điều khiển từ xa. Sau khi ghi lại volatile evidence, đội ứng cứu cần ngắt máy khỏi mạng để hạn chế lan rộng. Nộp hành động dạng CF{isolate_host}.',
        points: 300,
        flag: 'CF{isolate_host}',
      },
    ],
  },
  {
    slug: 'demo-web-api-audit',
    title: 'Web API Audit Challenge',
    description:
      'Đọc request, cookie và luồng phân quyền trong API mô phỏng. Không cần tấn công dịch vụ thật.',
    challenges: [
      {
        title: 'Cookie còn thiếu',
        description:
          'Response: Set-Cookie: session=REDACTED; Path=/; Secure; HttpOnly. Nộp thuộc tính hạn chế gửi cookie cross-site còn thiếu dạng CF{TenThuocTinh}.',
        points: 100,
        flag: 'CF{SameSite}',
      },
      {
        title: 'Hóa đơn của người khác',
        description:
          'user-a gọi GET /invoices/2042 và nhận 200, dù owner của invoice là user-b. Nộp tên viết tắt phổ biến của lỗi truy cập đối tượng trực tiếp dạng CF{VIETTAT}.',
        points: 150,
        flag: 'CF{IDOR}',
      },
      {
        title: 'Ranh giới SQL',
        description:
          'Code ghép q vào chuỗi SQL: "... WHERE name = \'" + q + "\'". Nộp cơ chế truy vấn tham số hóa dạng CF{prepared_statement}.',
        points: 200,
        flag: 'CF{prepared_statement}',
      },
      {
        title: 'DOM sink',
        description:
          'Code: row.innerHTML = "<td>" + profile.displayName + "</td>". Nộp tên thuộc tính DOM nhận dữ liệu không tin cậy dạng CF{tenThuocTinh}.',
        points: 250,
        flag: 'CF{innerHTML}',
      },
      {
        title: 'Thay thế an toàn',
        description:
          'Khi chỉ cần hiển thị text thuần, thuộc tính DOM nào nên thay innerHTML? Nộp dạng CF{tenThuocTinh}.',
        points: 300,
        flag: 'CF{textContent}',
      },
    ],
  },
  {
    slug: 'demo-cloud-configuration-league',
    title: 'Cloud Configuration League',
    description: 'Rà cấu hình IAM, image, pipeline và quyền runtime từ các mẫu giả lập.',
    challenges: [
      {
        title: 'Wildcard IAM',
        description:
          'Policy: Action=s3:GetObject, Resource=*. Ứng dụng chỉ cần reports-demo/*. Nộp nguyên tắc phân quyền cần áp dụng dạng CF{least_privilege}.',
        points: 100,
        flag: 'CF{least_privilege}',
      },
      {
        title: 'Secret nằm trong image',
        description:
          'Dockerfile có COPY .env /app/.env. Ngoài sửa build, khóa đã từng vào image phải được làm gì? Nộp dạng CF{rotate_secret}.',
        points: 150,
        flag: 'CF{rotate_secret}',
      },
      {
        title: 'Runtime đặc quyền',
        description:
          'Manifest bật privileged: true và runAsUser: 0 cho ứng dụng thường. Nộp kiểu user nên chạy ứng dụng dạng CF{non_root}.',
        points: 200,
        flag: 'CF{non_root}',
      },
      {
        title: 'Danh mục thành phần',
        description:
          'Đội phát hành cần liệt kê các package trong image để rà CVE. Nộp tên viết tắt của danh mục thành phần phần mềm dạng CF{VIETTAT}.',
        points: 250,
        flag: 'CF{SBOM}',
      },
      {
        title: 'Chính sách pod',
        description:
          'Kubernetes cần giới hạn kết nối vào/ra của pod theo label và namespace. Nộp tên resource dạng CF{TenResource}.',
        points: 300,
        flag: 'CF{NetworkPolicy}',
      },
    ],
  },
  {
    slug: 'demo-forensic-evidence-league',
    title: 'Forensic Evidence League',
    description: 'Thực hành đọc chứng cứ số, nhận diện tệp và kiểm tra bản ghi Windows.',
    challenges: [
      {
        title: 'Magic bytes',
        description:
          'Tệp invoice.txt bắt đầu bằng 4D 5A và được trình phân tích nhận là PE executable. Nộp hai ký tự ASCII tương ứng dạng CF{XY}.',
        points: 100,
        flag: 'CF{MZ}',
      },
      {
        title: 'Hash bản sao',
        description:
          'Ảnh đĩa gốc và bản sao có cùng digest SHA-256. Nộp thuộc tính được kiểm tra dạng CF{integrity}.',
        points: 150,
        flag: 'CF{integrity}',
      },
      {
        title: 'Bàn giao thiếu chữ ký',
        description:
          '09:00 A→B signed; 13:00 B→C signed; 16:00 C→lab signature=missing. Nộp mốc giờ thiếu chữ ký dạng CF{HHMM}.',
        points: 200,
        flag: 'CF{1600}',
      },
      {
        title: 'Windows logon thành công',
        description:
          'Bản ghi Windows: EventID=4624, AccountName=helpdesk-demo, LogonType=10. Nộp Event ID dạng CF{number}.',
        points: 250,
        flag: 'CF{4624}',
      },
      {
        title: 'Remote desktop',
        description:
          'Trong sự kiện 4624, LogonType=10 thường là phiên Remote Desktop. Nộp tên viết tắt phổ biến dạng CF{VIETTAT}.',
        points: 300,
        flag: 'CF{RDP}',
      },
    ],
  },
] as const;
