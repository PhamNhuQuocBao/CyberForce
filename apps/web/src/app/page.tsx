'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, Flag, GraduationCap, ShieldCheck, Terminal } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/lib/auth-store';
import { pathsApi, type PathListItem } from '@/lib/api';

export default function HomePage() {
  const { user, isAuthenticated, accessToken, isLoading: authLoading } = useAuthStore();
  const canOpenCreator = ['creator', 'instructor', 'org_admin', 'superadmin'].includes(
    user?.role ?? '',
  );
  const [featuredPaths, setFeaturedPaths] = useState<PathListItem[]>([]);
  const [pathsLoading, setPathsLoading] = useState(true);
  const [pathsError, setPathsError] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    let active = true;
    setPathsLoading(true);
    setPathsError(false);
    pathsApi
      .listPaths(undefined, accessToken)
      .then(({ data }) => {
        if (active) setFeaturedPaths(data.filter((path) => path.roomsCount > 0).slice(0, 3));
      })
      .catch(() => {
        if (active) setPathsError(true);
      })
      .finally(() => {
        if (active) setPathsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [accessToken, authLoading]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="main-content">
        <section className="relative isolate overflow-hidden bg-brand-dark text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[url('/hero-cyber-waves.webp')] bg-cover bg-center opacity-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-dark/70 via-brand-dark/35 to-brand-dark/45"
          />
          <div className="page-container relative z-10 grid items-center gap-8 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-20">
            <div className="relative z-10">
              <p className="mb-6 inline-flex items-center gap-3 text-sm font-medium text-[#C7D7E8]">
                <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_16px_#a3ea2a]" />
                Nền tảng học tập an ninh mạng
              </p>
              <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Hiểu cách tấn công.
                <br />
                Xây năng lực phòng thủ.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#C7D7E8] sm:text-lg">
                Kết nối kiến thức, thực hành và đánh giá kỹ năng trong một hành trình học tập rõ
                ràng.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href={isAuthenticated ? '/paths' : '/register'}>
                    {isAuthenticated ? 'Tiếp tục học' : 'Bắt đầu học'}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Link
                  href="/paths"
                  className="inline-flex min-h-12 items-center px-4 text-sm font-medium text-white underline underline-offset-4"
                >
                  Xem lộ trình
                </Link>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#C7D7E8]">
                <span>Học theo lộ trình</span>
                <span aria-hidden="true" className="text-primary">
                  ✦
                </span>
                <span>Thực hành trong lab</span>
                <span aria-hidden="true" className="text-primary">
                  ✦
                </span>
                <span>Theo dõi tiến độ</span>
              </div>
            </div>
            <div className="relative mx-auto h-[340px] w-full max-w-[580px] sm:h-[460px] md:h-[540px]">
              <div
                aria-hidden="true"
                className="absolute inset-[12%] rounded-full bg-cyan-400/10 blur-3xl"
              />
              <Image
                src="/home-cyber-illustration.webp"
                alt="Minh họa mạng máy chủ dùng trong môi trường thực hành an ninh mạng"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="hero-illustration-float object-contain drop-shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>
          <div className="relative z-10 border-t border-white/10 bg-[#132237]/80">
            <div className="mx-auto grid max-w-6xl gap-0 px-4 sm:px-6 md:grid-cols-3">
              {[
                ['01', 'Học có định hướng', 'Bài học theo chủ đề và độ khó'],
                ['02', 'Thực hành theo nhiệm vụ', 'Áp dụng kiến thức trong phòng lab'],
                ['03', 'Ghi nhận năng lực', 'Theo dõi tiến độ và thành tích'],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="flex gap-4 border-b border-white/10 py-5 last:border-b-0 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0"
                >
                  <span className="font-mono text-sm text-primary">{number}</span>
                  <div>
                    <p className="font-medium">{title}</p>
                    <p className="mt-1 text-sm text-[#B8C1D1]">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section
          className="page-container space-y-8 py-16 md:py-20"
          aria-labelledby="featured-heading"
        >
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#486B16] dark:text-primary">
                Bắt đầu từ đây
              </p>
              <h2
                id="featured-heading"
                className="text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Lộ trình học đang mở
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Chọn một hướng học phù hợp, đi từ kiến thức nền đến các bài thực hành theo từng chủ
                đề.
              </p>
            </div>
            <Link
              href="/paths"
              className="inline-flex items-center gap-2 text-sm font-semibold text-link"
            >
              Xem tất cả lộ trình <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {pathsLoading ? (
            <p role="status" className="border-t py-8 text-muted-foreground">
              Đang tải lộ trình…
            </p>
          ) : pathsError || featuredPaths.length === 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-5 rounded-card border bg-card p-6">
              <p className="max-w-xl text-sm leading-7 text-muted-foreground">
                {pathsError
                  ? 'Chưa tải được lộ trình nổi bật. Bạn có thể mở danh mục để thử lại.'
                  : 'Chưa có lộ trình nổi bật được công bố. Hãy xem danh mục khi có nội dung mới.'}
              </p>
              <Button asChild variant="outline">
                <Link href="/paths">Mở danh mục</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {featuredPaths.map((path, index) => (
                <article
                  key={path.id}
                  className="group flex min-h-80 flex-col overflow-hidden rounded-card border bg-card transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-dark/10"
                >
                  <div
                    className={`relative flex h-36 items-end overflow-hidden p-5 ${path.category === 'Defense' ? 'bg-gradient-to-br from-[#132842] via-[#1d5560] to-[#123638]' : 'bg-gradient-to-br from-[#162337] via-[#254d56] to-[#143324]'}`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -right-6 -top-16 h-52 w-52 rounded-full border border-cyan-300/30 shadow-[0_0_0_22px_rgba(103,232,249,0.06),0_0_0_56px_rgba(103,232,249,0.04)]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-20 left-12 h-40 w-40 rotate-45 border border-primary/30"
                    />
                    {path.category === 'Defense' ? (
                      <ShieldCheck
                        aria-hidden="true"
                        className="relative h-12 w-12 text-cyan-200"
                        strokeWidth={1.2}
                      />
                    ) : (
                      <Terminal
                        aria-hidden="true"
                        className="relative h-12 w-12 text-primary"
                        strokeWidth={1.2}
                      />
                    )}
                    <span className="ml-auto font-mono text-xs text-white/70">
                      PATH / 0{index + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-5 flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      <span>
                        {path.category} · {path.difficultyLevel}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight">{path.title}</h3>
                    {path.description && (
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
                        {path.description}
                      </p>
                    )}
                    <div className="mt-auto flex items-center justify-between gap-3 pt-8 text-sm">
                      <span className="text-muted-foreground">
                        {path.roomsCount} phòng · {path.estimatedHours} giờ
                      </span>
                      <Link
                        href={`/paths/${encodeURIComponent(path.slug)}`}
                        className="inline-flex items-center gap-1 font-semibold text-link"
                      >
                        Khám phá{' '}
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="bg-muted/60" aria-labelledby="steps-heading">
          <div className="page-container py-16 md:py-20">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#486B16] dark:text-primary">
              Cách học
            </p>
            <h2
              id="steps-heading"
              className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Một hành trình rõ ràng, từng bước thực hành
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {[
                {
                  number: '01',
                  icon: BookOpen,
                  title: 'Chọn bài',
                  description: 'Chọn lộ trình và bài học theo chủ đề, độ khó và mục tiêu của bạn.',
                },
                {
                  number: '02',
                  icon: Terminal,
                  title: 'Thực hành',
                  description: 'Đọc nội dung, làm nhiệm vụ và áp dụng kiến thức trong phòng lab.',
                },
                {
                  number: '03',
                  icon: Flag,
                  title: 'Hoàn thành task',
                  description: 'Nộp đáp án, theo dõi tiến độ và biết bước học tiếp theo.',
                },
              ].map(({ number, icon: Icon, title, description }) => (
                <div key={number} className="border-t border-foreground/20 pt-5">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
                    <span className="font-mono text-sm">{number}</span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold">{title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-muted-foreground">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="labs" className="page-container py-16 md:py-24" aria-labelledby="labs-heading">
          <div className="grid overflow-hidden rounded-card bg-brand-dark text-white md:grid-cols-2">
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Thực hành có mục tiêu
              </p>
              <h2
                id="labs-heading"
                className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl"
              >
                Kiến thức đi cùng trải nghiệm thực tế.
              </h2>
              <p className="mt-5 max-w-lg leading-7 text-[#C7D7E8]">
                Mỗi phòng kết hợp nội dung hướng dẫn, nhiệm vụ và câu hỏi. Với phòng thực hành, bạn
                có thể khởi động môi trường lab để áp dụng điều vừa học.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-[#E3EDF5]">
                <li className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" /> Nội dung
                  được chia thành từng task
                </li>
                <li className="flex items-center gap-3">
                  <Terminal className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" /> Môi
                  trường lab dành riêng cho bài thực hành
                </li>
                <li className="flex items-center gap-3">
                  <Flag className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" /> Nộp đáp án
                  và theo dõi tiến độ
                </li>
              </ul>
              <Link
                href="/paths"
                className="mt-10 inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary underline underline-offset-4"
              >
                Khám phá phòng học <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="relative min-h-[320px] md:min-h-[540px]">
              <Image
                src="/home-lab-workstation.webp"
                alt="Minh họa không gian thực hành với máy tính và sơ đồ mạng"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 to-transparent md:bg-gradient-to-r md:from-brand-dark/20"
              />
            </div>
          </div>
        </section>

        <section
          className="page-container space-y-9 pb-16 md:pb-24"
          aria-labelledby="experience-heading"
        >
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#486B16] dark:text-primary">
              Đi xa hơn bài học
            </p>
            <h2
              id="experience-heading"
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Thử thách bản thân. Ghi nhận thành quả.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article
              id="arena"
              className="relative flex min-h-[360px] flex-col overflow-hidden rounded-card bg-[#17253A] p-8 text-white sm:p-10"
            >
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-cyan-300/25 shadow-[0_0_0_35px_rgba(103,232,249,0.05),0_0_0_90px_rgba(103,232,249,0.03)]"
              />
              <ShieldCheck
                className="relative h-9 w-9 text-primary"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <p className="relative mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                CTF · King of the Hill
              </p>
              <h3 className="relative mt-3 text-2xl font-semibold">Đấu trường an ninh mạng</h3>
              <p className="relative mt-4 max-w-md leading-7 text-[#C7D7E8]">
                Giải thử thách trong CTF hoặc tranh quyền kiểm soát ở King of the Hill khi có sự
                kiện đang mở.
              </p>
              <Link
                href="/arena"
                className="relative mt-auto inline-flex w-fit items-center gap-2 pt-8 text-sm font-semibold text-primary underline underline-offset-4"
              >
                Xem đấu trường <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
            <article
              id="certs"
              className="relative flex min-h-[360px] flex-col overflow-hidden rounded-card border bg-card p-8 sm:p-10"
            >
              <div
                aria-hidden="true"
                className="absolute -right-14 -top-16 h-64 w-64 rotate-12 rounded-[48px] border border-[#486B16]/20 bg-primary/5"
              />
              <GraduationCap
                className="relative h-9 w-9 text-[#486B16] dark:text-primary"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <p className="relative mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-[#486B16] dark:text-primary">
                Hồ sơ · Chứng chỉ
              </p>
              <h3 className="relative mt-3 text-2xl font-semibold">Thành quả có thể xác minh</h3>
              <p className="relative mt-4 max-w-md leading-7 text-muted-foreground">
                Theo dõi kỹ năng trong hồ sơ cá nhân. Với chứng chỉ đã được cấp, người xem có thể
                tra cứu mã xác thực công khai.
              </p>
              <Link
                href="/verify"
                className="relative mt-auto inline-flex w-fit items-center gap-2 pt-8 text-sm font-semibold text-link"
              >
                Tra cứu chứng chỉ <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </section>

        <section id="creator-studio" className="border-t bg-card" aria-labelledby="creator-heading">
          <div className="page-container flex flex-col justify-between gap-8 py-12 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#486B16] dark:text-primary">
                Đóng góp nội dung
              </p>
              <h2 id="creator-heading" className="text-2xl font-semibold tracking-tight">
                Chia sẻ kiến thức cùng cộng đồng
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Creator có thể soạn bài lab, chạy thử và gửi nội dung để quản trị viên duyệt trước
                khi công bố. Nếu bạn đang học, hãy mở menu tài khoản để đăng ký trở thành Creator.
              </p>
            </div>
            {(!isAuthenticated || canOpenCreator) && (
              <Button asChild variant="outline">
                <Link href={canOpenCreator ? '/creator' : '/login'}>
                  {canOpenCreator ? 'Mở Creator Studio' : 'Đăng nhập để đóng góp'}
                </Link>
              </Button>
            )}
          </div>
        </section>

        <section className="bg-brand-dark text-white" aria-labelledby="home-cta-heading">
          <div className="page-container flex flex-col justify-between gap-8 py-14 md:flex-row md:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                Bước tiếp theo
              </p>
              <h2 id="home-cta-heading" className="text-3xl font-semibold tracking-tight">
                Bắt đầu từ bài học đầu tiên.
              </h2>
              <p className="mt-3 text-[#B8C1D1]">
                Chọn một lộ trình và đi tiếp theo nhịp học của bạn.
              </p>
            </div>
            <Button asChild size="lg">
              <Link href="/paths">
                Xem lộ trình <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-4 py-6 text-sm text-muted-foreground sm:px-6">
          <Link href="/" className="inline-flex items-center text-base">
            <BrandLogo size={24} />
          </Link>
          <span>Học tập · Thực hành · Phát triển năng lực</span>
        </div>
      </footer>
    </div>
  );
}
