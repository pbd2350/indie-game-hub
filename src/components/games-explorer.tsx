'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search, Filter, SortAsc } from 'lucide-react';
import { GameCard } from '@/components/game-card';
import type { Game, Genre } from '@/data/games';
import { isAdultGame, isStrictExcluded } from '@/lib/game-select';
import { getEmptyKidsLevel, getKidsLevelSnapshot, subscribeKids } from '@/lib/user-data';

type PlatformFilter = 'all' | 'pc' | 'sp';
type PriceFilter = 'all' | 'free' | 'paid';
type SortOrder = 'recommended' | 'newest' | 'name';

function initialGenre(value: string | null, genres: Genre[]): string {
  if (value && genres.some((g) => g.slug === value)) return value;
  return 'all';
}

function initialPlatform(value: string | null): PlatformFilter {
  return value === 'pc' || value === 'sp' ? value : 'all';
}

function initialPrice(value: string | null): PriceFilter {
  return value === 'free' || value === 'paid' ? value : 'all';
}

function initialSort(value: string | null): SortOrder {
  return value === 'newest' || value === 'name' ? value : 'recommended';
}

export function GamesExplorer({ games, genres }: { games: Game[]; genres: Genre[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const [genreSlug, setGenreSlug] = useState(() => initialGenre(searchParams.get('genre'), genres));
  const [platform, setPlatform] = useState<PlatformFilter>(() => initialPlatform(searchParams.get('platform')));
  const [price, setPrice] = useState<PriceFilter>(() => initialPrice(searchParams.get('price')));
  const [sort, setSort] = useState<SortOrder>(() => initialSort(searchParams.get('sort')));
  const kidsLevel = useSyncExternalStore(subscribeKids, getKidsLevelSnapshot, getEmptyKidsLevel);
  const kidsMode = kidsLevel >= 1;
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Keep the URL in sync so filtered views can be shared/bookmarked
  // and the top/header search (GET /games?q=...) lands here.
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (genreSlug !== 'all') params.set('genre', genreSlug);
    if (platform !== 'all') params.set('platform', platform);
    if (price !== 'all') params.set('price', price);
    if (sort !== 'recommended') params.set('sort', sort);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [query, genreSlug, platform, price, sort, pathname, router]);

  const genreCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const game of games) {
      if (game.genre) counts.set(game.genre, (counts.get(game.genre) ?? 0) + 1);
    }
    return counts;
  }, [games]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const genreName = genreSlug === 'all' ? null : genres.find((g) => g.slug === genreSlug)?.name ?? null;

    const result = games.filter((game) => {
      if (kidsLevel >= 1 && isAdultGame(game)) return false;
      if (kidsLevel >= 2 && isStrictExcluded(game)) return false;
      if (q) {
        const haystack = `${game.title} ${game.description} ${game.developer}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (genreName && game.genre !== genreName) return false;
      if (platform === 'pc' && !game.platform.includes('PC')) return false;
      if (platform === 'sp' && !game.platform.includes('スマートフォン')) return false;
      if (price === 'free' && game.price_type !== '無料') return false;
      if (price === 'paid' && game.price_type === '無料') return false;
      return true;
    });

    if (sort === 'newest') {
      return [...result].sort((a, b) => {
        const byDate = b.published_at.localeCompare(a.published_at);
        return byDate !== 0 ? byDate : Number(b.id) - Number(a.id);
      });
    }
    if (sort === 'name') {
      return [...result].sort((a, b) => a.title.localeCompare(b.title, 'ja'));
    }
    return result;
  }, [games, genres, query, genreSlug, platform, price, sort, kidsLevel]);

  const hasActiveFilters =
    query.trim() !== '' || genreSlug !== 'all' || platform !== 'all' || price !== 'all' || sort !== 'recommended';

  const clearFilters = () => {
    setQuery('');
    setGenreSlug('all');
    setPlatform('all');
    setPrice('all');
    setSort('recommended');
  };

  const filterButtonClass = (active: boolean) =>
    `min-h-[44px] w-full rounded-lg px-4 py-2.5 text-left text-sm transition-colors ${
      active
        ? 'bg-indigo-600 text-white'
        : 'text-gray-700 hover:bg-gray-100'
    }`;

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">ゲーム一覧</h1>
          <p className="text-gray-600">
            全{games.length}作品のブラウザゲームを掲載中{hasActiveFilters && `（${filtered.length}作品を表示中）`}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ゲームを検索..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            />
          </div>
          <div className="relative">
            <SortAsc className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOrder)}
              aria-label="並び順"
              className="w-full sm:w-auto pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            >
              <option value="recommended">おすすめ順</option>
              <option value="newest">新着順</option>
              <option value="name">名前順</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3 space-y-6">
          <button
            type="button"
            onClick={() => setFiltersOpen(!filtersOpen)}
            aria-expanded={filtersOpen}
            className="flex min-h-[44px] w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 lg:hidden"
          >
            <span className="flex items-center gap-2">
              <Filter className="w-4 h-4" /> フィルター{hasActiveFilters ? '（条件あり）' : ''}
            </span>
            <span>{filtersOpen ? '閉じる' : '開く'}</span>
          </button>
          <div className={filtersOpen ? 'space-y-6' : 'hidden space-y-6 lg:block'}>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Filter className="w-4 h-4" /> ジャンル
            </h3>
            <div className="space-y-1">
              <button type="button" onClick={() => setGenreSlug('all')} className={filterButtonClass(genreSlug === 'all')}>
                すべて（{games.length}）
              </button>
              {genres.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGenreSlug(g.slug)}
                  className={filterButtonClass(genreSlug === g.slug)}
                >
                  {g.name}（{genreCounts.get(g.name) ?? 0}）
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">対応端末</h3>
            <div className="space-y-1">
              <button type="button" onClick={() => setPlatform('all')} className={filterButtonClass(platform === 'all')}>
                すべて
              </button>
              <button type="button" onClick={() => setPlatform('pc')} className={filterButtonClass(platform === 'pc')}>
                PC
              </button>
              <button type="button" onClick={() => setPlatform('sp')} className={filterButtonClass(platform === 'sp')}>
                スマートフォン
              </button>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">料金区分</h3>
            <div className="space-y-1">
              <button type="button" onClick={() => setPrice('all')} className={filterButtonClass(price === 'all')}>
                すべて
              </button>
              <button type="button" onClick={() => setPrice('free')} className={filterButtonClass(price === 'free')}>
                無料
              </button>
              <button type="button" onClick={() => setPrice('paid')} className={filterButtonClass(price === 'paid')}>
                有料
              </button>
            </div>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="min-h-[44px] w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              条件をすべてクリア
            </button>
          )}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {kidsMode && (
            <p className="mb-4 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
              {kidsLevel >= 2
                ? 'キッズ厳格モード中：大人向け作品と下ネタ系タイトルを非表示にしています。'
                : 'キッズモード中：大人向け作品を非表示にしています。'}
            </p>
          )}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-16 text-gray-500 gap-4">
                <p>条件に合うゲームが見つかりませんでした</p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="min-h-[44px] px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
                >
                  条件をクリアしてすべて表示
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
