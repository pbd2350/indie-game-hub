import Link from 'next/link';
import { Monitor, Play, Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Game } from '@/data/games';
import { FavoriteButton } from '@/components/favorite-button';
import { GameTile } from '@/components/game-tile';
import { isAdultGame, isStrictExcluded, recommendedAgeLabel } from '@/lib/game-select';
import { withFurigana } from '@/lib/furigana';

interface GameCardProps {
  game: Game;
  variant?: 'default' | 'featured';
}

export function GameCard({ game, variant = 'default' }: GameCardProps) {
  const isFeatured = variant === 'featured';

  return (
    <Link
      href={`/games/${game.slug}`}
      data-adult={isAdultGame(game) || undefined}
      data-strict={isStrictExcluded(game) || undefined}
      className={cn(
        'group block',
        isFeatured
          ? 'bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:border-indigo-300 hover:shadow-lg transition-all'
          : 'bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all'
      )}
    >
      <div className="relative aspect-video w-full bg-gray-100 overflow-hidden">
        <GameTile game={game} variant="card" />
        {game.is_new && (
          <span className="absolute top-2 left-2 px-2 py-1 bg-indigo-600 text-white text-xs font-bold rounded">
            新着
          </span>
        )}
        {game.is_featured && (
          <span className="absolute top-2 left-2 px-2 py-1 bg-amber-500 text-white text-xs font-bold rounded">
            注目
          </span>
        )}
        <FavoriteButton slug={game.slug} variant="card" />
        {game.youtube_shorts && game.youtube_shorts.length > 0 && (
          <span className="absolute bottom-2 left-2 z-10 inline-flex items-center gap-1 rounded-full bg-red-600/90 px-2 py-0.5 text-[11px] font-bold text-white shadow">
            <Play className="h-3 w-3 fill-white" />
            動画
          </span>
        )}
      </div>

      <div className={cn('p-4', isFeatured ? 'p-6' : '')}>
        <h3 className={cn('font-bold leading-tight text-gray-900', isFeatured ? 'text-lg' : 'text-base')}>
          {withFurigana(game.title)}
        </h3>
        <p className="mt-1 text-sm text-gray-500 line-clamp-2">
          {game.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-400">
          {game.platform && game.platform.length > 0 && (
            <>
              {game.platform.includes('PC') && (
                <span className="flex items-center gap-1">
                  <Monitor className="w-3 h-3" /> PC
                </span>
              )}
              {game.platform.includes('スマートフォン') && (
                <span className="flex items-center gap-1">
                  <Smartphone className="w-3 h-3" /> スマホ
                </span>
              )}
            </>
          )}
          {game.price_type && <span>{game.price_type}</span>}
          {recommendedAgeLabel(game) !== '全年齢' && (
            <span className="rounded bg-red-100 px-1.5 py-0.5 font-bold text-red-700">
              {recommendedAgeLabel(game)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
