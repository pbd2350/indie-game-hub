'use client';

import { useMemo, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { CalendarDays, Clock, Dices, Heart, Star, TrendingUp } from 'lucide-react';
import type { Game } from '@/data/games';
import { GameCard } from '@/components/game-card';
import { StampRow } from '@/components/stamp-row';
import { GameTile } from '@/components/game-tile';
import { withFurigana } from '@/lib/furigana';
import {
  getAccessSnapshot,
  getEmptyAccess,
  getEmptyFavorites,
  getEmptyHistory,
  getEmptyReviews,
  getFavoritesSnapshot,
  getHistorySnapshot,
  getReviewsSnapshot,
  subscribeAccess,
  subscribeFavorites,
  subscribeHistory,
  subscribeReviews,
  getEmptyGacha,
  getGachaSnapshot,
  localDateString,
  subscribeGacha,
} from '@/lib/user-data';

const emptySubscribe = () => () => {};
const EMPTY_WEEK: string[] = [];
let weekCache: { today: string; keys: string[] } | null = null;

function getWeekKeysSnapshot(): string[] {
  const today = localDateString(new Date());
  if (weekCache?.today === today) return weekCache.keys;
  const keys: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    keys.push(localDateString(d));
  }
  weekCache = { today, keys };
  return keys;
}
const getEmptyWeek = () => EMPTY_WEEK;

