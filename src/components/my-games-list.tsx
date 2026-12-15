'use client';

import { useMemo, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { GameCard } from '@/components/game-card';
import type { Game } from '@/data/games';
import { isAdultGame } from '@/lib/game-select';
import {
  clearHistory,
  getEmptyFavorites,
  getEmptyHistory,
  getFavoritesSnapshot,
  getHistorySnapshot,
  subscribeFavorites,
  subscribeHistory,
} from '@/lib/user-data';

function bySlugs(games: Game[], slugs: string[]): Game[] {
  const bySlug = new Map(games.map((g) => [g.slug, g]));
  return slugs.flatMap((slug) => {
    const game = bySlug.get(slug);
    return game ? [game] : [];
  });
}

/** Home section: favorites + recent history, rendered only when either exists. */
export function MyGamesSection({ games }: { games: Game[] }) {
  const favorites = useSyncExternalStore(subscribeFavorites, getFavoritesSnapshot, getEmptyFavorites);
  const history = useSyncExternalStore(subscribeHistory, getHistorySnapshot, getEmptyHistory);

  const favoriteGames = useMemo(
    () => bySlugs(games, favorites).filter((g) => !isAdultGame(g)).slice(0, 6),
    [games, favorites],
  );
  const historyGames = useMemo(
    () => bySlugs(games, history.map((e) => e.slug)).filter((g) => !isAdultGame(g)).slice(0, 6),
    [games, history],
  );

  if (favoriteGames.length === 0 && historyGames.length === 0) {
    return null;
  }

  return (
    <>
      {favoriteGames.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">お気に入り</h2>
            <Link href="/favorites" className="text-sm text-indigo-600 hover:underline">
              お気に入り一覧を見る
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {favoriteGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>
      )}

      {historyGames.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">最近見たゲーム</h2>
            <Link href="/history" className="text-sm text-indigo-600 hover:underline">
              履歴を見る
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {historyGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

/** Full favorites/history pages. */
export function MyGamesPageList({
  games,
  mode,
}: {
  games: Game[];
  mode: 'favorites' | 'history';
}) {
  const favorites = useSyncExternalStore(subscribeFavorites, getFavoritesSnapshot, getEmptyFavorites);
  const history = useSyncExternalStore(subscribeHistory, getHistorySnapshot, getEmptyHistory);

  const items = useMemo(
    () =>
      mode === 'favorites'
        ? bySlugs(games, favorites)
        : bySlugs(games, history.map((e) => e.slug)),
    [games, mode, favorites, history],
  );

  if (items.length === 0) {
    return (
      <div className="py-16 text-center text-gray-500 space-y-4">
        <p>
          {mode === 'favorites'
            ? 'お気に入りはまだありません。カードのハートボタンから追加できます。'
            : '最近見たゲームはまだありません。ゲームの詳細ページを開くとここに表示されます。'}
        </p>
        <Link
          href="/games"
          className="inline-flex min-h-[44px] items-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          ゲーム一覧を見る
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
      {mode === 'history' && (
        <div className="mt-8">
          <button
            type="button"
            onClick={() => clearHistory()}
            className="min-h-[44px] rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            履歴をすべて消去
          </button>
        </div>
      )}
    </>
  );
}
