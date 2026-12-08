import Link from 'next/link';
import { GameCard } from '@/components/game-card';
import { Sparkles, Clock } from 'lucide-react';

const newGames = [
  {
    id: '1',
    title: '謎の部屋からの脱出',
    description: '閉ざされた部屋から謎を解いて脱出せよ',
    thumbnail_url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600&auto=format&fit=crop',
    genre: '謎解き',
    developer: '脱出ゲーム堂',
    platform: ['PC', 'スマートフォン'],
    price_type: '無料',
    is_new: true,
    is_featured: false,
    slug: 'mystery-room-escape',
  },
  {
    id: '2',
    title: '宇宙シューティング',
    description: '敵を撃ち落としてハイスコアを目指せ',
    thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop',
    genre: 'シューティング',
    developer: 'スペース開発',
    platform: ['PC'],
    price_type: '無料',
    is_new: true,
    is_featured: false,
    slug: 'space-shooter',
  },
  {
    id: '3',
    title: 'ネオンナイトランナー',
    description: 'ネオン輝く街を駆け抜ける高速アクションゲーム',
    thumbnail_url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop',
    genre: 'アクション',
    developer: 'ネオンゲームズ',
    platform: ['PC', 'スマートフォン'],
    price_type: '無料',
    is_new: true,
    is_featured: true,
    slug: 'neon-night-runner',
  },
];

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
          <GameCard key={game.id} game={game as any} />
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
