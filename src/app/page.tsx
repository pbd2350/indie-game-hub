import Link from 'next/link';
import { GameCard } from '@/components/game-card';
import { ArrowRight, Star, Sparkles, TrendingUp, LayoutList } from 'lucide-react';
import { cn } from '@/lib/utils';

// 仮データ（開発用。DB連携後に置き換えます）
const featuredGames = [
  {
    id: '1',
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
  {
    id: '2',
    title: 'パズルブロック爆発',
    description: '同じ色のブロックを揃えて消すパズルゲーム',
    thumbnail_url: 'https://images.unsplash.com/photo-1596445261222-94109a2fd159?w=600&auto=format&fit=crop',
    genre: 'パズル',
    developer: 'ブロック製作所',
    platform: ['スマートフォン'],
    price_type: '無料',
    is_new: false,
    is_featured: true,
    slug: 'puzzle-block-blast',
  },
];

const newGames = [
  {
    id: '3',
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
    id: '4',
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
];

const popularGames = [
  {
    id: '5',
    title: '農園物語',
    description: '自分だけの農園を作って収穫を楽しむ',
    thumbnail_url: 'https://images.unsplash.com/photo-1624576787269-29732550444f?w=600&auto=format&fit=crop',
    genre: 'シミュレーション',
    developer: '農園製作所',
    platform: ['スマートフォン'],
    price_type: '無料',
    is_new: false,
    is_featured: false,
    slug: 'farm-story',
  },
  {
    id: '6',
    title: 'ホラーメイズ',
    description: '暗闇の迷路から脱出するホラーゲーム',
    thumbnail_url: 'https://images.unsplash.com/photo-1543754760-12f7e08673b4?w=600&auto=format&fit=crop',
    genre: 'ホラー',
    developer: 'ホラー製作所',
    platform: ['PC'],
    price_type: '無料',
    is_new: false,
    is_featured: false,
    slug: 'horror-maze',
  },
];

const trendingGames = [
  {
    id: '7',
    title: 'インクリメンタルクリック',
    description: 'クリックして資源を集める放置ゲーム',
    thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=600&auto=format&fit=crop',
    genre: '放置・インクリメンタル',
    developer: 'クリック工房',
    platform: ['PC', 'スマートフォン'],
    price_type: '無料',
    is_new: false,
    is_featured: false,
    slug: 'incremental-click',
  },
];

const genres = [
  { name: 'アクション', slug: 'action' },
  { name: 'RPG', slug: 'rpg' },
  { name: 'シューティング', slug: 'shooting' },
  { name: 'パズル', slug: 'puzzle' },
  { name: '謎解き', slug: 'mystery' },
  { name: 'ホラー', slug: 'horror' },
];

export default function Home() {
  return (
    <div className="space-y-12">
      {/* メインビジュアル */}
      <section className="relative overflow-hidden rounded-2xl bg-indigo-900 text-white p-8 md:p-16">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&q=80')] bg-cover bg-center" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
            まだ知らない、おもしろいゲームに出会おう。
          </h1>
          <p className="text-lg md:text-xl text-indigo-100 mb-8 max-w-xl">
            日本の個人・小規模チームが制作したブラウザゲームを集めた発見サイト。
            制作者の公式サイトで気軽に遊べます。
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="ゲームを検索..."
              className="flex-1 px-5 py-3 rounded-xl text-gray-900 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
            <button className="px-8 py-3 rounded-xl bg-indigo-400 text-white font-semibold hover:bg-indigo-300 hover:text-gray-900 transition-colors">
              検索
            </button>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {genres.slice(0, 4).map((g) => (
              <Link
                key={g.slug}
                href={`/genres/${g.slug}`}
                className="px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm hover:bg-white/20 transition-colors"
              >
                {g.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ピックアップ */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">ピックアップ</h2>
          <Link href="/featured" className="text-sm text-indigo-600 hover:underline">
            特集一覧を見る {<ArrowRight className="w-3 h-3 ml-1" />}
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredGames.map((game) => (
            <GameCard key={game.id} game={game as any} variant="featured" />
          ))}
        </div>
      </section>

      {/* 新着ゲーム */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            <h2 className="text-2xl font-bold text-gray-900">新着ゲーム</h2>
          </div>
          <Link href="/new" className="text-sm text-indigo-600 hover:underline">
            一覧を見る {<ArrowRight className="w-3 h-3 ml-1" />}
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {newGames.map((game) => (
            <GameCard key={game.id} game={game as any} />
          ))}
        </div>
      </section>

      {/* 人気ゲーム */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-amber-500" />
            <h2 className="text-2xl font-bold text-gray-900">人気ゲーム</h2>
          </div>
          <Link href="/ranking" className="text-sm text-indigo-600 hover:underline">
            ランキングを見る {<ArrowRight className="w-3 h-3 ml-1" />}
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {popularGames.map((game) => (
            <GameCard key={game.id} game={game as any} />
          ))}
        </div>
      </section>

      {/* 話題のゲーム */}
      <section className="bg-gray-100 rounded-2xl p-8 md:p-12">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <LayoutList className="w-5 h-5 text-indigo-500" />
            <h2 className="text-2xl font-bold text-gray-900">今週の話題</h2>
          </div>
          <Link href="/ranking/trending" className="text-sm text-indigo-600 hover:underline">
            一覧を見る {<ArrowRight className="w-3 h-3 ml-1" />}
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trendingGames.map((game) => (
            <div key={game.id} className="bg-white rounded-xl border border-gray-200 p-4 flex gap-4">
              <div className="relative w-20 h-12 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={game.thumbnail_url}
                  alt={game.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{game.title}</h3>
                <p className="text-xs text-gray-500">{game.developer}</p>
                <div className="mt-2 flex gap-2 text-xs text-amber-600">
                  <span>いいね 1,234</span>
                  <span>リポスト 567</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ジャンルから探す */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">ジャンルから探す</h2>
          <Link href="/genres" className="text-sm text-indigo-600 hover:underline">
            一覧を見る {<ArrowRight className="w-3 h-3 ml-1" />}
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {genres.map((g) => (
            <Link
              key={g.slug}
              href={`/genres/${g.slug}`}
              className="block text-center px-4 py-3 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-indigo-300 hover:text-indigo-600 transition-colors"
            >
              {g.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
