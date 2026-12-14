import { createHash } from 'node:crypto';
import { PrismaClient, type SkillAxis } from '@prisma/client';
import { caseTracks } from './seed-demo-cases.js';
import { detailedCompetitions } from './seed-demo-competitions.js';
import { demoExams } from './seed-demo-exams.js';

// Persistent, additive content for local exploration. Never delete or update user data.
const prisma = new PrismaClient();
const namespace = 'cyberforce-persistent-demo-v1';

function stableId(key: string) {
  const hex = createHash('sha256').update(`${namespace}:${key}`).digest('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-5${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

function answerHash(answer: string) {
  return createHash('sha256').update(answer).digest('hex');
}

type Lesson = {
  title: string;
  skill: SkillAxis;
  summary: string;
  practice: string;
  answer: string;
};

const tracks: Array<{
  slug: string;
  title: string;
  category: string;
  difficulty: string;
  description: string;
  lessons: Lesson[];
}> = [
  {
    slug: 'web-security',
    title: 'Web Security Foundations',
    category: 'Offense',
    difficulty: 'Beginner',
    description:
      'Từ kiểm tra HTTP đến xác thực, truy vấn dữ liệu và phòng chống lỗ hổng ứng dụng web.',
    lessons: [
      {
        title: 'HTTP Request Anatomy',
        skill: 'web',
        summary: 'Phân biệt method, path, header, cookie và body trong một request.',
        practice: 'Header nào thường gửi cookie phiên từ trình duyệt?',
        answer: 'Cookie',
      },
      {
        title: 'Authentication Sessions',
        skill: 'web',
        summary: 'Đánh giá cookie phiên, thời hạn và thuộc tính bảo vệ.',
        practice: 'Thuộc tính cookie nào ngăn JavaScript đọc giá trị phiên?',
        answer: 'HttpOnly',
      },
      {
        title: 'SQL Injection Basics',
        skill: 'web',
        summary: 'Hiểu tác động của nối chuỗi SQL và cách dùng truy vấn tham số.',
        practice: 'Biện pháp chính để tách dữ liệu đầu vào khỏi cấu trúc câu lệnh SQL là gì?',
        answer: 'prepared statement',
      },
      {
        title: 'Cross Site Scripting',
        skill: 'web',
        summary: 'Nhận diện context HTML, attribute và JavaScript khi hiển thị dữ liệu.',
        practice:
          'Biện pháp nào cần áp dụng theo context trước khi hiển thị dữ liệu không tin cậy?',
        answer: 'output encoding',
      },
      {
        title: 'Access Control Review',
        skill: 'web',
        summary: 'Thử truy cập tài nguyên của người dùng khác và kiểm tra ở phía server.',
        practice: 'Kiểm tra quyền truy cập đối tượng phải được thực hiện ở đâu?',
        answer: 'server',
      },
    ],
  },
  {
    slug: 'soc-analyst',
    title: 'SOC Analyst Essentials',
    category: 'Defense',
    difficulty: 'Beginner',
    description: 'Triage cảnh báo, đọc log và điều tra dấu vết theo quy trình SOC.',
    lessons: [
      {
        title: 'Security Event Triage',
        skill: 'defensive',
        summary: 'Xác định mức ưu tiên theo tác động, độ tin cậy và phạm vi ảnh hưởng.',
        practice: 'Sau khi nhận cảnh báo, bước đầu tiên là xác minh điều gì?',
        answer: 'validity',
      },
      {
        title: 'Authentication Log Review',
        skill: 'defensive',
        summary: 'Nhận diện chuỗi đăng nhập thất bại và đăng nhập thành công bất thường.',
        practice: 'Nhiều lần đăng nhập sai liên tiếp là dấu hiệu thường gặp của kỹ thuật nào?',
        answer: 'brute force',
      },
      {
        title: 'Network Indicators',
        skill: 'network',
        summary: 'Liên kết IP nguồn, cổng đích và thời gian trong điều tra lưu lượng.',
        practice: 'Bộ ba nguồn, đích và cổng thuộc loại dữ liệu nào?',
        answer: 'network flow',
      },
      {
        title: 'Incident Timeline',
        skill: 'forensics',
        summary: 'Sắp xếp sự kiện theo cùng múi giờ để tái dựng chuỗi tấn công.',
        practice: 'Chuẩn thời gian phổ biến để hợp nhất log đa hệ thống là gì?',
        answer: 'UTC',
      },
      {
        title: 'Containment Decisions',
        skill: 'defensive',
        summary: 'Cô lập máy bị xâm nhập mà vẫn bảo toàn chứng cứ cần thiết.',
        practice: 'Khi nghi máy chủ bị xâm nhập, hành động nào hạn chế lan rộng?',
        answer: 'isolate host',
      },
    ],
  },
  {
    slug: 'cloud-security',
    title: 'Cloud & DevSecOps',
    category: 'Cloud',
    difficulty: 'Intermediate',
    description: 'Quyền cloud, secret, image container và kiểm soát trong pipeline.',
    lessons: [
      {
        title: 'IAM Least Privilege',
        skill: 'cloud_devsecops',
        summary: 'Giới hạn quyền theo hành động và tài nguyên thực sự cần dùng.',
        practice: 'Nguyên tắc cấp quyền tối thiểu có tên tiếng Anh là gì?',
        answer: 'least privilege',
      },
      {
        title: 'Secret Management',
        skill: 'cloud_devsecops',
        summary: 'Tránh đưa khóa truy cập vào git, image hoặc log ứng dụng.',
        practice: 'Nơi phù hợp để lưu credential runtime là gì?',
        answer: 'secret manager',
      },
      {
        title: 'Container Image Review',
        skill: 'cloud_devsecops',
        summary: 'Kiểm tra provenance, package và CVE trước khi triển khai.',
        practice: 'Danh sách thành phần phần mềm trong image thường viết tắt là gì?',
        answer: 'SBOM',
      },
      {
        title: 'Pipeline Security Gates',
        skill: 'cloud_devsecops',
        summary: 'Đặt kiểm tra dependency và secret trong CI trước khi phát hành.',
        practice: 'Kiểm tra bảo mật tự động nên chạy trước hay sau khi release?',
        answer: 'before release',
      },
      {
        title: 'Kubernetes Network Policy',
        skill: 'cloud_devsecops',
        summary: 'Giới hạn luồng vào/ra của pod theo namespace và label.',
        practice: 'Đối tượng Kubernetes dùng để giới hạn kết nối pod là gì?',
        answer: 'NetworkPolicy',
      },
    ],
  },
  {
    slug: 'network-pentest',
    title: 'Network Pentest Workflow',
    category: 'Pentest',
    difficulty: 'Intermediate',
    description: 'Khảo sát có phạm vi, xác định dịch vụ và báo cáo rủi ro mạng.',
    lessons: [
      {
        title: 'Rules of Engagement',
        skill: 'network',
        summary: 'Ghi rõ tài sản trong phạm vi, thời gian và kỹ thuật được phép.',
        practice: 'Tài liệu xác nhận phạm vi và giới hạn kiểm thử gọi là gì?',
        answer: 'rules of engagement',
      },
      {
        title: 'Service Discovery',
        skill: 'network',
        summary: 'Liên kết cổng mở với dịch vụ thực tế và phiên bản quan sát được.',
        practice: 'Cổng TCP mặc định của SSH là số nào?',
        answer: '22',
      },
      {
        title: 'TLS Configuration',
        skill: 'crypto',
        summary: 'Đánh giá chứng chỉ, giao thức và cipher suite đang bật.',
        practice: 'Giao thức bảo vệ kết nối HTTPS hiện đại là gì?',
        answer: 'TLS',
      },
      {
        title: 'Vulnerability Validation',
        skill: 'network',
        summary: 'Xác minh phát hiện quét tự động bằng bằng chứng có thể lặp lại.',
        practice: 'Một phát hiện chỉ dựa vào banner nên được làm gì trước khi báo cáo?',
        answer: 'validate',
      },
      {
        title: 'Risk Reporting',
        skill: 'network',
        summary: 'Mô tả tác động, bằng chứng và hướng khắc phục theo mức ưu tiên.',
        practice: 'Báo cáo lỗ hổng cần có bằng chứng và điều gì để đội vận hành xử lý?',
        answer: 'remediation',
      },
    ],
  },
  {
    slug: 'digital-forensics',
    title: 'Digital Forensics & Response',
    category: 'Defense',
    difficulty: 'Intermediate',
    description: 'Thu thập, bảo toàn và phân tích chứng cứ trong ứng phó sự cố.',
    lessons: [
      {
        title: 'Evidence Handling',
        skill: 'forensics',
        summary: 'Ghi nhận nguồn gốc và người đã tiếp xúc với chứng cứ.',
        practice: 'Nhật ký chuyển giao chứng cứ gọi là gì?',
        answer: 'chain of custody',
      },
      {
        title: 'Disk Image Integrity',
        skill: 'forensics',
        summary: 'Tạo hash trước và sau khi sao chép để kiểm tra toàn vẹn.',
        practice: 'Hàm băm phổ biến để xác minh ảnh đĩa là gì?',
        answer: 'SHA-256',
      },
      {
        title: 'Memory Acquisition',
        skill: 'forensics',
        summary: 'Ưu tiên dữ liệu dễ mất trước khi tắt máy và thu thập ổ đĩa.',
        practice: 'RAM là chứng cứ volatile hay non-volatile?',
        answer: 'volatile',
      },
      {
        title: 'Windows Event Logs',
        skill: 'windows_ad',
        summary: 'Đối chiếu đăng nhập, tạo tiến trình và thay đổi quyền trên Windows.',
        practice: 'Windows Event ID thường dùng cho đăng nhập thành công là gì?',
        answer: '4624',
      },
      {
        title: 'Response Lessons Learned',
        skill: 'defensive',
        summary: 'Tổng kết root cause, thời gian phát hiện và hành động phòng ngừa.',
        practice: 'Buổi tổng kết sau sự cố thường được gọi là gì?',
        answer: 'postmortem',
      },
    ],
  },
  {
    slug: 'crypto-basics',
    title: 'Applied Cryptography',
    category: 'Cloud',
    difficulty: 'Beginner',
    description: 'Hash, mã hóa, chữ ký số và kiểm tra chứng chỉ theo ngữ cảnh ứng dụng.',
    lessons: [
      {
        title: 'Hash Functions',
        skill: 'crypto',
        summary: 'Phân biệt hash một chiều với mã hóa có thể giải mã.',
        practice: 'SHA-256 tạo digest dài bao nhiêu bit?',
        answer: '256',
      },
      {
        title: 'Password Storage',
        skill: 'crypto',
        summary: 'Sử dụng salt và thuật toán chậm phù hợp cho mật khẩu.',
        practice: 'Argon2id là thuật toán dùng để lưu loại dữ liệu nào?',
        answer: 'password',
      },
      {
        title: 'Symmetric Encryption',
        skill: 'crypto',
        summary: 'Dùng khóa bí mật chung và nonce không lặp trong mã hóa dữ liệu.',
        practice: 'AES là mã hóa đối xứng hay bất đối xứng?',
        answer: 'symmetric',
      },
      {
        title: 'Digital Signatures',
        skill: 'crypto',
        summary: 'Xác thực nguồn gốc và toàn vẹn bằng khóa công khai.',
        practice: 'Khóa nào được dùng để kiểm tra chữ ký số?',
        answer: 'public key',
      },
      {
        title: 'Certificate Validation',
        skill: 'crypto',
        summary: 'Kiểm tra chuỗi tin cậy, hostname, hạn dùng và trạng thái thu hồi.',
        practice: 'Thuộc tính nào phải khớp tên miền truy cập khi xác minh TLS?',
        answer: 'hostname',
      },
    ],
  },
];

const competitions = [
  {
    slug: 'demo-web-defense-cup',
    title: 'Web Defense Cup',
    description: 'Giải CTF thực hành phân tích web, quyền truy cập và log bảo mật.',
    challenges: [
      [
        'HTTP Header Hunt',
        'Tìm header bảo vệ cookie phiên trong tài liệu HTTP.',
        100,
        'CF{demo_http_only}',
      ],
      [
        'SQL Query Boundary',
        'Xác định biện pháp tách dữ liệu khỏi câu lệnh truy vấn.',
        150,
        'CF{demo_prepared_statement}',
      ],
      [
        'Access Review',
        'Kiểm tra quyền truy cập ở phía server cho từng tài nguyên.',
        200,
        'CF{demo_object_authorization}',
      ],
    ],
  },
  {
    slug: 'demo-blue-team-cup',
    title: 'Blue Team Investigation Cup',
    description: 'Giải CTF điều tra sự cố, xác thực chứng cứ và xử lý cảnh báo.',
    challenges: [
      [
        'Suspicious Login',
        'Điều tra chuỗi đăng nhập thất bại liên tiếp.',
        100,
        'CF{demo_brute_force}',
      ],
      [
        'Evidence Hash',
        'Đối chiếu SHA-256 của bản sao chứng cứ.',
        150,
        'CF{demo_evidence_integrity}',
      ],
      [
        'Incident Timeline',
        'Sắp xếp sự kiện theo cùng chuẩn thời gian.',
        200,
        'CF{demo_utc_timeline}',
      ],
    ],
  },
  {
    slug: 'demo-cloud-review-cup',
    title: 'Cloud Configuration Review Cup',
    description: 'Thử thách đọc cấu hình IAM, container và CI từ tình huống mô phỏng.',
    challenges: [
      [
        'Wildcard Resource',
        'Policy S3 có Resource=*; tìm nguyên tắc cần áp dụng.',
        100,
        'CF{demo_least_privilege}',
      ],
      [
        'Secret in Image',
        'Dockerfile COPY .env vào image; xác định thao tác cần làm với khóa đã lộ.',
        150,
        'CF{demo_rotate_secret}',
      ],
      [
        'Privileged Job',
        'Job xử lý tài liệu bật privileged=true; tìm hướng giảm quyền.',
        200,
        'CF{demo_drop_privilege}',
      ],
      [
        'Missing Build Gate',
        'Pipeline build → deploy thiếu bước rà dependency.',
        250,
        'CF{demo_scan_before_deploy}',
      ],
    ],
  },
  {
    slug: 'demo-forensics-cup',
    title: 'Forensic Evidence Cup',
    description: 'Thử thách bảo toàn chứng cứ, đồng bộ thời gian và đọc log Windows.',
    challenges: [
      [
        'Matching Digest',
        'Hash nguồn và bản sao khớp nhau; xác định thuộc tính được kiểm tra.',
        100,
        'CF{demo_integrity}',
      ],
      ['Timeline Offset', 'Ghép timestamp UTC và +07:00 về cùng chuẩn.', 150, 'CF{demo_utc}'],
      [
        'Live Memory',
        'Máy đang bật; ưu tiên dữ liệu dễ mất trước khi tắt.',
        200,
        'CF{demo_volatile_evidence}',
      ],
      ['Windows Logon', 'Event ID 4624 biểu thị đăng nhập thành công.', 250, 'CF{demo_4624}'],
    ],
  },
] as const;

async function main() {
  if (process.env.SEED_DEMO_CONFIRM !== 'persistent-local-demo') {
    throw new Error('Set SEED_DEMO_CONFIRM=persistent-local-demo before seeding');
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Persistent demo seed is disabled in production');
  }

  let createdPaths = 0;
  let createdModules = 0;
  let createdRooms = 0;
  let createdTasks = 0;
  let createdQuestions = 0;
  let createdEvents = 0;
  let createdChallenges = 0;
  let createdExams = 0;
  let createdExamTargets = 0;
  let createdExamObjectives = 0;

  for (const [pathIndex, track] of tracks.entries()) {
    const pathSlug = `demo-${track.slug}`;
    let path = await prisma.learningPath.findUnique({ where: { slug: pathSlug } });
    if (!path) {
      path = await prisma.learningPath.create({
        data: {
          id: stableId(`path:${pathSlug}`),
          slug: pathSlug,
          title: track.title,
          description: track.description,
          category: track.category,
          difficultyLevel: track.difficulty,
          estimatedHours: 8,
          orderIndex: 100 + pathIndex,
          isPublished: true,
          status: 'published',
        },
      });
      createdPaths++;
    }
    const moduleId = stableId(`module:${pathSlug}`);
    if (!(await prisma.module.findUnique({ where: { id: moduleId } }))) {
      await prisma.module.create({
        data: {
          id: moduleId,
          pathId: path.id,
          title: 'Nền tảng và thực hành',
          orderIndex: 1,
          status: 'published',
        },
      });
      createdModules++;
    }

    for (const [index, lesson] of track.lessons.entries()) {
      const slug = `${pathSlug}-${index + 1}`;
      let room = await prisma.room.findUnique({ where: { slug } });
      if (!room) {
        room = await prisma.room.create({
          data: {
            id: stableId(`room:${slug}`),
            pathId: path.id,
            moduleId,
            moduleName: 'Nền tảng và thực hành',
            moduleOrder: 1,
            orderIndex: index + 1,
            title: lesson.title,
            slug,
            description: lesson.summary,
            difficulty: track.difficulty,
            roomType: 'walkthrough',
            targetTemplateSpec: {},
            isFree: true,
            pointsReward: 100,
            estimatedMinutes: 35,
            requiredForCapstone: true,
            publishedAt: new Date(),
            status: 'published',
          },
        });
        createdRooms++;
      }
      const taskId = stableId(`task:${slug}`);
      if (!(await prisma.task.findUnique({ where: { id: taskId } }))) {
        await prisma.task.create({
          data: {
            id: taskId,
            roomId: room.id,
            taskOrder: 1,
            title: `Phân tích: ${lesson.title}`,
            contentMdx: `## Mục tiêu\n\n${lesson.summary}\n\n## Thực hành\n\nĐọc tình huống và trả lời câu hỏi bên dưới. Ghi lại lý do lựa chọn trước khi nộp.`,
            skillTags: [lesson.skill],
            status: 'published',
          },
        });
        createdTasks++;
      }
      const questions = [
        { key: 'concept', text: lesson.practice, answer: lesson.answer, points: 60 },
        {
          key: 'check',
          text: `Nhập mã xác nhận hoàn thành bài ${index + 1} của lộ trình ${track.title}.`,
          answer: `CF{${track.slug.replaceAll('-', '_')}_${index + 1}}`,
          points: 40,
        },
      ];
      for (const question of questions) {
        const id = stableId(`question:${slug}:${question.key}`);
        if (await prisma.question.findUnique({ where: { id } })) continue;
        await prisma.question.create({
          data: {
            id,
            taskId,
            questionText: question.text,
            answerHash: answerHash(question.answer),
            flagType: 'static',
            hintTiers: [
              { tier: 1, content: `Ôn lại phần Mục tiêu của bài ${lesson.title}.` },
              {
                tier: 2,
                content:
                  question.key === 'check'
                    ? `Mẫu mã: CF{${track.slug.replaceAll('-', '_')}_N}`
                    : `Gợi ý: ${lesson.answer.slice(0, Math.min(3, lesson.answer.length))}…`,
              },
            ],
            pointsReward: question.points,
            status: 'published',
          },
        });
        createdQuestions++;
      }
    }
  }

  for (const [trackIndex, track] of caseTracks.entries()) {
    const pathSlug = `demo-case-${track.slug}`;
    let path = await prisma.learningPath.findUnique({ where: { slug: pathSlug } });
    if (!path) {
      path = await prisma.learningPath.create({
        data: {
          id: stableId(`path:${pathSlug}`),
          slug: pathSlug,
          title: track.title,
          description: track.description,
          category: track.category,
          difficultyLevel: track.difficulty,
          estimatedHours: 6,
          orderIndex: 200 + trackIndex,
          isPublished: true,
          status: 'published',
        },
      });
      createdPaths++;
    }

    for (const [caseIndex, scenario] of track.cases.entries()) {
      const moduleOrder = Math.floor(caseIndex / 2) + 1;
      const moduleTitle = moduleOrder === 1 ? 'Quan sát và xác minh' : 'Đánh giá và ứng phó';
      const moduleId = stableId(`module:${pathSlug}:${moduleOrder}`);
      if (!(await prisma.module.findUnique({ where: { id: moduleId } }))) {
        await prisma.module.create({
          data: {
            id: moduleId,
            pathId: path.id,
            title: moduleTitle,
            orderIndex: moduleOrder,
            status: 'published',
          },
        });
        createdModules++;
      }

      const slug = `${pathSlug}-${caseIndex + 1}`;
      let room = await prisma.room.findUnique({ where: { slug } });
      if (!room) {
        room = await prisma.room.create({
          data: {
            id: stableId(`room:${slug}`),
            pathId: path.id,
            moduleId,
            moduleName: moduleTitle,
            moduleOrder,
            orderIndex: caseIndex + 1,
            title: scenario.title,
            slug,
            description: scenario.context,
            difficulty: track.difficulty,
            roomType: 'walkthrough',
            targetTemplateSpec: {},
            isFree: true,
            pointsReward: 120,
            estimatedMinutes: 35,
            requiredForCapstone: false,
            publishedAt: new Date(),
            status: 'published',
          },
        });
        createdRooms++;
      }

      const tasks = [
        {
          key: 'observe',
          title: 'Đọc chứng cứ',
          content: `## Tình huống\n\n${scenario.context}\n\n## Chứng cứ mô phỏng\n\n\`\`\`text\n${scenario.evidence}\n\`\`\`\n\nGhi lại trường hoặc sự kiện hỗ trợ câu trả lời. Dữ liệu là giả lập; các địa chỉ IP dùng dải dành cho tài liệu.`,
          question: scenario.observation,
          answer: scenario.observationAnswer,
          hint: 'Tìm trực tiếp trong khối chứng cứ: tên trường, giá trị hoặc quan hệ giữa các dòng.',
        },
        {
          key: 'decide',
          title: 'Đưa ra quyết định',
          content: `## Bối cảnh quyết định\n\n${scenario.context}\n\nDựa trên chứng cứ ở task trước, chọn kiểm soát hoặc bước xác minh phù hợp. Giải thích lựa chọn trước khi nộp.\n\n## Bài học rút ra\n\n${scenario.takeaway}`,
          question: scenario.decision,
          answer: scenario.decisionAnswer,
          hint: 'Ưu tiên kiểm soát giải quyết đúng nguyên nhân và có thể kiểm chứng được.',
        },
      ];

      for (const [taskIndex, item] of tasks.entries()) {
        const taskId = stableId(`task:${slug}:${item.key}`);
        if (!(await prisma.task.findUnique({ where: { id: taskId } }))) {
          await prisma.task.create({
            data: {
              id: taskId,
              roomId: room.id,
              taskOrder: taskIndex + 1,
              title: item.title,
              contentMdx: item.content,
              skillTags: [track.skill],
              status: 'published',
            },
          });
          createdTasks++;
        }
        const questionId = stableId(`question:${slug}:${item.key}`);
        if (!(await prisma.question.findUnique({ where: { id: questionId } }))) {
          await prisma.question.create({
            data: {
              id: questionId,
              taskId,
              questionText: item.question,
              answerHash: answerHash(item.answer),
              flagType: 'static',
              hintTiers: [
                { tier: 1, content: item.hint },
                {
                  tier: 2,
                  content: `Đáp án gồm ${item.answer.length} ký tự (không tính khoảng trắng đầu/cuối).`,
                },
              ],
              pointsReward: 60,
              status: 'published',
            },
          });
          createdQuestions++;
        }
      }
    }
  }

  for (const blueprint of demoExams) {
    const path = await prisma.learningPath.findUniqueOrThrow({
      where: { slug: blueprint.pathSlug },
    });
    let exam = await prisma.exam.findUnique({ where: { slug: blueprint.slug } });
    if (!exam) {
      exam = await prisma.exam.create({
        data: {
          id: stableId(`exam:${blueprint.slug}`),
          pathId: path.id,
          slug: blueprint.slug,
          title: blueprint.title,
          description: blueprint.description,
          durationHours: blueprint.durationHours,
          passingScore: blueprint.passingScore,
          isPublished: false,
        },
      });
      createdExams++;
    }
    for (const [targetIndex, target] of blueprint.targets.entries()) {
      if (
        !(await prisma.examTarget.findUnique({
          where: { examId_name: { examId: exam.id, name: target.name } },
        }))
      ) {
        await prisma.examTarget.create({
          data: {
            id: stableId(`exam-target:${blueprint.slug}:${target.name}`),
            examId: exam.id,
            name: target.name,
            image: target.image,
            orderIndex: targetIndex + 1,
          },
        });
        createdExamTargets++;
      }
    }
    for (const [objectiveIndex, objective] of blueprint.objectives.entries()) {
      const id = stableId(`exam-objective:${blueprint.slug}:${objectiveIndex}`);
      if (await prisma.examObjective.findUnique({ where: { id } })) continue;
      const target = await prisma.examTarget.findUniqueOrThrow({
        where: { examId_name: { examId: exam.id, name: objective.targetName } },
      });
      await prisma.examObjective.create({
        data: {
          id,
          examId: exam.id,
          targetId: target.id,
          title: objective.title,
          description: objective.description,
          points: objective.points,
          answerHash: `sha256:${answerHash(objective.flag)}`,
          orderIndex: objectiveIndex + 1,
        },
      });
      createdExamObjectives++;
    }
  }

  for (const event of [...competitions, ...detailedCompetitions]) {
    let competition = await prisma.ctfEvent.findUnique({ where: { slug: event.slug } });
    if (!competition) {
      competition = await prisma.ctfEvent.create({
        data: {
          id: stableId(`ctf:${event.slug}`),
          slug: event.slug,
          title: event.title,
          description: event.description,
          startsAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
          endsAt: new Date(Date.now() + 5 * 365 * 24 * 60 * 60 * 1000),
          publishedAt: new Date(),
        },
      });
      createdEvents++;
    }
    for (const [index, challenge] of event.challenges.entries()) {
      const [title, description, points, flag] = Array.isArray(challenge)
        ? challenge
        : [challenge.title, challenge.description, challenge.points, challenge.flag];
      const id = stableId(`ctf-challenge:${event.slug}:${index}`);
      if (await prisma.ctfChallenge.findUnique({ where: { id } })) continue;
      await prisma.ctfChallenge.create({
        data: {
          id,
          eventId: competition.id,
          title,
          description,
          points,
          flagHash: answerHash(flag),
          orderIndex: index + 1,
        },
      });
      createdChallenges++;
    }
  }

  console.info(
    JSON.stringify({
      createdPaths,
      createdModules,
      createdRooms,
      createdTasks,
      createdQuestions,
      createdEvents,
      createdChallenges,
      createdExams,
      createdExamTargets,
      createdExamObjectives,
      totalPaths: tracks.length + caseTracks.length,
      totalRooms:
        tracks.reduce((sum, track) => sum + track.lessons.length, 0) +
        caseTracks.reduce((sum, track) => sum + track.cases.length, 0),
      totalEvents: competitions.length + detailedCompetitions.length,
      totalChallenges:
        competitions.reduce((sum, event) => sum + event.challenges.length, 0) +
        detailedCompetitions.reduce((sum, event) => sum + event.challenges.length, 0),
      totalExams: demoExams.length,
    }),
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
