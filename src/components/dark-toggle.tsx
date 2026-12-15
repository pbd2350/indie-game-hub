'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import {
  applyDarkMode,
  getEmptyDark,
  getDarkSnapshot,
  readDarkMode,
  setDarkMode,
  subscribeDark,
} from '@/lib/user-data';

/** Applies the saved/OS dark-mode class to <html> on load. Renders nothing. */
export function DarkModeApplier() {
  useEffect(() => {
    applyDarkMode(readDarkMode());
  }, []);
  return null;
}

export function DarkToggle() {
  const dark = useSyncExternalStore(subscribeDark, getDarkSnapshot, getEmptyDark);

  return (
    <button
      type="button"
      onClick={() => setDarkMode(!dark)}
      aria-pressed={dark}
      aria-label={dark ? 'ライトモードに切り替え' : 'ダークモードに切り替え'}
      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      <span className="hidden sm:inline">{dark ? 'ライト' : 'ダーク'}</span>
    </button>
  );
}
