import { Suspense } from 'react';
import type { Metadata } from 'next';
import { games, genres } from '@/data/games';
import { GamesExplorer } from '@/components/games-explorer';
import { GameCard } from '@/components/game-card';

export const metadata: Metadata = {
  title: 'ゲーム一覧 - 無料ブラウザゲーム（ゲーム 無料）',
  description: `無料で遊べるブラウザゲーム全${games.length}作品を、ジャンル・対応端末（PC/スマホ）・料金で絞り込んで探せる一覧ページです。`,
  alternates: {
    canonical: 'https://indie-game-hubpbd2350.vercel.app/games',
  },
  openGraph: {
    title: 'ゲーム一覧 - 無料ブラウザゲーム（ゲーム 無料）｜暇つぶしブラウザゲーム',
    description: `無料で遊べるブラウザゲーム全${games.length}作品を、ジャンル・対応端末（PC/スマホ）・料金で絞り込んで探せる一覧ページです。`,
    type: 'website',
    locale: 'ja_JP',
    siteName: '暇つぶしブラウザゲーム',
  },
};

export default function GamesPage() {
  return (
    <div className="space-y-8">
      <Suspense
        fallback={
          <div className="space-y-8">
            <header>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">ゲーム一覧｜無料で遊べるゲーム集</h1>
              <p className="text-gray-600">
                無料で遊べるブラウザゲーム全{games.length}作品から探せます。
              </p>
            </header>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {games.slice(0, 24).map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          </div>
        }
      >
        <GamesExplorer games={games} genres={genres} />
      </Suspense>
    </div>
  );
}
