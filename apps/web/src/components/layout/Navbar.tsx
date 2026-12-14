'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Flame, Loader2, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuthStore } from '@/lib/auth-store';
import { BecomeCreatorDialog } from '@/components/creator/BecomeCreatorDialog';
import { ThemeToggle } from './ThemeToggle';
import { VpnStatusBadge } from './VpnStatusBadge';
import { rankRing } from '@/lib/rank-style';
import { BrandLogo } from './BrandLogo';
const links = [
  ['/paths', 'Lộ trình'],
  ['/practice', 'Thực hành'],
  ['/arena', 'Thi đấu'],
  ['/exams', 'Kỳ thi'],
  ['/certificates', 'Chứng chỉ'],
];
export function Navbar() {
  const pathname = usePathname();
  const { user, accessToken, isAuthenticated, logout } = useAuthStore();
  const [isCreatorDialogOpen, setIsCreatorDialogOpen] = useState(false);
  const [navigatingTo, setNavigatingTo] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => setNavigatingTo(null), [pathname]);
  const timezone = user?.timezone ?? 'Asia/Ho_Chi_Minh';
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const part = (type: string) => parts.find((item) => item.type === type)!.value;
  const today = `${part('year')}-${part('month')}-${part('day')}`;
  const yesterdayDate = new Date(`${today}T00:00:00.000Z`);
  yesterdayDate.setUTCDate(yesterdayDate.getUTCDate() - 1);
  const visibleStreak =
    user?.lastStreakDate &&
    [today, yesterdayDate.toISOString().slice(0, 10)].includes(user.lastStreakDate)
      ? user.streakDays
      : 0;
  return (
    <>
      <header className="sticky top-0 z-40 border-b bg-card">
        {navigatingTo && (
          <div
            className="absolute inset-x-0 bottom-0 h-0.5 animate-pulse bg-primary"
            aria-hidden="true"
          />
        )}
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
          <Link href="/" className="inline-flex items-center py-3 text-lg">
            <BrandLogo />
          </Link>
          <nav aria-label="Điều hướng chính" className="hidden items-center gap-6 text-sm md:flex">
            {links.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                onClick={() => {
                  if (pathname !== href) setNavigatingTo(href);
                }}
                className="py-3 text-muted-foreground hover:text-foreground"
              >
                <span className="inline-flex items-center gap-1.5">
                  {navigatingTo === href && (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  )}
                  {label}
                </span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            {isAuthenticated && user && accessToken && (
              <VpnStatusBadge userId={user.id} accessToken={accessToken} />
            )}
            <ThemeToggle />
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" aria-label="Tài khoản">
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${rankRing[user.rankTier] ?? rankRing.Novice}`}
                    >
                      {user.username.charAt(0).toUpperCase()}
                    </span>
                    <span className="hidden max-w-32 truncate sm:inline">{user.username}</span>
                    <span className="sm:hidden">Tài khoản</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>
                    <p className="break-all text-foreground">{user.username}</p>
                    <p className="mt-1 font-normal">
                      {user.rankTier || 'Novice'} · {user.expPoints?.toLocaleString() ?? 0} EXP ·{' '}
                      <Flame aria-hidden="true" className="inline h-4 w-4 align-[-2px]" />{' '}
                      {visibleStreak} ngày liên tiếp
                      {user.streakBonusPercent &&
                      user.streakBonusPercent > 100 &&
                      user.streakBonusUntil &&
                      new Date(user.streakBonusUntil).getTime() > now
                        ? ` · ${(user.streakBonusPercent / 100).toLocaleString('vi-VN')}× EXP`
                        : ''}
                    </p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href={`/user/${encodeURIComponent(user.username)}`}>
                      Hồ sơ & quyền riêng tư
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/access/vpn">Kết nối VPN</Link>
                  </DropdownMenuItem>
                  {user.role === 'student' && (
                    <DropdownMenuItem onSelect={() => setIsCreatorDialogOpen(true)}>
                      Đăng ký trở thành Creator
                    </DropdownMenuItem>
                  )}
                  {['creator', 'instructor', 'org_admin', 'superadmin'].includes(user.role) && (
                    <DropdownMenuItem asChild>
                      <Link href="/creator">Creator Studio</Link>
                    </DropdownMenuItem>
                  )}
                  {['org_admin', 'superadmin'].includes(user.role) && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin/cms">Quản trị nội dung</Link>
                    </DropdownMenuItem>
                  )}
                  {['org_admin', 'superadmin'].includes(user.role) && (
                    <DropdownMenuItem asChild>
                      <Link href="/org/analytics">Phân tích kỹ năng tổ chức</Link>
                    </DropdownMenuItem>
                  )}
                  {['org_admin', 'superadmin'].includes(user.role) && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin/roles">Duyệt quyền Creator</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => logout()}>Đăng xuất</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                  <Link href="/login">Đăng nhập</Link>
                </Button>
                <Button asChild size="sm" className="hidden sm:inline-flex">
                  <Link href="/register">Đăng ký</Link>
                </Button>
              </>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Mở điều hướng"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {links.map(([href, label]) => (
                  <DropdownMenuItem asChild key={href}>
                    <Link
                      href={href}
                      onClick={() => {
                        if (pathname !== href) setNavigatingTo(href);
                      }}
                    >
                      {navigatingTo === href && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                      )}
                      {label}
                    </Link>
                  </DropdownMenuItem>
                ))}
                {!isAuthenticated && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/login">Đăng nhập</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/register">Đăng ký</Link>
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>
      <span className="sr-only" role="status" aria-live="polite">
        {navigatingTo ? 'Đang chuyển trang…' : ''}
      </span>
      <BecomeCreatorDialog
        isOpen={isCreatorDialogOpen}
        onClose={() => setIsCreatorDialogOpen(false)}
      />
    </>
  );
}
