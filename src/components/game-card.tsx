import Link from 'next/link';
import Image from 'next/image';
import { Monitor, Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Game } from '@/data/games';
import { FavoriteButton } from '@/components/favorite-button';
import { isAdultGame } from '@/lib/game-select';

interface GameCardProps {
  game: Game;
  variant?: 'default' | 'featured';
}

export function GameCard({ game, variant = 'default' }: GameCardProps) {
  const isFeatured = variant === 'featured';
  const thumbnail = game.thumbnail_url || '/placeholder-game.svg';

  return (
    <Link
      href={`/games/${game.slug}`}
      data-adult={isAdultGame(game) || undefined}
      className={cn(
        'group block',
        isFeatured
          ? 'bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-indigo-300 hover:shadow-lg transition-all'
          : 'bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-all'
      )}
    >
      <div className="relative aspect-video w-full bg-gray-100 overflow-hidden">
        <Image
          src={thumbnail}
          alt={game.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={isFeatured}
        />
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
      </div>

      <div className={cn('p-4', isFeatured ? 'p-6' : '')}>
        <h3 className={cn('font-bold text-gray-900', isFeatured ? 'text-lg' : 'text-base')} leading-tight>
          {game.title}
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
        </div>
      </div>
    </Link>
  );
}
