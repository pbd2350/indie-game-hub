'use client';

import { useState, useSyncExternalStore } from 'react';
import { Heart } from 'lucide-react';
import { Confetti } from '@/components/confetti';
import {
  getEmptyFavorites,
  getFavoritesSnapshot,
  subscribeFavorites,
  toggleFavorite,
} from '@/lib/user-data';

export function FavoriteButton({
  slug,
  variant = 'card',
}: {
  slug: string;
  variant?: 'card' | 'detail';
}) {
  const favorites = useSyncExternalStore(
    subscribeFavorites,
    getFavoritesSnapshot,
    getEmptyFavorites,
  );
  const isFavorite = favorites.includes(slug);
  const [burst, setBurst] = useState(0);

  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const next = toggleFavorite(slug);
    if (next.includes(slug)) setBurst((b) => b + 1);
  };

  if (variant === 'card') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={isFavorite ? 'お気に入りから外す' : 'お気に入りに追加'}
        aria-pressed={isFavorite}
        className="absolute top-2 right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md transition-colors hover:bg-white"
      >
        <Confetti burstKey={burst} pieceCount={12} />
        <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-500'}`} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isFavorite}
      className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
        isFavorite
          ? 'bg-red-50 text-red-600 border border-red-200'
          : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
      }`}
    >
      <Confetti burstKey={burst} pieceCount={16} />
      <Heart className={`h-4 w-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
      {isFavorite ? 'お気に入り済み' : 'お気に入り'}
    </button>
  );
}
