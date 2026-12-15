import Link from 'next/link';
import type { Metadata } from 'next';
import { GameTile } from '@/components/game-tile';
import { Trophy, ArrowRight } from 'lucide-react';
import { games } from '@/data/games';

export const metadata: Metadata = {
  title: '人気ランキング',
  description: '暇つぶしブラウザゲームの人気ランキングです。',
  alternates: { canonical: '/ranking' },
};

const popularGames = games.slice(0, 10);

export default function RankingPage() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <h1 className="text-3xl font-bold text-gray-900">人気ランキング</h1>
        </div>
        <p className="text-gray-600">
          サイト内で公式サイトへの移動が多い作品を表示しています。<br />
          集計期間：直近7日間
        </p>
      </header>

      <div className="space-y-4">
        {popularGames.map((game, i) => (
          <Link
            key={game.id}
            href={`/games/${game.slug}`}
            className="block group"
          >
            <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:shadow-md transition-colors">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                i <= 2 ? 'bg-amber-500' : 'bg-gray-200 text-gray-600'
              }`}>
                #{i + 1}
              </span>
              <div className="relative w-20 h-12 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                <GameTile game={game} variant="card" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 leading-tight">{game.title}</h3>
                <p className="text-sm text-gray-500">{game.description}</p>
                <div className="mt-2 flex gap-2 text-xs text-gray-400">
                  <span>{game.platform.join('、')}</span>
                  <span>{game.price_type}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center pt-8">
        <Link href="/ranking/trending" className="text-indigo-600 hover:underline font-medium">
          話題ランキングを見る {<ArrowRight className="w-3 h-3 inline ml-1" />}
        </Link>
      </div>
    </div>
  );
}
