import { Suspense } from 'react';
import type { Metadata } from 'next';
import { games, genres } from '@/data/games';
import { GamesExplorer } from '@/components/games-explorer';

export const metadata: Metadata = {
  title: 'ゲーム一覧',
  description: `無料で遊べるブラウザゲーム全${games.length}作品を、ジャンル・対応端末（PC/スマホ）・料金で絞り込んで探せる一覧ページです。`,
  alternates: { canonical: '/games' },
};

export default function GamesPage() {
  return (
    <div className="space-y-8">
      <Suspense
        fallback={
          <div className="py-16 text-center text-gray-500">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">ゲーム一覧</h1>
            <p>読み込み中…</p>
          </div>
        }
      >
        <GamesExplorer games={games} genres={genres} />
      </Suspense>
    </div>
  );
}
