import type { Game } from '@/data/games';
import { withFurigana } from '@/lib/furigana';

/** Genre-based tile colors (inline styles so Tailwind purge cannot drop them). */
const GENRE_GRADIENTS: Record<string, [string, string]> = {
  アクション: ['#7c2d12', '#ea580c'],
  RPG: ['#581c87', '#9333ea'],
  シューティング: ['#7f1d1d', '#dc2626'],
  パズル: ['#14532d', '#16a34a'],
  謎解き: ['#713f12', '#ca8a04'],
  ホラー: ['#111827', '#4b5563'],
  シミュレーション: ['#0c4a6e', '#0284c7'],
  育成: ['#831843', '#db2777'],
  '放置・インクリメンタル': ['#134e4a', '#14b8a6'],
  'ボード・カード': ['#312e81', '#4f46e5'],
  レース: ['#7c2d12', '#f59e0b'],
  スポーツ: ['#14532d', '#22c55e'],
  '音楽・リズム': ['#701a75', '#d946ef'],
  'ネタ・バカゲー': ['#9d174d', '#f43f5e'],
  その他: ['#1e3a8a', '#3b82f6'],
};

function gradientFor(genre?: string): string {
  const [from, to] = GENRE_GRADIENTS[genre ?? ''] ?? GENRE_GRADIENTS['その他'];
  return `linear-gradient(135deg, ${from} 0%, ${to} 100%)`;
}

/** Real game image (official og:image) usable for display; legacy stock photos are excluded. */
function usableImage(url?: string): string | null {
  if (!url || !(url.startsWith('http') || url.startsWith('/'))) return null;
  if (url.includes('images.unsplash.com')) return null;
  return url;
}

/**
 * Title tile shown in place of (often unrelated or broken) stock photos.
 * When a verified official image (thumbnail_url from the game's own page)
 * exists it is shown instead; otherwise the genre gradient tile is used.
 * `card`: compact tile inside GameCard. `detail`: large header tile.
 */
export function GameTile({
  game,
  variant = 'card',
}: {
  game: Pick<Game, 'title' | 'genre'> & { thumbnail_url?: string };
  variant?: 'card' | 'detail';
}) {
  const imageUrl = usableImage(game.thumbnail_url);

  if (imageUrl) {
    if (variant === 'detail') {
      return (
        <div
          className="relative aspect-video w-full overflow-hidden rounded-2xl"
          style={{ background: gradientFor(game.genre) }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- external official images */}
          <img
            src={imageUrl}
            alt={game.title}
            className="h-full w-full object-cover"
          />
        </div>
      );
    }
    return (
      <div className="relative aspect-video w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element -- external official images */}
        <img
          src={imageUrl}
          alt={game.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  if (variant === 'detail') {
    return (
      <div
        className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl text-white"
        style={{ background: gradientFor(game.genre) }}
        role="img"
        aria-label={game.title}
      >
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-14 -left-6 h-44 w-44 rounded-full bg-black/10" />
        <span className="relative line-clamp-3 px-6 text-center text-xl md:text-2xl font-bold leading-snug [text-wrap:balance]">
          {withFurigana(game.title)}
        </span>
      </div>
    );
  }

  return (
    <div
      className="relative flex aspect-video w-full items-center justify-center overflow-hidden text-white transition-transform duration-300 group-hover:scale-105"
      role="img"
      aria-label={game.title}
    >
      <div className="absolute inset-0" style={{ background: gradientFor(game.genre) }} />
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-white/10" />
      <div className="absolute -bottom-8 -left-4 h-24 w-24 rounded-full bg-black/10" />
      <span className="relative px-3 text-center text-sm font-bold leading-snug [text-wrap:balance]">
        {withFurigana(game.title)}
      </span>
    </div>
  );
}
