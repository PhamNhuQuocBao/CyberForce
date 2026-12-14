'use client';

import Link from 'next/link';
import { Award, SearchCheck, UserRound } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/lib/auth-store';

export default function CertificatesPage() {
  const { user, isLoading } = useAuthStore();
  return (
    <>
      <Navbar />
      <main id="main-content" className="page-container space-y-8">
        <header className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-link">
            Thành tích có thể xác minh
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Chứng chỉ CyberForce</h1>
          <p className="max-w-2xl text-muted-foreground">
            Chứng chỉ được cấp sau khi vượt qua kỳ thi thực hành. Người sở hữu xem chứng chỉ trong
            hồ sơ; mọi người có thể tra cứu mã chứng chỉ để kiểm tra hiệu lực.
          </p>
        </header>
        <div className="grid gap-5 md:grid-cols-2">
          <Card className="flex flex-col gap-5 p-6">
            <Award className="h-9 w-9 text-link" aria-hidden="true" />
            <div className="space-y-2">
              <h2 className="text-xl font-semibold">Chứng chỉ của tôi</h2>
              <p className="text-sm text-muted-foreground">
                Xem danh sách chứng chỉ, điểm thi và thông tin xác thực trong hồ sơ cá nhân.
              </p>
            </div>
            {isLoading ? (
              <p role="status" className="text-sm">
                Đang kiểm tra phiên đăng nhập…
              </p>
            ) : (
              <Button asChild className="mt-auto w-fit">
                <Link href={user ? `/user/${encodeURIComponent(user.username)}` : '/login'}>
                  <UserRound className="h-4 w-4" aria-hidden="true" />
                  {user ? 'Xem hồ sơ của tôi' : 'Đăng nhập để xem'}
                </Link>
              </Button>
            )}
          </Card>
          <Card className="flex flex-col gap-5 p-6">
            <SearchCheck className="h-9 w-9 text-link" aria-hidden="true" />
            <div className="space-y-2">
              <h2 className="text-xl font-semibold">Xác thực chứng chỉ</h2>
              <p className="text-sm text-muted-foreground">
                Nhập mã trên chứng chỉ hoặc dùng mã QR để xem trạng thái và chữ ký xác thực công
                khai.
              </p>
            </div>
            <Button asChild variant="outline" className="mt-auto w-fit">
              <Link href="/verify">Tra cứu chứng chỉ</Link>
            </Button>
          </Card>
        </div>
        <p className="text-sm text-muted-foreground">
          Chưa có chứng chỉ?{' '}
          <Link className="text-link underline" href="/exams">
            Xem các kỳ thi
          </Link>
          .
        </p>
      </main>
    </>
  );
}
