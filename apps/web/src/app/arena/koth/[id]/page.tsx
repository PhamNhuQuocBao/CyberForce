'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { API_BASE_URL, ApiError, kothApi, type KothArena, type KothScore } from '@/lib/api';
import { useAuthStore } from '@/lib/auth-store';

function clock(ms: number) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;
}

export default function MatchPage() {
  const { id } = useParams<{ id: string }>();
  const { accessToken, isLoading, user } = useAuthStore();
  const [arena, setArena] = useState<KothArena | null>(null);
  const [scores, setScores] = useState<KothScore[]>([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(Date.now);
  const [lastTick, setLastTick] = useState('');
  const refresh = useCallback(async () => {
    if (!accessToken) return;
    try {
      const result = await kothApi.detail(id, accessToken);
      setArena(result.data);
      if (result.data.isParticipant) setScores((await kothApi.scoreboard(id, accessToken)).data);
      setError('');
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : 'Không thể tải trận đấu.');
    }
  }, [id, accessToken]);
  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => void refresh(), 10_000);
    return () => window.clearInterval(timer);
  }, [refresh]);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!accessToken || !arena?.isParticipant) return;
    let active = true;
    let socket: WebSocket | undefined;
    void kothApi
      .ticket(id, accessToken)
      .then(({ data }) => {
        if (!active) return;
        const endpoint = `${API_BASE_URL.replace(/^http/, 'ws').replace(/\/api\/v1\/?$/, '')}/ws/arena/koth/${encodeURIComponent(id)}`;
        socket = new WebSocket(endpoint, ['cf-koth-scoreboard', data.ticket]);
        socket.onmessage = (event) => {
          const message = JSON.parse(event.data) as {
            type: string;
            data: KothScore[] | { scores: KothScore[]; status: string; tickNumber: number };
          };
          if (message.type === 'KOTH_SCOREBOARD' && Array.isArray(message.data))
            setScores(message.data);
          if (message.type === 'KOTH_TICK_UPDATE' && !Array.isArray(message.data)) {
            setScores(message.data.scores);
            setLastTick(
              `Tick ${message.data.tickNumber}: ${message.data.status === 'credited' ? 'Đã cộng điểm' : 'Không có điểm'}`,
            );
          }
        };
      })
      .catch(() => {
        /* Polling remains available. */
      });
    return () => {
      active = false;
      socket?.close();
    };
  }, [id, accessToken, arena?.isParticipant]);
  async function join() {
    if (!accessToken) return;
    setBusy(true);
    try {
      setArena((await kothApi.join(id, accessToken)).data);
      await refresh();
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : 'Không thể tham gia phòng đấu.');
    } finally {
      setBusy(false);
    }
  }
  const start = arena ? new Date(arena.startsAt).getTime() : 0;
  const end = arena ? new Date(arena.endsAt).getTime() : 0;
  const live = arena?.status !== 'waiting' && now >= start && now < end;
  return (
    <>
      <Navbar />
      <main id="main-content" className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <Link href="/arena" className="text-link inline-flex min-h-11 items-center">
          ← Sảnh KotH
        </Link>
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
            {!arena ? (
              <p role="status">Đang tải trận đấu…</p>
            ) : (
              <>
                <header className="rounded-xl border bg-card p-6">
                  <p className="text-sm font-semibold uppercase tracking-widest text-primary">
                    King of the Hill
                  </p>
                  <h1 className="mt-2 text-3xl font-bold">{arena.room.title}</h1>
                  <p className="mt-3 text-muted-foreground">
                    {arena.participants?.length ?? arena.participantCount}/10 người chơi ·{' '}
                    {arena.status === 'waiting'
                      ? 'Chờ đủ 4 người'
                      : live
                        ? 'Trận đang diễn ra'
                        : now < start
                          ? 'Sắp bắt đầu'
                          : 'Đã kết thúc'}
                  </p>
                  <p className="mt-5 font-mono text-4xl font-bold tabular-nums">
                    {arena.status === 'waiting'
                      ? '45:00'
                      : clock((now < start ? start : end) - now)}
                  </p>
                </header>
                {!arena.isParticipant &&
                  arena.status !== 'live' &&
                  now < start &&
                  (arena.participants?.length ?? 0) < 10 && (
                    <Button disabled={busy} onClick={() => void join()}>
                      {busy ? 'Đang tham gia…' : 'Tham gia phòng đấu'}
                    </Button>
                  )}
                {arena.isParticipant && (
                  <div className="grid gap-6 lg:grid-cols-3">
                    <section className="rounded-xl border bg-card p-6 lg:col-span-2">
                      <h2 className="text-xl font-semibold">Bảng điểm trực tiếp</h2>
                      <p role="status" className="mt-2 min-h-6 text-sm text-muted-foreground">
                        {lastTick}
                      </p>
                      <ol className="mt-4 space-y-2">
                        {scores.map((score, index) => (
                          <li
                            key={score.userId}
                            className={`flex justify-between rounded-lg border p-3 ${score.userId === user?.id ? 'border-primary bg-primary/10' : ''}`}
                          >
                            <span>
                              {index + 1}. {score.username}
                              {index === 0 && score.score > 0 ? ' 👑' : ''}
                            </span>
                            <strong>{score.score} điểm</strong>
                          </li>
                        ))}
                      </ol>
                    </section>
                    <aside className="space-y-4 rounded-xl border bg-card p-6">
                      <h2 className="text-xl font-semibold">Máy mục tiêu</h2>
                      {live && arena.targetIp ? (
                        <p className="break-all font-mono text-lg">{arena.targetIp}</p>
                      ) : (
                        <p className="text-muted-foreground">
                          Địa chỉ máy sẽ xuất hiện khi trận bắt đầu.
                        </p>
                      )}
                      {live && (
                        <p role="status" className="text-sm">
                          {arena.vpnReady
                            ? 'Đã cấp quyền VPN vào máy mục tiêu.'
                            : 'Chưa cấp được quyền VPN. Hãy thiết lập VPN hoặc thử lại sau.'}
                        </p>
                      )}
                      <p className="text-sm text-muted-foreground">
                        Kết nối VPN, chiếm quyền root và ghi đúng tên tài khoản của bạn vào{' '}
                        <code>/root/king.txt</code>. Giữ ngôi đến cuối chu kỳ 60 giây để nhận 10
                        điểm.
                      </p>
                      <Button asChild variant="outline">
                        <Link href="/access/vpn">Thiết lập VPN</Link>
                      </Button>
                    </aside>
                  </div>
                )}
                <section className="rounded-xl border bg-card p-6">
                  <h2 className="text-lg font-semibold">Người chơi</h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {arena.participants?.map((participant) => (
                      <li
                        key={participant.userId}
                        className="rounded-full bg-muted px-3 py-1 text-sm"
                      >
                        {participant.username}
                      </li>
                    ))}
                  </ul>
                </section>
              </>
            )}
          </>
        )}
      </main>
    </>
  );
}
