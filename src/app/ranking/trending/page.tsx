import Link from 'next/link';
import { X, ArrowRight } from 'lucide-react';
import { games } from '@/data/games';

const trendingGames = games.slice(0, 5);

export default function TrendingPage() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <X className="w-5 h-5 text-black" />
          <h1 className="text-3xl font-bold text-gray-900">話題ランキング</h1>
        </div>
        <p className="text-gray-600">
          XなどのSNSで話題になった作品を紹介しています。<br />
          集計期間：直近7日間
        </p>
      </header>

      <div className="space-y-4">
        {trendingGames.map((game, i) => (
          <Link
            key={game.id}
            href={`/games/${game.slug}`}
            className="block group"
          >
            <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:shadow-md transition-colors">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                i < 3 ? 'bg-indigo-600' : 'bg-gray-200 text-gray-600'
              }`}>
                #{i + 1}
              </span>
              <div className="relative w-20 h-12 flex-shrink-0 bg-gray-100 rounded overflow-hidden">
                <img
                  src={game.thumbnail_url}
                  alt={game.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 leading-tight">{game.title}</h3>
                <p className="text-sm text-gray-500">{game.description}</p>
                <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                  <span>いいね 1,234</span>
                  <span>リポスト 567</span>
                </div>
              </div>
              <a
                href={game.x_post_url || game.x_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-indigo-600 hover:underline whitespace-nowrap"
              >
                投稿を見る
              </a>
            </div>
          </Link>
        ))}
      </div>

      <div className="text-center pt-8">
        <Link href="/ranking" className="text-indigo-600 hover:underline font-medium">
          人気ランキングを見る
        </Link>
      </div>
    </div>
  );
}
