import Link from 'next/link';
import { GameCard } from '@/components/game-card';
import { Search, Filter, SortAsc } from 'lucide-react';
import { createClient, createBuildClient } from '@/lib/supabase/server';
import { Game } from '@/types/database.types';

export const instant = false;

export default async function GamesPage() {
  const supabase = createBuildClient();

  // 環境変数未設定時は空データでレンダリング
  if (!supabase) {
    return (
      <div className="space-y-8 px-4 py-8">
        <header>
          <h1 className="text-3xl font-bold text-gray-900">ゲーム一覧</h1>
          <p className="text-gray-600">
            Supabaseの設定が完了するとゲームが表示されます。
          </p>
        </header>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <p className="text-yellow-800 text-sm">
            環境変数 NEXT_PUBLIC_SUPABASE_URL と NEXT_PUBLIC_SUPABASE_ANON_KEY を .env に設定してください。
          </p>
        </div>
      </div>
    );
  }

  let games: any[] = [];
  let genres: any[] = [];

  try {
    // 公開済みゲームを取得
    const { data: fetchedGames, error } = await supabase
    .from('games')
    .select('*, game_genres(genre_id), developers(name)')
    .eq('status', 'published')
    .order('created_at', { ascending: false });

    if (error) {
      console.error(error);
    }
    games = fetchedGames || [];

    // ジャンル一覧を取得
    const { data: fetchedGenres } = await supabase.from('genres').select('*').order('name');
    genres = fetchedGenres || [];
  } catch {
    // DB未接続時は空データでレンダリング
    return (
      <div className="space-y-8 px-4 py-8">
        <header>
          <h1 className="text-3xl font-bold text-gray-900">ゲーム一覧</h1>
          <p className="text-gray-600">
            データベースに接続できません。Supabaseの設定を確認してください。
          </p>
        </header>
      </div>
    );
  }

  // プラットフォームの抽出（重複除去）
  const platforms = Array.from(
    new Set((games || []).flatMap((g: Game) => (g.platform || []).filter(Boolean)))
  ) as string[];

  const priceTypes = Array.from(
    new Set((games || []).map((g: Game) => g.price_type).filter(Boolean))
  ) as string[];

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">ゲーム一覧</h1>
          <p className="text-gray-600">
            全{games?.length ?? 0}作品のブラウザゲームを掲載中
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="ゲームを検索..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 transition-colors">
            <SortAsc className="w-4 h-4" />
            <span className="text-sm">おすすめ順</span>
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3 hidden lg:block space-y-6">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Filter className="w-4 h-4" /> ジャンル
              </h3>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2 rounded-lg text-sm bg-indigo-600 text-white">
                  すべて
                </button>
                {genres?.map((g: any) => (
                  <button
                    key={g.id}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    {g.name}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">対応端末</h3>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2 rounded-lg text-sm bg-indigo-600 text-white">
                  すべて
                </button>
                {platforms.map((p: string) => (
                  <button
                    key={p}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">料金区分</h3>
              <div className="space-y-2">
                <button className="w-full text-left px-3 py-2 rounded-lg text-sm bg-indigo-600 text-white">
                  すべて
                </button>
                {priceTypes.map((p: string) => (
                  <button
                    key={p}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {(games || []).map((game: any) => (
              <GameCard key={game.id} game={game as any} />
            ))}
            {games?.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-16 text-gray-500">
                条件に合うゲームが見つかりませんでした
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
