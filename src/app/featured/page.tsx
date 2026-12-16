import Link from 'next/link';
import type { Metadata } from 'next';
import { Star } from 'lucide-react';
import { games } from '@/data/games';
import { isHonkakuIndie, isShortGame } from '@/lib/game-select';

export const metadata: Metadata = {
  title: '特集',
  description: 'テーマ別の無料ブラウザゲーム特集一覧です。診断ゲーム・スマホで遊べるゲーム・本格インディーなどを集めています。',
  alternates: { canonical: '/featured' },
};

const honkakuGameCount = games.filter(isHonkakuIndie).length;
const trendingGameCount = games.filter((g) => g.x_post_url).length;
const diagnosisGameCount = games.filter((g) => /診断|当てます|年齢|何歳|占い/.test(`${g.title} ${g.description}`)).length;
const smartphoneGameCount = games.filter((g) => g.platform.includes('スマートフォン')).length;
const shortGameCount = games.filter(isShortGame).length;

const collections = [
  {
    id: '1',
    title: '今週のおすすめ',
    description: '最近掲載された作品から、新しい順に10件を選びました',
    thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop',
    game_count: 10,
    slug: 'weekly-recommend',
  },
  {
    id: '2',
    title: 'Xで話題になったゲーム',
    description: '制作者の告知投稿（XポストURL）が確認できた作品を集めました',
    thumbnail_url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop',
    game_count: trendingGameCount,
    slug: 'trending-on-x',
  },
  {
    id: '4',
    title: '本格インディー特集',
    description: 'シミュレーション／RPG／シューティングから、作り込みのある作品を厳選',
    thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop',
    game_count: honkakuGameCount,
    slug: 'honkaku-indie',
  },
  {
    id: '5',
    title: '診断ゲーム特集',
    description: '年齢当て・誕生日当て・個性診断など、答えるだけで結果が分かるゲーム',
    thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop',
    game_count: diagnosisGameCount,
    slug: 'diagnosis',
  },
  {
    id: '6',
    title: 'スマホで遊べる無料ゲーム',
    description: 'スマートフォンのブラウザでそのまま遊べる作品を集めました',
    thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop',
    game_count: smartphoneGameCount,
    slug: 'smartphone',
  },
  {
    id: '7',
    title: '短時間で終わる暇つぶしゲーム',
    description: '所要時間が明記された5分以内の作品を集めました',
    thumbnail_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop',
    game_count: shortGameCount,
    slug: 'short-games',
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
