'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Dices, RefreshCw } from 'lucide-react';
import type { Game, Genre } from '@/data/games';
import { GameCard } from '@/components/game-card';
import { GENRE_EMOJI, GENRE_HIRAGANA, isKidSuitable, isShortGame } from '@/lib/game-select';
import { Confetti } from '@/components/confetti';
import { recordGacha } from '@/lib/user-data';

type Condition = 'all' | 'kids' | 'short';

function randomGame(pool: Game[], excludeSlug?: string): Game {
  let pick = pool[Math.floor(Math.random() * pool.length)];
  if (excludeSlug && pool.length > 1) {
    let guard = 0;
    while (pick.slug === excludeSlug && guard < 10) {
      pick = pool[Math.floor(Math.random() * pool.length)];
      guard += 1;
    }
  }
  return pick;
}

export function RandomGacha({
  games,
  genres,
  hideConditions = false,
}: {
  games: Game[];
  genres: Genre[];
  /** Hide the all/kids/short condition chips (used on the kids page, where the pool is already kid-suitable). */
  hideConditions?: boolean;
}) {
  const [phase, setPhase] = useState<'idle' | 'rolling' | 'done'>('idle');
  const [displayGame, setDisplayGame] = useState<Game | null>(null);
  const [condition, setCondition] = useState<Condition>('all');
  const [genreSlug, setGenreSlug] = useState('all');
  const [pullCount, setPullCount] = useState(0);
  const intervalRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const latestSlugRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const pool = useMemo(() => {
    const genreName =
      genreSlug === 'all' ? null : genres.find((g) => g.slug === genreSlug)?.name ?? null;
    return games.filter((game) => {
      if (condition === 'kids' && !isKidSuitable(game)) return false;
      if (condition === 'short' && !isShortGame(game)) return false;
      if (genreName && game.genre !== genreName) return false;
      return true;
    });
  }, [games, genres, condition, genreSlug]);

  const applyCondition = (next: Condition) => {
    setCondition(next);
    setPhase('idle');
    setDisplayGame(null);
  };

  const applyGenre = (slug: string) => {
    setGenreSlug(slug);
    setPhase('idle');
    setDisplayGame(null);
  };

  const pull = () => {
    if (phase === 'rolling' || pool.length === 0) return;
    setPullCount((c) => c + 1);
    setPhase('rolling');
    intervalRef.current = window.setInterval(() => {
      const pick = randomGame(pool);
      latestSlugRef.current = pick.slug;
      setDisplayGame(pick);
    }, 70);
    timeoutRef.current = window.setTimeout(() => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      const finalPick = randomGame(pool, latestSlugRef.current ?? undefined);
      latestSlugRef.current = finalPick.slug;
      recordGacha(finalPick.slug);
      setDisplayGame(finalPick);
      setPhase('done');
    }, 900);
  };

  const conditionButtonClass = (active: boolean) =>
    `min-h-[44px] rounded-full px-4 py-2 text-sm font-bold transition-colors ${
      active
        ? 'bg-indigo-600 text-white'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    }`;

  return (
    <section className="relative rounded-2xl border border-gray-200 bg-white p-6">
      <div className="flex items-center gap-2 mb-2">
        <Dices className="h-5 w-5 text-indigo-500" />
        <h2 className="text-2xl font-bold text-gray-900">ランダムガチャ</h2>
      </div>
      <p className="text-sm text-gray-600 mb-4">
        条件を選んでボタンを押すと、ランダムなゲームを1作品表示します。次の出会いは何でしょう？
      </p>

      {!hideConditions && (
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="ガチャの条件">
        <button
          type="button"
          onClick={() => applyCondition('all')}
          aria-pressed={condition === 'all'}
          className={conditionButtonClass(condition === 'all')}
        >
          すべて
        </button>
        <button
          type="button"
          onClick={() => applyCondition('kids')}
          aria-pressed={condition === 'kids'}
          className={conditionButtonClass(condition === 'kids')}
        >
          キッズ向けだけ
        </button>
        <button
          type="button"
          onClick={() => applyCondition('short')}
          aria-pressed={condition === 'short'}
          className={conditionButtonClass(condition === 'short')}
        >
          短編だけ
        </button>
      </div>
      )}
      <div className="mb-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="ジャンルで絞る">
        <button
          type="button"
          onClick={() => applyGenre('all')}
          aria-pressed={genreSlug === 'all'}
          className={`inline-flex min-h-[44px] flex-shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold transition-colors ${
            genreSlug === 'all' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <span aria-hidden="true">🎮</span> すべて
        </button>
        {genres.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => applyGenre(g.slug)}
            aria-pressed={genreSlug === g.slug}
            className={`inline-flex min-h-[44px] flex-shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold transition-colors ${
              genreSlug === g.slug ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span aria-hidden="true">{GENRE_EMOJI[g.name] ?? '🎮'}</span>
            {GENRE_HIRAGANA[g.name] ?? g.name}
          </button>
        ))}
      </div>
      <p className="mb-4 text-xs text-gray-500">対象 {pool.length} 作品から引きます</p>

      <button
        type="button"
        onClick={pull}
        disabled={phase === 'rolling' || pool.length === 0}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 px-6 py-3 text-base font-bold text-white shadow hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        {phase === 'rolling' ? (
          <RefreshCw className="h-5 w-5 animate-spin" />
        ) : (
          <Dices className="h-5 w-5" />
        )}
        {phase === 'idle' ? 'ガチャを引く' : phase === 'rolling' ? '回しています…' : 'もう一度引く'}
      </button>

      <div className="mt-5" aria-live="polite">
        {phase === 'idle' && (
          <div className="flex aspect-video w-full items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-500">
            {pool.length === 0
              ? '条件に合う作品がありません'
              : 'ボタンを押すと、ここにランダムなゲームが表示されます'}
          </div>
        )}
        {phase !== 'idle' && displayGame && (
          <div className={phase === 'rolling' ? 'pointer-events-none opacity-70' : ''}>
            <GameCard game={displayGame} variant="featured" />
          </div>
        )}
      </div>
      <Confetti burstKey={phase === 'done' ? pullCount : 0} pieceCount={42} />
    </section>
  );
}
