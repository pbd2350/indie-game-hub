import type { Metadata } from 'next';
import { games } from '@/data/games';
import { GameCard } from '@/components/game-card';

export const metadata: Metadata = {
  title: '今週のおすすめ',
  description: '最近掲載された無料ブラウザゲームから、掲載日が新しい順に10件を選んだ特集です。',
  alternates: { canonical: '/featured/weekly-recommend' },
};

export default function WeeklyRecommendPage() {
  const weeklyGames = [...games]
    .sort((a, b) => b.published_at.localeCompare(a.published_at) || Number(b.id) - Number(a.id))
    .slice(0, 10);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">今週のおすすめ</h1>
        <p className="text-gray-600 leading-relaxed">
          最近掲載された作品から、掲載日が新しい順に10件を選んでいます。
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {weeklyGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}
