'use client';

import { useEffect, useRef, useState } from 'react';
import { Dices, RefreshCw } from 'lucide-react';
import type { Game } from '@/data/games';
import { GameCard } from '@/components/game-card';

function randomGame(games: Game[], excludeSlug?: string): Game {
  let pick = games[Math.floor(Math.random() * games.length)];
  if (excludeSlug && games.length > 1) {
    let guard = 0;
    while (pick.slug === excludeSlug && guard < 10) {
      pick = games[Math.floor(Math.random() * games.length)];
      guard += 1;
    }
  }
  return pick;
}

export function RandomGacha({ games }: { games: Game[] }) {
  const [phase, setPhase] = useState<'idle' | 'rolling' | 'done'>('idle');
  const [displayGame, setDisplayGame] = useState<Game | null>(null);
  const intervalRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const pull = () => {
    if (phase === 'rolling' || games.length === 0) return;
    setPhase('rolling');
    intervalRef.current = window.setInterval(() => {
      setDisplayGame(randomGame(games));
    }, 70);
    timeoutRef.current = window.setTimeout(() => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      setDisplayGame((current) => randomGame(games, current?.slug));
      setPhase('done');
    }, 900);
  };

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6">
      <div className="flex items-center gap-2 mb-2">
        <Dices className="h-5 w-5 text-indigo-500" />
        <h2 className="text-2xl font-bold text-gray-900">ランダムガチャ</h2>
      </div>
      <p className="text-sm text-gray-600 mb-4">
        ボタンを押すと、ランダムなゲームを1作品表示します。次の出会いは何でしょう？
      </p>

      <button
        type="button"
        onClick={pull}
        disabled={phase === 'rolling'}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-base font-bold text-white shadow hover:bg-indigo-700 disabled:opacity-60 sm:w-auto"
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
            ボタンを押すと、ここにランダムなゲームが表示されます
          </div>
        )}
        {phase !== 'idle' && displayGame && (
          <div className={phase === 'rolling' ? 'pointer-events-none opacity-70' : ''}>
            <GameCard game={displayGame} variant="featured" />
          </div>
        )}
      </div>
    </section>
  );
}
