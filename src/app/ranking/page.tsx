import Link from 'next/link';
import { GameCard } from '@/components/game-card';
import { Trophy, TrendingUp } from 'lucide-react';

const popularGames = [
  { rank: 1, id: '1', title: '農園物語', description: '自分だけの農園を作って収穫を楽しむ', thumbnail_url: 'https://images.unsplash.com/photo-1624576787269-29732550444f?w=600&auto=format&fit=crop', genre: 'シミュレーション', developer: '農園製作所', platform: ['スマートフォン'], price_type: '無料', is_new: false, is_featured: false, slug: 'farm-story' },
  { rank: 2, id: '2', title: 'ホラーメイズ', description: '暗闇の迷路から脱出するホラーゲーム', thumbnail_url: 'https://images.unsplash.com/photo-1543754760-12f7e08673b4?w=600&auto=format&fit=crop', genre: 'ホラー', developer: 'ホラー製作所', platform: ['PC'], price_type: '無料', is_new: false, is_featured: false, slug: 'horror-maze' },
  { rank: 3, id: '3', title: 'インクリメンタルクリック', description: 'クリックして資源を集める放置ゲーム', thumbnail_url: 'https://images.unsplash.com/photo-1550684838-f340895590a8?w=600&auto=format&fit=crop', genre: '放置・インクリメンタル', developer: 'クリック工房', platform: ['PC', 'スマートフォン'], price_type: '無料', is_new: false, is_featured: false, slug: 'incremental-click' },
];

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
        {popularGames.map((game) => (
          <Link
            key={game.id}
            href={`/games/${game.slug}`}
            className="block group"
          >
            <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:shadow-md transition-colors">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                game.rank <= 3 ? 'bg-amber-500' : 'bg-gray-200 text-gray-600'
              }`}>
                #{game.rank}
              </span>
              <div className="relative w-20 h-12 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                <img src={game.thumbnail_url} alt={game.title} className="w-full h-full object-cover" />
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
          話題ランキングを見る {<TrendingUp className="w-3 h-3 inline ml-1" />}
        </Link>
      </div>
    </div>
  );
}
