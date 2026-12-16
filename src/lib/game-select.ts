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

/**
 * Recommended age label shown on game info cards.
 * Rule-based (not per-game hand labelling):
 * adult-oriented -> 中学生以上 / strict-only -> 小学生高学年以上 / otherwise -> 全年齢
 */
export function recommendedAgeLabel(game: Pick<Game, 'title' | 'genre'>): string {
  if (isAdultGame(game)) return '中学生以上';
  if (isStrictExcluded(game)) return '小学生高学年以上';
  return '全年齢';
}

export const GENRE_EMOJI: Record<string, string> = {
  アクション: '⚡',
  RPG: '⚔️',
  シューティング: '🎯',
  パズル: '🧩',
  謎解き: '🔍',
  ホラー: '👻',
  シミュレーション: '🏙️',
  育成: '🌱',
  '放置・インクリメンタル': '⏰',
  'ボード・カード': '🎲',
  レース: '🏎️',
  スポーツ: '⚽',
  '音楽・リズム': '🎵',
  'ネタ・バカゲー': '🤪',
  その他: '🎮',
};

export const GENRE_HIRAGANA: Record<string, string> = {
  アクション: 'あくしょん',
  RPG: 'あーるぴーじー',
  シューティング: 'しゅーてぃんぐ',
  パズル: 'ぱずる',
  謎解き: 'なぞとき',
  ホラー: 'ほらー',
  シミュレーション: 'しみゅれーしょん',
  育成: 'そだてる',
  '放置・インクリメンタル': 'ほうっておく',
  'ボード・カード': 'ぼーどかーど',
  レース: 'れーす',
  スポーツ: 'すぽーつ',
  '音楽・リズム': 'おんがく',
  'ネタ・バカゲー': 'ばかげー',
  その他: 'そのた',
};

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

/**
 * Extracts a documented play-time estimate (in minutes) from play_time,
 * detail_description and description, in that order.
 * Only durations explicitly written in the source text are returned;
 * returns null when no duration is documented.
 */
export function extractDurationMinutes(
  game: Pick<Game, 'detail_description' | 'description' | 'play_time'>,
): number | null {
  const texts = [game.play_time, game.detail_description, game.description].filter(Boolean) as string[];
  for (const text of texts) {
    const minutes = [...text.matchAll(/(\d+)分/g)]
      .map((m) => Number(m[1]))
      .filter((n) => n >= 1 && n <= 60);
    if (minutes.length > 0) return Math.min(...minutes);
    const seconds = [...text.matchAll(/(\d+)秒/g)]
      .map((m) => Number(m[1]))
      .filter((n) => n >= 1 && n <= 300);
    if (seconds.length > 0) return Math.min(...seconds) / 60;
  }
  return null;
}

/** Short games: a documented play time of at most 5 minutes. */
export function isShortGame(game: Game): boolean {
  const minutes = extractDurationMinutes(game);
  return minutes !== null && minutes <= 5;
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