function bySlugs(games: Game[], slugs: string[]): Game[] {
  const bySlug = new Map(games.map((g) => [g.slug, g]));
  return slugs.flatMap((slug) => {
    const game = bySlug.get(slug);
    return game ? [game] : [];
  });
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`星${rating}つ`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`h-4 w-4 ${rating >= s ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
        />
      ))}
    </span>
  );
}

/** Personal shelf: favorites, history, own ratings and most-viewed games (this device only). */
export function MyPageList({ games }: { games: Game[] }) {
  const favorites = useSyncExternalStore(subscribeFavorites, getFavoritesSnapshot, getEmptyFavorites);
  const history = useSyncExternalStore(subscribeHistory, getHistorySnapshot, getEmptyHistory);
  const reviews = useSyncExternalStore(subscribeReviews, getReviewsSnapshot, getEmptyReviews);
  const accessLog = useSyncExternalStore(subscribeAccess, getAccessSnapshot, getEmptyAccess);
  const gachaLog = useSyncExternalStore(subscribeGacha, getGachaSnapshot, getEmptyGacha);
  const weekKeys = useSyncExternalStore(emptySubscribe, getWeekKeysSnapshot, getEmptyWeek);

  const favoriteGames = useMemo(() => bySlugs(games, favorites), [games, favorites]);
  const historyGames = useMemo(
    () => bySlugs(games, history.map((e) => e.slug)),
    [games, history],
  );

  const ratedGames = useMemo(() => {
    const bySlug = new Map(games.map((g) => [g.slug, g]));
    return Object.entries(reviews)
      .flatMap(([slug, review]) => {
        const game = bySlug.get(slug);
        return game && review.rating > 0 ? [{ game, review }] : [];
      })
      .sort((a, b) => b.review.rating - a.review.rating || b.review.at - a.review.at);
  }, [games, reviews]);

  const { totalViews, topViewed } = useMemo(() => {
    const bySlug = new Map(games.map((g) => [g.slug, g]));
    let total = 0;
    const totals: Array<{ game: Game; count: number }> = [];
    for (const [slug, perDate] of Object.entries(accessLog)) {
      const count = Object.values(perDate).reduce((sum, n) => sum + n, 0);
      total += count;
      const game = bySlug.get(slug);
      if (game && count > 0) totals.push({ game, count });
    }
    totals.sort((a, b) => b.count - a.count);
    return { totalViews: total, topViewed: totals.slice(0, 5) };
  }, [accessLog, games]);

  const gachaUniqueGames = useMemo(
    () => bySlugs(games, [...new Set(gachaLog.map((e) => e.slug))]),
    [games, gachaLog],
  );

  const weekly = useMemo(() => {
    const bySlug = new Map(games.map((g) => [g.slug, g]));
    let views = 0;
    const perGame = new Map<string, number>();
    for (const [slug, perDate] of Object.entries(accessLog)) {
      let slugViews = 0;
      for (const key of weekKeys) slugViews += perDate[key] ?? 0;
      views += slugViews;
      if (slugViews > 0) perGame.set(slug, slugViews);
    }
    let topGame: Game | null = null;
    let topCount = 0;
    for (const [slug, count] of perGame) {
      if (count > topCount) {
        topCount = count;
        topGame = bySlug.get(slug) ?? null;
      }
    }
    return { views, gameCount: perGame.size, topGame, topCount };
  }, [accessLog, games, weekKeys]);

  const emptyBox = (text: string) => (
    <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-6 py-8 text-center text-sm text-gray-500">
      {text}
    </div>
  );

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { icon: Heart, label: 'お気に入り', value: `${favoriteGames.length}件` },
          { icon: Clock, label: '最近見たゲーム', value: `${historyGames.length}件` },
          { icon: Star, label: '評価したゲーム', value: `${ratedGames.length}件` },
          { icon: TrendingUp, label: '総プレイ回数（閲覧）', value: `${totalViews}回` },
        ].map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="rounded-2xl border border-gray-200 bg-white p-4 text-center"
          >
            <Icon className="mx-auto mb-2 h-6 w-6 text-indigo-500" />
            <div className="text-xl font-bold text-gray-900">{value}</div>
            <div className="text-xs text-gray-500">{label}</div>
          </div>
        ))}
      </div>

      <StampRow />

      <section>
        <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-gray-900">
          <CalendarDays className="h-6 w-6 text-sky-500" /> 今週のレポート
        </h2>
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-4 text-center">
            <div className="text-xl font-bold text-gray-900">{weekly.views}回</div>
            <div className="text-xs text-gray-500">今週の閲覧回数</div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-4 text-center">
            <div className="text-xl font-bold text-gray-900">{weekly.gameCount}種類</div>
            <div className="text-xs text-gray-500">今週見たゲーム</div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-4 text-center">
            <div className="line-clamp-1 text-base font-bold text-gray-900">
              {weekly.topGame ? withFurigana(weekly.topGame.title) : 'まだなし'}
            </div>
            <div className="text-xs text-gray-500">
              一番見たゲーム{weekly.topGame ? `（${weekly.topCount}回）` : ''}
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-gray-900">
          <Heart className="h-6 w-6 text-red-500" /> お気に入り
        </h2>
        {favoriteGames.length === 0 ? (
          emptyBox('まだお気に入りがありません。ゲームカードのハートボタンから追加できます。')
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {favoriteGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-gray-900">
          <Clock className="h-6 w-6 text-indigo-500" /> 最近見たゲーム
        </h2>
        {historyGames.length === 0 ? (
          emptyBox('最近見たゲームはまだありません。ゲームの詳細ページを開くとここに表示されます。')
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {historyGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-gray-900">
          <Star className="h-6 w-6 text-amber-500" /> 私の評価
        </h2>
        {ratedGames.length === 0 ? (
          emptyBox('まだ評価がありません。ゲーム詳細ページの「評価とメモ」から星評価を付けられます（この端末のみに保存されます）。')
        ) : (
          <ol className="space-y-3">
            {ratedGames.map(({ game, review }) => (
              <li key={game.id}>
                <Link
                  href={`/games/${game.slug}`}
                  className="flex min-h-[72px] items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 transition-colors hover:border-indigo-300 hover:shadow-md"
                >
                  <span className="relative h-12 w-20 flex-shrink-0 overflow-hidden rounded">
                    <GameTile game={game} variant="card" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-bold text-gray-900">
                      {withFurigana(game.title)}
                    </span>
                    <Stars rating={review.rating} />
                    {review.comment && (
                      <span className="mt-1 line-clamp-2 block text-sm text-gray-600">
                        {review.comment}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section>
        <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-gray-900">
          <Dices className="h-6 w-6 text-pink-500" /> ガチャコレクション
        </h2>
        {gachaUniqueGames.length === 0 ? (
          emptyBox('まだガチャを引いていません。トップページのランダムガチャで引いたゲームがここに集まります。')
        ) : (
          <>
            <p className="mb-4 text-sm text-gray-600">
              今までに{gachaLog.length}回引いて、{gachaUniqueGames.length}種類ゲットしています。
            </p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {gachaUniqueGames.slice(0, 12).map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          </>
        )}
      </section>

      <section>
        <h2 className="mb-4 flex items-center gap-2 text-2xl font-bold text-gray-900">
          <TrendingUp className="h-6 w-6 text-amber-500" /> よく見たゲーム
        </h2>
        {topViewed.length === 0 ? (
          emptyBox('まだ集計できる閲覧記録がありません。ゲームを遊ぶたびにここに順位が表示されます。')
        ) : (
          <ol className="space-y-3">
            {topViewed.map(({ game, count }, i) => (
              <li key={game.id}>
                <Link
                  href={`/games/${game.slug}`}
                  className="flex min-h-[64px] items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 transition-colors hover:border-indigo-300 hover:shadow-md"
                >
                  <span
                    className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${
                      i === 0 ? 'bg-amber-500' : i === 1 ? 'bg-gray-400' : i === 2 ? 'bg-amber-700' : 'bg-gray-300 text-gray-700'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="relative h-12 w-20 flex-shrink-0 overflow-hidden rounded">
                    <GameTile game={game} variant="card" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-bold text-gray-900">
                      {withFurigana(game.title)}
                    </span>
                    <span className="block truncate text-sm text-gray-500">{game.description}</span>
                  </span>
                  <span className="flex-shrink-0 text-xs font-medium text-gray-500">
                    {count}回
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
