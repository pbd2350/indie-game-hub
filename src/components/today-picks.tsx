'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { Sparkles } from 'lucide-react';
import type { Game } from '@/data/games';
import { GameCard } from '@/components/game-card';
import { localDateString } from '@/lib/user-data';

const emptySubscribe = () => () => {};

function todayKeySnapshot(): string {
  return localDateString(new Date());
}

function hashSeed(text: string): number {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed: number): () => number {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * "Today's 3 picks": the same 3 games for every visitor on a given day,
 * chosen deterministically from the date. Changes daily at local midnight.
 */
export function TodayPicks({ games }: { games: Game[] }) {
  const dateKey = useSyncExternalStore(emptySubscribe, todayKeySnapshot, () => '');

  const picks = useMemo(() => {
    if (games.length === 0) return [];
    if (!dateKey) {
      // Server/first paint fallback: newest 3 (deterministic).
      return [...games]
        .sort((a, b) => b.published_at.localeCompare(a.published_at))
        .slice(0, 3);
    }
    const rng = mulberry32(hashSeed(dateKey));
    const indices = games.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    return indices.slice(0, 3).map((i) => games[i]);
  }, [games, dateKey]);

  const dateLabel = dateKey
    ? (() => {
        const [, m, d] = dateKey.split('-');
        return `${Number(m)}月${Number(d)}日`;
      })()
    : null;

  return (
    <section>
      <div className="mb-2 flex items-center gap-2">
        <Sparkles className="h-6 w-6 text-pink-500" />
        <h2 className="text-2xl font-bold text-gray-900">今日のおすすめ</h2>
      </div>
      <p className="mb-6 text-sm text-gray-600">
        {dateLabel ? `${dateLabel}の厳選3作品です（毎日変わります）。` : '今日の厳選3作品です（毎日変わります）。'}
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        {picks.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
}
