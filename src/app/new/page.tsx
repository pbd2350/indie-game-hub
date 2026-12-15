import Link from 'next/link';
import type { Metadata } from 'next';
import { GameCard } from '@/components/game-card';
import { Sparkles } from 'lucide-react';
import { games } from '@/data/games';

export const metadata: Metadata = {
  title: '新着ゲーム',
  description: '最近掲載された無料ブラウザゲームの一覧です。',
  alternates: { canonical: '/new' },
};

const newGames = games.filter((g) => g.is_new);

export default function NewPage() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-indigo-500" />
          <h1 className="text-3xl font-bold text-gray-900">新着ゲーム</h1>
        </div>
        <p className="text-gray-600">
          最近掲載されたゲームを新しい順に表示しています。
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {newGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>

      <div className="text-center pt-8">
        <Link href="/games" className="text-indigo-600 hover:underline font-medium">
          全ての新着ゲームを見る
        </Link>
      </div>
    </div>
  );
}
