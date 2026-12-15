import type { Metadata } from 'next';
import { games } from '@/data/games';
import { GameCard } from '@/components/game-card';
import { isHonkakuIndie } from '@/lib/game-select';

export const metadata: Metadata = {
  title: '本格インディー特集',
  description: 'シミュレーション／RPG／シューティングから作り込みのある個人制作ゲームを集めた特集です。',
  alternates: { canonical: '/featured/honkaku-indie' },
};

export default function HonkakuIndiePage() {
  const honkakuGames = games.filter(isHonkakuIndie);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">本格インディー特集</h1>
        <p className="text-gray-600 leading-relaxed">
          シミュレーション／RPG／シューティングのうち、説明文と公式サイトへのリンクがある作品を集めています（全{honkakuGames.length}作品）。
          システムの作り込みや実験的な表現を楽しみたい人におすすめのコーナーです。
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {honkakuGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}
