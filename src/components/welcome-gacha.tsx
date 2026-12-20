'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Dices, Play, RefreshCw, Search, X } from 'lucide-react';
import type { Game } from '@/data/games';
import { GameTile } from '@/components/game-tile';
import { Confetti } from '@/components/confetti';
import {
  GENRE_EMOJI,
  isAdultGame,
  isStrictExcluded,
  recommendedAgeLabel,
} from '@/lib/game-select';
import { localDateString, readKidsLevel, recordGacha } from '@/lib/user-data';

const WELCOME_GACHA_KEY = 'igh:welcome-gacha-date';

function randomPick(pool: Game[], excludeSlug?: string): Game {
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

/**
 * Full-screen welcome gacha shown once per day on entry pages (/ and /kids).
 * Draws one random game from the pool, plays its short video muted beside
 * the result, then offers two choices: 遊ぶ (official site, new tab) and
 * 他のゲームを探す (close the layer and use the page normally).
 */
export function WelcomeGacha({ games }: { games: Game[] }) {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<'rolling' | 'done'>('rolling');
  const [displayGame, setDisplayGame] = useState<Game | null>(null);
  const [videoId, setVideoId] = useState<string | null>(null);
  const playButtonRef = useRef<HTMLAnchorElement | null>(null);

  // Respect kids mode even when the page pool itself is not kid-filtered.
  const pool = useMemo(() => {
    const level = readKidsLevel();
    return games.filter((game) => {
      if (level >= 1 && isAdultGame(game)) return false;
      if (level === 2 && isStrictExcluded(game)) return false;
      return true;
    });
  }, [games]);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(WELCOME_GACHA_KEY);
    } catch {
      stored = null;
    }
    if (stored === localDateString(new Date()) || pool.length === 0) return;

    try {
      window.localStorage.setItem(WELCOME_GACHA_KEY, localDateString(new Date()));
    } catch {
      // storage unavailable: still show the draw for this visit
    }
    setVisible(true);
    setPhase('rolling');

    let latestSlug: string | undefined;
    const first = randomPick(pool);
    latestSlug = first.slug;
    setDisplayGame(first);

    const interval = window.setInterval(() => {
      const pick = randomPick(pool);
      latestSlug = pick.slug;
      setDisplayGame(pick);
    }, 70);

    const timeout = window.setTimeout(() => {
      window.clearInterval(interval);
      const finalPick = randomPick(pool, latestSlug);
      recordGacha(finalPick.slug);
      const videos = finalPick.youtube_shorts ?? [];
      setVideoId(
        videos.length > 0 ? videos[Math.floor(Math.random() * videos.length)] : null,
      );
      setDisplayGame(finalPick);
      setPhase('done');
    }, 900);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
    // Pool is derived from props + local kids level at first mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll lock while the layer is open.
  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  // Move focus to the primary action once the result settles.
  useEffect(() => {
    if (phase === 'done') playButtonRef.current?.focus();
  }, [phase]);

  useEffect(() => {
    if (!visible || phase !== 'done') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVisible(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, phase]);

  if (!visible || !displayGame) return null;

  const done = phase === 'done';

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-gacha-title"
    >
      <div className="relative my-auto w-full max-w-3xl rounded-3xl bg-white p-5 shadow-2xl sm:p-8">
        <Confetti burstKey={done ? 1 : 0} pieceCount={36} />

        <div className="mb-5 flex items-center justify-center gap-2 text-center">
          <Dices className="h-6 w-6 shrink-0 text-indigo-500" aria-hidden="true" />
          <h2 id="welcome-gacha-title" className="text-xl font-bold text-gray-900 sm:text-2xl">
            {done ? '今日の1本が出ました！' : '今日のガチャを回しています…'}
          </h2>
        </div>

        <div className="grid items-start gap-6 sm:grid-cols-[1fr_260px]">
          {/* Result */}
          <div aria-live="polite">
            <div className={done ? '' : 'pointer-events-none opacity-70'}>
              <GameTile game={displayGame} variant="detail" />
            </div>
            <div className="mt-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                  <span aria-hidden="true">{GENRE_EMOJI[displayGame.genre ?? ''] ?? '🎮'}</span>
                  {displayGame.genre ?? 'その他'}
                </span>
                <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-1 text-xs font-bold text-gray-600">
                  {recommendedAgeLabel(displayGame)}
                </span>
              </div>
              <p className="mt-3 leading-relaxed text-gray-700">
                {displayGame.description !== displayGame.title
                  ? displayGame.description
                  : 'ブラウザでそのまま遊べるゲームです。'}
              </p>
              <p className="mt-2 text-xs text-gray-500">
                制作者：{displayGame.developer || '不明'}
              </p>
            </div>
          </div>

          {/* Short video beside the result */}
          <div aria-live="polite">
            {done && videoId ? (
              <div className="mx-auto aspect-[9/16] h-[min(48vh,480px)] overflow-hidden rounded-xl bg-black">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&playsinline=1&rel=0`}
                  title="プレイ動画（ショート）"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : done ? (
              <div>
                <GameTile game={displayGame} variant="detail" />
                <p className="mt-2 text-center text-xs text-gray-500">
                  プレイ動画はまだ登録されていません
                </p>
                {displayGame.x_post_url && (
                  <a
                    href={displayGame.x_post_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-bold text-white hover:bg-gray-800"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    告知ポストで動画を見る（X）
                  </a>
                )}
              </div>
            ) : (
              <div className="flex aspect-[9/16] h-[min(48vh,480px)] items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                <RefreshCw className="h-8 w-8 animate-spin" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            ref={playButtonRef}
            href={displayGame.official_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!done}
            onClick={(e) => {
              if (!done) e.preventDefault();
            }}
            className={`inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 px-6 py-3 text-base font-bold text-white shadow hover:opacity-90 ${
              done ? '' : 'pointer-events-none opacity-60'
            }`}
          >
            <Play className="h-5 w-5 fill-white" aria-hidden="true" />
            遊ぶ
          </a>
          <button
            type="button"
            onClick={() => setVisible(false)}
            disabled={!done}
            className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 text-base font-bold text-gray-800 shadow-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
            他のゲームを探す
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-gray-500">
          「遊ぶ」は新しいタブで公式サイトを開きます。「他のゲームを探す」でトップページに戻れます。
        </p>
      </div>
    </div>
  );
}
