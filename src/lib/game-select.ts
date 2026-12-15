import type { Game } from '@/data/games';

/**
 * Selection predicates shared by kids mode, the kids page and the
 * "honkaku indie" feature page. Pure functions (no window access),
 * safe to use from both server and client components.
 */

// Adult-oriented titles: horror genre, or titles containing these words.
const ADULT_TITLE_RE = /浮気|死ぬ|ジャンプスケア|ゾンビ/;

export function isAdultGame(game: Pick<Game, 'title' | 'genre'>): boolean {
  return game.genre === 'ホラー' || ADULT_TITLE_RE.test(game.title);
}

export function hasOfficialUrl(game: Pick<Game, 'official_url'>): boolean {
  return game.official_url.startsWith('http');
}

export function hasDescription(game: Pick<Game, 'title' | 'description'>): boolean {
  return game.description.trim() !== '' && game.description !== game.title;
}

/** Suitable for the kids page: not adult-oriented, playable link and a real description. */
export function isKidSuitable(game: Game): boolean {
  return !isAdultGame(game) && hasOfficialUrl(game) && hasDescription(game);
}

/** Strict kids mode additionally hides these titles (scatology / body-horror themes). */
const STRICT_TITLE_RE = /うんこ|フン|鼻の角栓|埋没毛/;

export function isStrictExcluded(game: Pick<Game, 'title'>): boolean {
  return STRICT_TITLE_RE.test(game.title);
}

/** "Serious/honkaku indie" selection: simulation/RPG/shooting with a description and a play link. */
const HONKAKU_GENRES = ['シミュレーション', 'RPG', 'シューティング'];

export function isHonkakuIndie(game: Game): boolean {
  return (
    !!game.genre &&
    HONKAKU_GENRES.includes(game.genre) &&
    hasDescription(game) &&
    hasOfficialUrl(game)
  );
}
