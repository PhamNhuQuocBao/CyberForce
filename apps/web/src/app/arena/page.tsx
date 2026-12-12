'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { kothApi, type KothArena } from '@/lib/api';
import { useAuthStore } from '@/lib/auth-store';

export default function ArenaPage() {
  const { accessToken, isLoading } = useAuthStore();
  const [arenas, setArenas] = useState<KothArena[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!accessToken) return;
    let active = true;
    const refresh = () =>
      void kothApi
        .list(accessToken)
        .then(({ data }) => {
          if (active) {
            setArenas(data);
            setError('');
          }
        })
        .catch(() => {
          if (active) setError('Không thể tải phòng đấu.');
        });
    refresh();
    const timer = window.setInterval(refresh, 15_000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [accessToken]);
  return (
    <>
      <Navbar />
      <main id="main-content" className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            CyberForge Arena
          </p>
          <h1 className="text-3xl font-bold">King of the Hill</h1>
          <p className="text-muted-foreground">
            Chiếm máy mục tiêu và giữ ngôi King để nhận 10 điểm mỗi 60 giây.
          </p>
        </header>
        {isLoading ? (
          <p role="status">Đang kiểm tra phiên đăng nhập…</p>
        ) : !accessToken ? (
          <Button asChild>
            <Link href="/login">Đăng nhập để tham gia</Link>
          </Button>
        ) : (
          <>
            {error && (
              <p role="alert" className="rounded-lg border border-destructive p-4 text-destructive">
                {error}
              </p>
            )}
            {arenas.length === 0 ? (
              <section className="rounded-xl border bg-card p-8">
                <h2 className="text-lg font-semibold">Chưa có phòng đấu mở</h2>
                <p className="mt-2 text-muted-foreground">
                  Quay lại sau khi ban tổ chức mở trận KotH.
                </p>
              </section>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {arenas.map((arena) => (
                  <article key={arena.id} className="rounded-xl border bg-card p-6">
                    <h2 className="text-xl font-semibold">{arena.room.title}</h2>
                    <p className="mt-3 text-muted-foreground">
                      {arena.participantCount}/10 người chơi ·{' '}
                      {arena.status === 'waiting'
                        ? 'Đang chờ'
                        : Date.now() < new Date(arena.startsAt).getTime()
                          ? 'Sắp bắt đầu'
                          : 'Đang diễn ra'}
                    </p>
                    <Button asChild className="mt-6">
                      <Link href={`/arena/${arena.id}`}>
                        {arena.isParticipant ? 'Vào phòng đấu' : 'Xem phòng đấu'}
                      </Link>
                    </Button>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </>
  );
}
