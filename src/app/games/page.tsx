import { Suspense } from 'react';
import { games, genres } from '@/data/games';
import { GamesExplorer } from '@/components/games-explorer';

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
