'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { roomCatalogApi, type RoomCatalogItem } from '@/lib/api';

export default function PracticePage() {
  const [search, setSearch] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [type, setType] = useState<'' | 'walkthrough' | 'challenge'>('');
  const [free, setFree] = useState(false);
  const [page, setPage] = useState(1);
  const [retry, setRetry] = useState(0);
  const [rooms, setRooms] = useState<RoomCatalogItem[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    roomCatalogApi
      .list({
        hasLab: true,
        search: submittedSearch,
        difficulty,
        type: type || undefined,
        free: free ? true : undefined,
        page,
        pageSize: 12,
      })
      .then(({ data }) => {
        if (!active) return;
        setRooms(data.items);
        setTotal(data.total);
      })
      .catch((cause: unknown) => {
        if (active)
          setError(cause instanceof Error ? cause.message : 'Không thể tải phòng thực hành.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [submittedSearch, difficulty, type, free, page, retry]);

  return (
    <>
      <Navbar />
      <main id="main-content" className="page-container space-y-8">
        <header className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-link">
            Phòng có lab
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Thực hành an ninh mạng</h1>
          <p className="max-w-2xl text-muted-foreground">
            Tìm phòng có môi trường lab để áp dụng kỹ năng. Phòng học vẫn có thể thuộc một lộ trình;
            điều kiện mở khóa được kiểm tra khi bạn vào phòng.
          </p>
        </header>

        <Card className="space-y-4 p-5">
          <form
            className="flex flex-wrap gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              setPage(1);
              setSubmittedSearch(search.trim());
            }}
          >
            <label htmlFor="practice-search" className="sr-only">
              Tìm phòng
            </label>
            <Input
              id="practice-search"
              className="min-w-56 flex-1"
              placeholder="Tên hoặc nội dung phòng"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <Button type="submit" disabled={loading}>
              <Search className="h-4 w-4" aria-hidden="true" /> Tìm phòng
            </Button>
          </form>
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="practice-difficulty" className="text-sm font-medium">
              Độ khó
            </label>
            <select
              id="practice-difficulty"
              className="min-h-11 rounded-btn border border-control bg-card px-3 text-sm"
              value={difficulty}
              onChange={(event) => {
                setPage(1);
                setDifficulty(event.target.value);
              }}
            >
              <option value="">Tất cả</option>
              <option value="Beginner">Mới bắt đầu</option>
              <option value="Easy">Dễ</option>
              <option value="Intermediate">Trung bình</option>
              <option value="Advanced">Nâng cao</option>
            </select>
            <label htmlFor="practice-type" className="text-sm font-medium">
              Loại phòng
            </label>
            <select
              id="practice-type"
              className="min-h-11 rounded-btn border border-control bg-card px-3 text-sm"
              value={type}
              onChange={(event) => {
                setPage(1);
                setType(event.target.value as typeof type);
              }}
            >
              <option value="">Tất cả</option>
              <option value="walkthrough">Có hướng dẫn</option>
              <option value="challenge">Thử thách</option>
            </select>
            <label className="flex min-h-11 items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={free}
                onChange={(event) => {
                  setPage(1);
                  setFree(event.target.checked);
                }}
              />
              Chỉ miễn phí
            </label>
          </div>
        </Card>

        <section className="space-y-4" aria-label="Danh sách phòng thực hành">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Phòng thực hành</h2>
            {!loading && !error && <p className="text-sm text-muted-foreground">{total} phòng</p>}
          </div>
          {loading ? (
            <p role="status" aria-live="polite">
              Đang tải phòng thực hành…
            </p>
          ) : error ? (
            <Card className="space-y-3 p-6">
              <p role="alert" className="text-destructive">
                {error}
              </p>
              <Button variant="outline" onClick={() => setRetry((value) => value + 1)}>
                Thử lại
              </Button>
            </Card>
          ) : rooms.length === 0 ? (
            <Card className="p-6">Không tìm thấy phòng có lab phù hợp. Hãy thử bộ lọc khác.</Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {rooms.map((room) => (
                <Card key={room.id} className="flex flex-col gap-4 p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-link">
                    {room.roomType === 'challenge' ? 'Thử thách' : 'Có hướng dẫn'} ·{' '}
                    {room.difficulty}
                  </p>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold">{room.title}</h3>
                    {room.description && (
                      <p className="line-clamp-3 text-sm text-muted-foreground">
                        {room.description}
                      </p>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {room.estimatedMinutes} phút · {room.pointsReward} EXP ·{' '}
                    {room.isFree ? 'Miễn phí' : 'Trả phí'}
                  </p>
                  {room.path && (
                    <p className="text-xs text-muted-foreground">Lộ trình: {room.path.title}</p>
                  )}
                  {room.isFree ? (
                    <Button asChild variant="outline" className="mt-auto">
                      <Link href={`/rooms/${encodeURIComponent(room.slug)}`}>Xem phòng</Link>
                    </Button>
                  ) : (
                    <p className="mt-auto text-sm text-muted-foreground">
                      Chưa hỗ trợ truy cập phòng trả phí
                    </p>
                  )}
                </Card>
              ))}
            </div>
          )}
          {!loading && !error && total > 12 && (
            <div className="flex items-center justify-center gap-3">
              <Button
                variant="outline"
                disabled={page === 1}
                onClick={() => setPage((value) => value - 1)}
              >
                Trước
              </Button>
              <span className="text-sm">
                Trang {page}/{Math.ceil(total / 12)}
              </span>
              <Button
                variant="outline"
                disabled={page * 12 >= total}
                onClick={() => setPage((value) => value + 1)}
              >
                Sau
              </Button>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
