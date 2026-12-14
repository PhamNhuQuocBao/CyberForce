// Draft-only exam definitions. Publishing requires the named target images to
// exist on the orchestrator host and a live VPN/range smoke test.
export const demoExams = [
  {
    slug: 'demo-web-security-associate',
    pathSlug: 'demo-web-security',
    title: 'Web Security Associate — Practical Assessment',
    description:
      'Bài thi thực hành 6 giờ: phân tích xác thực, phân quyền đối tượng và dữ liệu ứng dụng trong hai target cô lập. Đề này là bản nháp cho đến khi image lab được xây dựng và kiểm chứng.',
    durationHours: 6,
    passingScore: 75,
    targets: [
      { name: 'portal', image: 'cyberforce/demo-exam-web-portal:1.0' },
      { name: 'api', image: 'cyberforce/demo-exam-web-api:1.0' },
    ],
    objectives: [
      {
        targetName: 'portal',
        title: 'Xác định cấu hình phiên',
        description: 'Kiểm tra cookie phiên trong ứng dụng portal và tìm cờ ở cấu hình tương ứng.',
        points: 20,
        flag: 'CF{exam_web_session_2026}',
      },
      {
        targetName: 'portal',
        title: 'Phân tích luồng đăng nhập',
        description: 'Đối chiếu log và trạng thái đăng nhập để tìm cờ của luồng xác thực.',
        points: 25,
        flag: 'CF{exam_web_auth_2026}',
      },
      {
        targetName: 'api',
        title: 'Rà soát quyền đối tượng',
        description: 'Xác minh cách API kiểm tra quyền đối với từng tài nguyên và lấy cờ.',
        points: 30,
        flag: 'CF{exam_web_object_2026}',
      },
      {
        targetName: 'api',
        title: 'Bảo vệ truy vấn dữ liệu',
        description: 'Tìm bằng chứng về cách API ràng buộc tham số truy vấn và lấy cờ.',
        points: 25,
        flag: 'CF{exam_web_query_2026}',
      },
    ],
  },
  {
    slug: 'demo-soc-incident-response',
    pathSlug: 'demo-soc-analyst',
    title: 'SOC Incident Response — Practical Assessment',
    description:
      'Bài thi thực hành 6 giờ: xây timeline từ endpoint và log mạng, xác định tài khoản bị ảnh hưởng và quyết định cô lập. Đề được giữ ở trạng thái nháp cho đến khi target hoạt động.',
    durationHours: 6,
    passingScore: 75,
    targets: [
      { name: 'endpoint', image: 'cyberforce/demo-exam-soc-endpoint:1.0' },
      { name: 'loghub', image: 'cyberforce/demo-exam-soc-loghub:1.0' },
    ],
    objectives: [
      {
        targetName: 'endpoint',
        title: 'Tìm cây tiến trình',
        description: 'Phân tích sự kiện tiến trình trên endpoint để thu thập cờ.',
        points: 25,
        flag: 'CF{exam_soc_process_2026}',
      },
      {
        targetName: 'endpoint',
        title: 'Bảo toàn dữ liệu dễ mất',
        description: 'Đọc hướng dẫn thu thập live evidence và tìm cờ trong dấu vết.',
        points: 20,
        flag: 'CF{exam_soc_memory_2026}',
      },
      {
        targetName: 'loghub',
        title: 'Ghép timeline',
        description: 'Chuẩn hóa timestamp và liên kết sự kiện đăng nhập với lưu lượng.',
        points: 30,
        flag: 'CF{exam_soc_timeline_2026}',
      },
      {
        targetName: 'loghub',
        title: 'Xác định điểm chặn',
        description: 'Đối chiếu IOC và log để xác định biện pháp khoanh vùng.',
        points: 25,
        flag: 'CF{exam_soc_contain_2026}',
      },
    ],
  },
  {
    slug: 'demo-cloud-security-practitioner',
    pathSlug: 'demo-cloud-security',
    title: 'Cloud Security Practitioner — Practical Assessment',
    description:
      'Bài thi thực hành 12 giờ: rà quyền IAM, cấu hình container và dấu vết pipeline trong môi trường mô phỏng. Chưa công bố khi image chưa có trên host.',
    durationHours: 12,
    passingScore: 75,
    targets: [
      { name: 'workload', image: 'cyberforce/demo-exam-cloud-workload:1.0' },
      { name: 'pipeline', image: 'cyberforce/demo-exam-cloud-pipeline:1.0' },
    ],
    objectives: [
      {
        targetName: 'workload',
        title: 'Giới hạn quyền bucket',
        description: 'Đọc policy được cấp cho workload và tìm cờ của quyền tài nguyên.',
        points: 25,
        flag: 'CF{exam_cloud_iam_2026}',
      },
      {
        targetName: 'workload',
        title: 'Đánh giá secret runtime',
        description: 'Tìm secret bị đóng gói sai và cờ của biện pháp khắc phục.',
        points: 25,
        flag: 'CF{exam_cloud_secret_2026}',
      },
      {
        targetName: 'pipeline',
        title: 'Rà image container',
        description: 'Đối chiếu thành phần image và cảnh báo bảo mật để tìm cờ.',
        points: 25,
        flag: 'CF{exam_cloud_image_2026}',
      },
      {
        targetName: 'pipeline',
        title: 'Thiết lập security gate',
        description: 'Kiểm tra trình tự build/release và tìm cờ của điểm kiểm soát.',
        points: 25,
        flag: 'CF{exam_cloud_gate_2026}',
      },
    ],
  },
] as const;
