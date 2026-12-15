import Link from 'next/link';
import { Star } from 'lucide-react';
import { games } from '@/data/games';
import { isHonkakuIndie } from '@/lib/game-select';

const honkakuGameCount = games.filter(isHonkakuIndie).length;

const collections = [
  {
    id: '1',
    title: '今週のおすすめ',
    description: '運営者が厳選した、今週遊んでほしいゲーム',
    thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop',
    game_count: 5,
    slug: 'weekly-recommend',
  },
  {
    id: '2',
    title: 'Xで話題になったゲーム',
    description: 'SNSで反響のあった作品を集めました',
    thumbnail_url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop',
    game_count: 8,
    slug: 'trending-on-x',
  },
  {
    id: '3',
    title: '隠れた名作',
    description: 'まだ広く知られていない、だけどおもしろいゲーム',
    thumbnail_url: 'https://images.unsplash.com/photo-1596445261222-94109a2fd159?w=600&auto=format&fit=crop',
    game_count: 6,
    slug: 'hidden-gems',
  },
  {
    id: '4',
    title: '本格インディー特集',
    description: 'シミュレーション／RPG／シューティングから、作り込みのある作品を厳選',
    thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop',
    game_count: honkakuGameCount,
    slug: 'honkaku-indie',
  },
];

export default function FeaturedPage() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <Star className="w-5 h-5 text-amber-500" />
          <h1 className="text-3xl font-bold text-gray-900">特集</h1>
        </div>
        <p className="text-gray-600">
          運営者が独自にテーマを設定して作品をまとめています。
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {collections.map((c) => (
          <Link
            key={c.id}
            href={`/featured/${c.slug}`}
            className="block group"
          >
            <div className="relative aspect-video bg-gray-100 rounded-xl overflow-hidden mb-4">
              <img
                src={c.thumbnail_url}
                alt={c.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <div className="bg-white/90 px-4 py-2 rounded-lg shadow-md">
                  <h3 className="font-bold text-gray-900 text-sm">{c.title}</h3>
                  <p className="text-xs text-gray-600">{c.game_count}作品</p>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 line-clamp-2">{c.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
