import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { KidsModeApplier } from '@/components/kids-toggle';
import { DarkModeApplier } from '@/components/dark-toggle';
import { AdSense } from '@/components/adsense';
import { GoogleTranslate } from '@/components/google-translate';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const SITE_URL = 'https://indie-game-hubpbd2350.vercel.app';
const SITE_NAME = '暇つぶしブラウザゲーム';
const SITE_DESCRIPTION =
  'ゲーム 無料で遊べる個人制作ブラウザゲーム集。日本の個人・小規模チームが制作した無料ブラウザゲームを、スマホでも遊べる暇つぶしゲームとしてジャンル別・新着・人気から探せます。';

const ADSENSE_ID = 'ca-pub-2755003001050079';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: '暇つぶしブラウザゲーム｜ゲーム 無料で遊べる個人制作ゲーム集',
    template: '%s｜暇つぶしブラウザゲーム',
  },
  description: SITE_DESCRIPTION,
  keywords:
    'ブラウザゲーム, 無料ゲーム, 暇つぶしゲーム, 個人制作ゲーム, インディーゲーム, スマホゲーム',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'ja_JP',
    url: '/',
    title: '暇つぶしブラウザゲーム｜ゲーム 無料で遊べる個人制作ゲーム集',
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary',
    title: '暇つぶしブラウザゲーム｜ゲーム 無料で遊べる個人制作ゲーム集',
    description: SITE_DESCRIPTION,
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: 'ja',
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_URL}/games?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.ico`,
  sameAs: [],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="google-adsense-account" content={ADSENSE_ID} />

        <Script
          id="google-adsense"
          strategy="beforeInteractive"
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_ID}`}
          crossOrigin="anonymous"
        />
      </head>

      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <KidsModeApplier />
        <DarkModeApplier />
        <GoogleTranslate />
        <Header />

        {/* ヘッダーバナー広告 */}
        <AdSense slot="header-banner" className="my-4" />

        <main className="flex-1">{children}</main>

        {/* フッターバナー広告 */}
        <AdSense slot="footer-banner" className="my-4" />

        <Footer />
      </body>
    </html>
  );
}
