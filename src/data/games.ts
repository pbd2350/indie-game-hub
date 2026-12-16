/**
 * Game data adapter.
 *
 * Single source of truth: ./games.json (one object per game = one
 * "information card"). To add a game, append one card to games.json
 * following docs/GAME_ADDITION.md and templates/game-card.example.json,
 * then run `npm run validate`.
 *
 * Missing optional fields are filled in here with defaults so a new
 * card only needs: id, title, slug, description, official_url,
 * developer and genre.
 *
 * Display rule: a card is shown on the web only when it has an
 * official_url and is_available is not false. Cards without a usable
 * link stay in games.json (so they are never duplicated by a later
 * addition) but are excluded from every page and from the sitemap.
 */
import gamesData from './games.json';

export interface Game {
  id: string;
  title: string;
  slug: string;
  description: string;
  detail_description: string;
  developer: string;
  developer_x: string;
  developer_website: string;
  official_url: string;
  x_url: string;
  x_post_url: string | null;
  thumbnail_url: string;
  platform: string[];
  player_count: string;
  price_type: string;
  language: string[];
  controls: string;
  is_featured: boolean;
  is_new: boolean;
  published_at: string;
  genre?: string;
  /** Documented play-time estimate (only when a source states it). */
  play_time?: string;
  /** YouTube video IDs for gameplay videos (shorts preferred), curated per game. */
  youtube_shorts?: string[];
  related_games: Array<{
    title: string;
    slug: string;
    genre: string;
  }>;
}

export interface Genre {
  id: string;
  name: string;
  slug: string;
  description: string;
}

type RawGame = Partial<Game> & {
  id: string;
  title: string;
  slug: string;
  description: string;
  /** false = keep the card in games.json but hide it from the web. */
  is_available?: boolean;
};

const data = gamesData as { games: RawGame[]; genres: Genre[] };

function buildDetailDescription(game: Game): string {
  if (game.detail_description) return game.detail_description;
  if (game.description && game.description !== game.title) {
    const d = /[。！？ゲーム方]$/.test(game.description)
      ? game.description
      : `${game.description}。`;
    return [
      `${game.title}は、${d}`,
      ``,
      `## ゲームの内容`,
      d,
      ``,
      `## おすすめポイント`,
      `- ブラウザでそのまま遊べます`,
      `- ${game.controls}で操作します`,
      ``,
      `## 操作方法`,
      `${game.controls}で操作します。`,
      ``,
      `## 制作者情報`,
      `制作者：${game.developer}`,
    ].join('\n');
  }
  return [
    `『${game.title}』はブラウザで遊べるゲームです。`,
    ``,
    `## 操作方法`,
    `${game.controls}で操作します。`,
    ``,
    `## 制作者情報`,
    `制作者：${game.developer}`,
  ].join('\n');
}

export const genres: Genre[] = data.genres;

const mappedGames: Game[] = data.games.map((raw) => {
  const game: Game = {
    id: raw.id,
    title: raw.title,
    slug: raw.slug,
    description: raw.description,
    detail_description: raw.detail_description ?? '',
    developer: raw.developer || '不明',
    developer_x: raw.developer_x ?? '',
    developer_website: raw.developer_website ?? '',
    official_url: raw.official_url ?? '',
    x_url:
      raw.x_url ??
      (raw.developer_x?.startsWith('@') ? `https://x.com/${raw.developer_x.slice(1)}` : ''),
    x_post_url: raw.x_post_url ?? null,
    thumbnail_url: raw.thumbnail_url ?? '',
    platform: raw.platform?.length ? raw.platform : ['PC', 'スマートフォン'],
    player_count: raw.player_count ?? '1人',
    price_type: raw.price_type ?? '無料',
    language: raw.language?.length ? raw.language : ['日本語'],
    controls: raw.controls ?? 'マウス / タッチ',
    genre: raw.genre ?? 'その他',
    is_featured: raw.is_featured ?? false,
    is_new: raw.is_new ?? true,
    published_at: raw.published_at ?? '2026-12-10T00:00:00Z',
    play_time: raw.play_time || undefined,
    youtube_shorts: raw.youtube_shorts?.length ? raw.youtube_shorts : undefined,
    related_games: raw.related_games ?? [],
  };
  game.detail_description = buildDetailDescription(game);
  return game;
});

/** Web-displayable games only. Hidden cards remain in games.json. */
export const games: Game[] = mappedGames.filter(
  (game, index) => data.games[index].is_available !== false && game.official_url.startsWith('http'),
);

const genreIdByName = new Map(genres.map((g) => [g.name, g.id]));

export const gameGenres: Array<{ game_id: string; genre_id: string }> = games.map((game) => ({
  game_id: game.id,
  genre_id: genreIdByName.get(game.genre ?? 'その他') ?? '15',
}));

export function getGameBySlug(slug: string): Game | undefined {
  return games.find((g) => g.slug === slug);
}

export function getGamesByGenre(genreSlug: string): Game[] {
  const genre = genres.find((g) => g.slug === genreSlug);
  if (!genre) return [];
  const gameIds = gameGenres.filter((g) => g.genre_id === genre.id).map((g) => g.game_id);
  return games.filter((g) => gameIds.includes(g.id));
}

export function getRelatedGames(gameId: string): Game[] {
  const game = games.find((g) => g.id === gameId);
  if (!game) return [];
  const relatedIds = game.related_games.map((r) => r.slug);
  return games.filter((g) => relatedIds.includes(g.slug) && g.id !== gameId);
}
