import Link from 'next/link';
import type { Metadata } from 'next';
import { LayoutList, Gamepad2 } from 'lucide-react';
import { games, genres as genreDefs } from '@/data/games';

export const metadata: Metadata = {
  title: 'ジャンル一覧',
  description: 'アクション・パズル・謎解きなど、ジャンル別に無料ブラウザゲームを探せる一覧ページです。',
  alternates: { canonical: '/genres' },
};

// Genre counts are computed from the actual displayed games.
const genres = genreDefs
  .map((g) => ({
    name: g.name,
    slug: g.slug,
    count: games.filter((game) => game.genre === g.name).length,
  }))
  .filter((g) => g.count > 0);

export default function GenresPage() {
  return (
    <div className="space-y-8">
      <header>
        <div className="flex items-center gap-2 mb-2">
          <LayoutList className="w-5 h-5 text-indigo-500" />
          <h1 className="text-3xl font-bold text-gray-900">ジャンル一覧</h1>
        </div>
        <p className="text-gray-600">
          ジャンルからゲームを探すことができます。
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {genres.map((g) => (
          <Link
            key={g.slug}
            href={`/genres/${g.slug}`}
            className="block p-4 rounded-xl border border-gray-200 bg-white text-center hover:border-indigo-300 hover:shadow-md transition-colors"
          >
            <Gamepad2 className="w-6 h-6 mx-auto mb-2 text-indigo-500" />
            <div className="font-bold text-gray-900">{g.name}</div>
            <div className="text-xs text-gray-500 mt-1">{g.count}作品</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
