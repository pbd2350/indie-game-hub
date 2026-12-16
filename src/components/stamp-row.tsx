'use client';

import { useMemo, useSyncExternalStore } from 'react';
import {
  getAccessSnapshot,
  getEmptyAccess,
  getEmptyFavorites,
  getEmptyReviews,
  getFavoritesSnapshot,
  getReviewsSnapshot,
  subscribeAccess,
  subscribeFavorites,
  subscribeReviews,
} from '@/lib/user-data';

interface Stamp {
  emoji: string;
  label: string;
  achieved: boolean;
  progress: string;
}

export function StampRow() {
  const favorites = useSyncExternalStore(subscribeFavorites, getFavoritesSnapshot, getEmptyFavorites);
  const reviews = useSyncExternalStore(subscribeReviews, getReviewsSnapshot, getEmptyReviews);
  const accessLog = useSyncExternalStore(subscribeAccess, getAccessSnapshot, getEmptyAccess);

  const stamps = useMemo<Stamp[]>(() => {
    const totalViews = Object.values(accessLog).reduce(
      (sum, perDate) => sum + Object.values(perDate).reduce((a, n) => a + n, 0),
      0,
    );
    const favCount = favorites.length;
    const ratedCount = Object.values(reviews).filter((r) => r.rating > 0).length;

    const viewStamp = (n: number, emoji: string, label: string): Stamp => ({
      emoji,
      label,
      achieved: totalViews >= n,
      progress: totalViews >= n ? 'ゲット！' : `あと${n - totalViews}かい`,
    });
    const favStamp = (n: number, emoji: string, label: string): Stamp => ({
      emoji,
      label,
      achieved: favCount >= n,
      progress: favCount >= n ? 'ゲット！' : `あと${n - favCount}こ`,
    });

    return [
      viewStamp(1, '🌱', 'はじめてあそんだ'),
      viewStamp(5, '⭐', '5かいあそんだ'),
      viewStamp(10, '🚀', '10かいあそんだ'),
      viewStamp(25, '👑', '25かいあそんだ'),
      viewStamp(50, '💎', '50かいあそんだ'),
      favStamp(1, '❤️', 'おきにいり1こ'),
      favStamp(5, '💖', 'おきにいり5こ'),
      favStamp(10, '✨', 'おきにいり10こ'),
      {
        emoji: '🌟',
        label: 'はじめての評価',
        achieved: ratedCount >= 1,
        progress: ratedCount >= 1 ? 'ゲット！' : 'まだ',
      },
    ];
  }, [favorites, reviews, accessLog]);

  return (
    <div>
      <p className="mb-3 text-sm font-bold text-gray-700">
        スタンプコレクション
        <span className="ml-2 text-xs font-normal text-gray-500">
          あそんだかずにあわせてスタンプがあつまるよ
        </span>
      </p>
      <div className="flex flex-wrap gap-2">
        {stamps.map((stamp) => (
          <span
            key={stamp.label}
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3 py-2 text-sm font-bold ${
              stamp.achieved
                ? 'border-amber-300 bg-amber-100 text-amber-900'
                : 'border-gray-200 bg-gray-100 text-gray-400'
            }`}
            aria-label={`${stamp.label}：${stamp.achieved ? '達成' : stamp.progress}`}
          >
            <span aria-hidden="true">{stamp.emoji}</span>
            {stamp.label}
            <span className="text-xs font-normal">{stamp.progress}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
