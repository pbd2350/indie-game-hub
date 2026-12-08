import Link from 'next/link';
import { GameCard } from '@/components/game-card';
import { notFound } from 'next/navigation';
import { ArrowLeft, Gamepad2 } from 'lucide-react';
import { createClient, createBuildClient } from '@/lib/supabase/server';

export const instant = false;

export const generateStaticParams = async () => {
  const supabase = createBuildClient();
  const fallback = [
    { slug: 'action' },
    { slug: 'rpg' },
    { slug: 'shooting' },
    { slug: 'puzzle' },
    { slug: 'mystery' },
    { slug: 'horror' },
  ];
  if (!supabase) {
    return fallback;
  }
  try {
    const { data: genres } = await supabase.from('genres').select('slug');
    if (genres && genres.length > 0) {
      return (genres as { slug: string }[]).map((g) => ({ slug: g.slug }));
    }
  } catch {
    // DB未接続時はフォールバック
  }
  return fallback;
};

export default async function GenreDetailPage({
  params,
}: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = createBuildClient();

  if (!supabase) {
    notFound();
  }

  const { data: genre } = await supabase
    .from('genres')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!genre) {
    notFound();
  }

  // このジャンルに関連するゲームを取得
  const { data: games } = await supabase
    .from('games')
    .select(`
      *,
      game_genres(genre_id),
      developers(name)
    `)
    .eq('status', 'published')
    .order('created_at', { ascending: false });

  // ジャンルでフィルタ
  const genreGames = (games || []).filter((g: any) =>
    (g.game_genres || []).some((gg: any) => gg.genre_id === genre.id)
  );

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
        <Link
          href="/genres"
          className="text-sm text-indigo-600 hover:underline flex items-center gap-1"
        >
          <ArrowLeft className="w-3 h-3" /> ジャンル一覧へ戻る
        </Link>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {genreGames.map((game: any) => (
          <GameCard key={game.id} game={game as any} />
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
