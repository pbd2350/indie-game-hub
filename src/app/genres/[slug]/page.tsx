import Link from 'next/link';
import type { Metadata } from 'next';
import { GameCard } from '@/components/game-card';
import { notFound } from 'next/navigation';
import { ArrowLeft, Gamepad2 } from 'lucide-react';
import { genres, games, gameGenres } from '@/data/games';

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const genre = genres.find((g) => g.slug === slug);
  if (!genre) return {};

  const description = `${genre.description}。${genre.name}ジャンルのブラウザゲームを無料で遊べます。`;
  return {
    title: `${genre.name}ゲーム一覧`,
    description,
    alternates: { canonical: `/genres/${genre.slug}` },
    openGraph: {
      title: `${genre.name}ゲーム一覧｜暇つぶしブラウザゲーム`,
      description,
      url: `/genres/${genre.slug}`,
      siteName: '暇つぶしブラウザゲーム',
      type: 'website',
      locale: 'ja_JP',
    },
  };
}

export default async function GenreDetailPage({
  params,
}: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const genre = genres.find((g) => g.slug === slug);

  if (!genre) {
    notFound();
  }

  const genreGameIds = gameGenres.filter((g) => g.genre_id === genre.id).map((g) => g.game_id);
  const genreGames = games.filter((g) => genreGameIds.includes(g.id));

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Gamepad2 className="w-5 h-5 text-indigo-500" />
            <h1 className="text-3xl font-bold text-gray-900">{genre.name}</h1>
          </div>
          <p className="text-gray-600">{genre.description}</p>
        </div>
        <Link href="/genres" className="text-sm text-indigo-600 hover:underline flex items-center gap-1">
          <ArrowLeft className="w-3 h-3" /> ジャンル一覧へ戻る
        </Link>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {genreGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
        {genreGames.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-16 text-gray-500">
            このジャンルのゲームはまだ掲載されていません。
          </div>
        )}
      </div>
    </div>
  );
}
