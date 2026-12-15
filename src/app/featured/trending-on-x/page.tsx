import type { Metadata } from 'next';
import { games } from '@/data/games';
import { GameCard } from '@/components/game-card';

export const metadata: Metadata = {
  title: 'Xで話題になったゲーム',
  description: '制作者の告知投稿（XポストURL）が確認できた無料ブラウザゲームを集めた特集です。',
  alternates: { canonical: '/featured/trending-on-x' },
};

export default function TrendingOnXPage() {
  const trendingGames = games
    .filter((g) => g.x_post_url)
    .sort((a, b) => b.published_at.localeCompare(a.published_at) || Number(b.id) - Number(a.id));

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Xで話題になったゲーム</h1>
        <p className="text-gray-600 leading-relaxed">
          制作者の告知投稿（XポストURL）が確認できた作品を集めています（全{trendingGames.length}作品）。
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {trendingGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}
