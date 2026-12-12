'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ctfApi, kothApi, type CtfEventSummary, type KothArena } from '@/lib/api';
import { useAuthStore } from '@/lib/auth-store';

export default function ArenaPage() {
  const { accessToken, isLoading: authLoading } = useAuthStore();
  const [events, setEvents] = useState<CtfEventSummary[]>([]);
  const [arenas, setArenas] = useState<KothArena[]>([]);
  const [kothError, setKothError] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    ctfApi
      .list()
      .then(({ data }) => {
        if (active) setEvents(data);
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : 'Không tải được giải CTF.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!accessToken) return;
    let active = true;
    const refresh = () =>
      void kothApi
        .list(accessToken)
        .then(({ data }) => {
          if (active) {
            setArenas(data);
            setKothError('');
          }
        })
        .catch(() => {
          if (active) setKothError('Không thể tải phòng KotH.');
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
      <main id="main-content" className="page-container space-y-6">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight">Đấu trường an ninh mạng</h1>
          <p className="mt-2 text-muted-foreground">
            Tham gia giải CTF hoặc tranh ngôi King of the Hill theo thời gian thực.
          </p>
        </header>
        <section className="space-y-4" aria-labelledby="ctf-heading">
          <h2 id="ctf-heading" className="text-2xl font-semibold">
            Giải CTF
          </h2>
          {loading ? (
            <p>Đang tải…</p>
          ) : error ? (
            <p role="alert" className="text-destructive">
              {error}
            </p>
          ) : events.length === 0 ? (
            <Card className="p-6">Chưa có giải CTF nào được công bố.</Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {events.map((event) => (
                <Card key={event.id} className="space-y-3 p-6">
                  <h2 className="text-xl font-semibold">{event.title}</h2>
                  <p className="text-sm text-muted-foreground">{event.description}</p>
                  <p className="text-sm">
                    {new Date(event.startsAt).toLocaleString('vi-VN')} –{' '}
                    {new Date(event.endsAt).toLocaleString('vi-VN')}
                  </p>
                  <Button asChild variant="outline">
                    <Link href={`/arena/${event.slug}`}>Xem giải đấu</Link>
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </section>
        <section className="space-y-4" aria-labelledby="koth-heading">
          <div>
            <h2 id="koth-heading" className="text-2xl font-semibold">
              King of the Hill
            </h2>
            <p className="mt-2 text-muted-foreground">
              Chiếm máy mục tiêu và giữ ngôi King để nhận 10 điểm mỗi 60 giây.
            </p>
          </div>
          {authLoading ? (
            <p role="status">Đang kiểm tra phiên đăng nhập…</p>
          ) : !accessToken ? (
            <Button asChild>
              <Link href="/login">Đăng nhập để tham gia KotH</Link>
            </Button>
          ) : kothError ? (
            <p role="alert" className="text-destructive">
              {kothError}
            </p>
          ) : arenas.length === 0 ? (
            <Card className="p-6">Chưa có phòng KotH nào được mở.</Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {arenas.map((arena) => (
                <Card key={arena.id} className="space-y-3 p-6">
                  <h3 className="text-xl font-semibold">{arena.room.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {arena.participantCount}/10 người chơi ·{' '}
                    {arena.status === 'waiting'
                      ? 'Đang chờ'
                      : Date.now() < new Date(arena.startsAt).getTime()
                        ? 'Sắp bắt đầu'
                        : 'Đang diễn ra'}
                  </p>
                  <Button asChild variant="outline">
                    <Link href={`/arena/koth/${arena.id}`}>
                      {arena.isParticipant ? 'Vào phòng đấu' : 'Xem phòng đấu'}
                    </Link>
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
