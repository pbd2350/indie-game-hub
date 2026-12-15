'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { Smile } from 'lucide-react';
import {
  applyKidsMode,
  getEmptyKids,
  getKidsSnapshot,
  setKidsMode,
  subscribeKids,
} from '@/lib/user-data';

/** Applies the saved kids-mode class to <html> on load. Renders nothing. */
export function KidsModeApplier() {
  useEffect(() => {
    applyKidsMode(getKidsSnapshot());
  }, []);
  return null;
}

export function KidsToggle({ variant = 'header' }: { variant?: 'header' | 'page' }) {
  const on = useSyncExternalStore(subscribeKids, getKidsSnapshot, getEmptyKids);

  if (variant === 'page') {
    return (
      <button
        type="button"
        onClick={() => setKidsMode(!on)}
        aria-pressed={on}
        className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 py-3 text-base font-bold transition-colors ${
          on
            ? 'bg-amber-400 text-gray-900 hover:bg-amber-300'
            : 'bg-indigo-600 text-white hover:bg-indigo-700'
        }`}
      >
        <Smile className="h-5 w-5" />
        キッズモード：{on ? 'オン' : 'オフ'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setKidsMode(!on)}
      aria-pressed={on}
      className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        on
          ? 'bg-amber-400 text-gray-900'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <Smile className="h-4 w-4" />
      <span className="hidden sm:inline">キッズ</span>
    </button>
  );
}
