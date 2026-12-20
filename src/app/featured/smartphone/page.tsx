import type { Metadata } from 'next';
import { games } from '@/data/games';
import { GameCard } from '@/components/game-card';

export const metadata: Metadata = {
  title: 'スマホで遊べる無料ゲーム',
  description:
    'スマートフォンのブラウザでそのまま遊べる無料ゲームを集めています。ダウンロード不要で、通学中や休み時間の暇つぶしにどうぞ。',
  alternates: { canonical: '/featured/smartphone' },
};

export default function SmartphonePage() {
  const smartphoneGames = games
    .filter((g) => g.platform.includes('スマートフォン'))
    .sort((a, b) => b.published_at.localeCompare(a.published_at) || Number(b.id) - Number(a.id));

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">スマホで遊べる無料ゲーム</h1>
        <p className="text-gray-600 leading-relaxed">
          対応端末に「スマートフォン」を含む作品を集めています（全{smartphoneGames.length}作品）。
          インストール不要でタップ操作に対応したものが多く、空き時間の暇つぶしにぴったりです。
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {smartphoneGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}
