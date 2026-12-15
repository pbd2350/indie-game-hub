'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { Smile } from 'lucide-react';
import {
  applyKidsMode,
  getEmptyKidsLevel,
  getKidsLevelSnapshot,
  readKidsLevel,
  setKidsLevel,
  subscribeKids,
  type KidsLevel,
} from '@/lib/user-data';

/** Applies the saved kids-mode classes to <html> on load. Renders nothing. */
export function KidsModeApplier() {
  useEffect(() => {
    applyKidsMode(readKidsLevel());
  }, []);
  return null;
}

const LEVEL_LABEL: Record<KidsLevel, string> = {
  0: 'オフ',
  1: 'オン',
  2: '厳格',
};

export function KidsToggle({ variant = 'header' }: { variant?: 'header' | 'page' }) {
  const level = useSyncExternalStore(subscribeKids, getKidsLevelSnapshot, getEmptyKidsLevel);
  const on = level >= 1;

  const cycle = () => setKidsLevel(level === 0 ? 1 : level === 1 ? 2 : 0);

  if (variant === 'page') {
    return (
      <button
        type="button"
        onClick={cycle}
        aria-pressed={on}
        className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 py-3 text-base font-bold transition-colors ${
          level === 2
            ? 'bg-orange-500 text-white hover:bg-orange-400'
            : on
              ? 'bg-amber-400 text-gray-900 hover:bg-amber-300'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
        }`}
      >
        <Smile className="h-5 w-5" />
        キッズモード：{LEVEL_LABEL[level]}（押すたびに オン→厳格→オフ）
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={cycle}
      aria-pressed={on}
      aria-label={`キッズモード ${LEVEL_LABEL[level]}。押すたびに切り替わります`}
      className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
        level === 2
          ? 'bg-orange-500 text-white'
          : on
            ? 'bg-amber-400 text-gray-900'
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <Smile className="h-4 w-4" />
      <span className="hidden sm:inline">キッズ{level === 2 ? '厳格' : ''}</span>
    </button>
  );
}
