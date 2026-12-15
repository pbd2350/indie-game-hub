import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { KidsModeApplier } from '@/components/kids-toggle';
import { DarkModeApplier } from '@/components/dark-toggle';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'INDIE GAME HUB - 日本の個人制作ゲーム発見サイト',
  description:
    '日本の個人・小規模チームが制作したブラウザゲームを集めた発見サイト。まだ知らないおもしろいゲームに出会おう。',
  keywords: 'インディーゲーム, ブラウザゲーム, 個人制作, 日本, ゲーム発見',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900">
        <KidsModeApplier />
        <DarkModeApplier />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
