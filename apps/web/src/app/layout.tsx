import type { Metadata } from 'next';
import React from 'react';
import localFont from 'next/font/local';
import { Toaster } from 'sonner';
import '@/styles/globals.css';
import '@xterm/xterm/css/xterm.css';
import { AuthProvider } from '@/components/auth/AuthProvider';

const inter = localFont({
  src: [
    { path: '../fonts/Inter-400.ttf', weight: '400' },
    { path: '../fonts/Inter-500.ttf', weight: '500' },
    { path: '../fonts/Inter-600.ttf', weight: '600' },
    { path: '../fonts/Inter-700.ttf', weight: '700' },
  ],
  variable: '--font-sans',
  display: 'swap',
});
const mono = localFont({
  src: '../fonts/JetBrainsMono-400.ttf',
  weight: '400',
  variable: '--font-mono',
  display: 'swap',
});
export const metadata: Metadata = {
  title: 'CyberForce — Học và thực hành an ninh mạng',
  description: 'Nền tảng học tập, thực hành và xây dựng hồ sơ năng lực an ninh mạng.',
  icons: { icon: '/cyberforce-mark.svg' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.classList.toggle('dark',localStorage.getItem('cf-theme')==='dark')}catch{}`,
          }}
        />
      </head>
      <body className="min-h-screen font-sans">
        <a
          href="#main-content"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[100] focus-visible:rounded-btn focus-visible:bg-card focus-visible:p-3"
        >
          Đến nội dung chính
        </a>
        <AuthProvider>{children}</AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'var(--card)',
              color: 'var(--foreground)',
              border: '1px solid var(--border)',
            },
          }}
        />
      </body>
    </html>
  );
}
