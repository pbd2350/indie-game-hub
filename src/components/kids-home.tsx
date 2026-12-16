'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Game, Genre } from '@/data/games';
import { GameCard } from '@/components/game-card';
import { StampRow } from '@/components/stamp-row';
import { RandomGacha } from '@/components/random-gacha';
import { GENRE_EMOJI, GENRE_HIRAGANA } from '@/lib/game-select';
import { readKidsLevel, setKidsLevel } from '@/lib/user-data';

/** Kids-first game picker: big emoji genre chips + large cards. */
export function KidsHome({ games, genres }: { games: Game[]; genres: Genre[] }) {
  const [genreSlug, setGenreSlug] = useState('all');

  // Entering the kids landing turns kids mode on (unless already stricter).
  useEffect(() => {
    if (readKidsLevel() === 0) setKidsLevel(1);
  }, []);

  const chips = useMemo(() => {
    const counts = new Map<string, number>();
    for (const game of games) {
      if (game.genre) counts.set(game.genre, (counts.get(game.genre) ?? 0) + 1);
    }
    return genres
      .filter((g) => (counts.get(g.name) ?? 0) > 0)
      .map((g) => ({ genre: g, count: counts.get(g.name) ?? 0 }));
  }, [games, genres]);

  const filtered = useMemo(() => {
    if (genreSlug === 'all') return games;
    const name = genres.find((g) => g.slug === genreSlug)?.name;
    return name ? games.filter((g) => g.genre === name) : games;
  }, [games, genres, genreSlug]);

  const chipClass = (active: boolean) =>
    `inline-flex min-h-[56px] flex-shrink-0 items-center gap-2 rounded-2xl border-2 px-4 py-2 text-lg font-bold transition-colors ${
      active
        ? 'border-amber-500 bg-amber-400 text-gray-900'
        : 'border-gray-200 bg-white text-gray-700 hover:border-amber-300'
    }`;

  return (
    <div className="space-y-6">
      <StampRow />

      <RandomGacha games={games} genres={genres} hideConditions />

      <div>
        <p className="mb-3 text-lg font-bold text-gray-900">
          ジャンルをえらぶ（{filtered.length}作品）
        </p>
        <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="ジャンルで絞る">
          <button
            type="button"
            onClick={() => setGenreSlug('all')}
            aria-pressed={genreSlug === 'all'}
            className={chipClass(genreSlug === 'all')}
          >
            <span aria-hidden="true" className="text-2xl">🎮</span>
            ぜんぶ
            <span className="text-sm font-normal">({games.length})</span>
          </button>
          {chips.map(({ genre, count }) => (
            <button
              key={genre.id}
              type="button"
              onClick={() => setGenreSlug(genre.slug)}
              aria-pressed={genreSlug === genre.slug}
              className={chipClass(genreSlug === genre.slug)}
            >
              <span aria-hidden="true" className="text-2xl">
                {GENRE_EMOJI[genre.name] ?? '🎮'}
              </span>
              {GENRE_HIRAGANA[genre.name] ?? genre.name}
              <span className="text-sm font-normal">({count})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}
