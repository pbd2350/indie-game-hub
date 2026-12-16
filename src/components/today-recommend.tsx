'use client';

import { useMemo, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Trophy } from 'lucide-react';
import type { Game } from '@/data/games';
import { GameTile } from '@/components/game-tile';
import { withFurigana } from '@/lib/furigana';
import {
  getAccessSnapshot,
  getEmptyAccess,
  localDateString,
  subscribeAccess,
} from '@/lib/user-data';

interface RankedGame {
  game: Game;
  yesterdayCount: number;
}

const RANK_STYLES = ['bg-amber-500', 'bg-gray-400', 'bg-amber-700'];

const emptySubscribe = () => () => {};

function yesterdayKeySnapshot(): string {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return localDateString(yesterday);
}

export function TodayRecommend({ games }: { games: Game[] }) {
  const accessLog = useSyncExternalStore(subscribeAccess, getAccessSnapshot, getEmptyAccess);
  const key = useSyncExternalStore(emptySubscribe, yesterdayKeySnapshot, () => '');

  const { ranked, hasYesterdayData } = useMemo(() => {

    const bySlug = new Map(games.map((g) => [g.slug, g]));
    const entries: RankedGame[] = [];
    let anyYesterday = false;

    for (const slug of Object.keys(accessLog)) {
      const count = accessLog[slug]?.[key] ?? 0;
      if (count > 0) anyYesterday = true;
      const game = bySlug.get(slug);
      if (game && count > 0) entries.push({ game, yesterdayCount: count });
    }

    if (entries.length > 0) {
      entries.sort(
        (a, b) =>
          b.yesterdayCount - a.yesterdayCount ||
          b.game.published_at.localeCompare(a.game.published_at),
      );
      return { ranked: entries.slice(0, 5), hasYesterdayData: anyYesterday };
    }

    const fallback = [...games]
      .sort((a, b) => b.published_at.localeCompare(a.published_at))
      .slice(0, 5)
      .map((game) => ({ game, yesterdayCount: 0 }));
    return { ranked: fallback, hasYesterdayData: false };
  }, [accessLog, games, key]);

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6">
      <div className="flex items-center gap-2 mb-2">
        <Trophy className="h-5 w-5 text-amber-500" />
        <h2 className="text-2xl font-bold text-gray-900">今日のおすすめ</h2>
      </div>
      <p className="text-sm text-gray-600 mb-4">
        {hasYesterdayData
          ? '昨日のアクセスランキングTOP5（この端末での集計）'
          : '昨日のアクセスデータがまだ無いため、新着の5作品を表示しています'}
      </p>

      <ol className="space-y-3">
        {ranked.map(({ game, yesterdayCount }, i) => (
          <li key={game.id}>
            <Link
              href={`/games/${game.slug}`}
              className="flex min-h-[64px] items-center gap-3 rounded-xl border border-gray-200 p-3 transition-colors hover:border-indigo-300 hover:shadow-md"
            >
              <span
                className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${
                  RANK_STYLES[i] ?? 'bg-gray-300 text-gray-700'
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
              {hasYesterdayData && (
                <span className="flex-shrink-0 text-xs font-medium text-gray-500">
                  昨日{yesterdayCount}回
                </span>
              )}
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-4 text-right">
        <Link href="/ranking" className="text-sm text-indigo-600 hover:underline">
          ランキングを見る
        </Link>
      </div>
    </section>
  );
}
