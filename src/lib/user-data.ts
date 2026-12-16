/**
 * Client-side user data stored in localStorage only.
 * No account and no server involved: data stays on this device.
 */

export const FAVORITES_EVENT = 'igh:favorites-changed';
export const HISTORY_EVENT = 'igh:history-changed';
export const REVIEWS_EVENT = 'igh:reviews-changed';
export const ACCESS_EVENT = 'igh:access-changed';
export const GACHA_EVENT = 'igh:gacha-changed';
export const KIDS_EVENT = 'igh:kids-changed';

const FAVORITES_KEY = 'igh:favorites';
const HISTORY_KEY = 'igh:history';
const REVIEWS_KEY = 'igh:reviews';
const ACCESS_KEY = 'igh:access-log';
const GACHA_KEY = 'igh:gacha-log';
const KIDS_KEY = 'igh:kids-mode';
const HISTORY_LIMIT = 20;

export interface HistoryEntry {
  slug: string;
  title: string;
  at: number;
}

export interface Review {
  rating: number;
  comment: string;
  at: number;
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full/unavailable: ignore
  }
}

function emit(event: string): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(event));
  }
}

// ----- favorites (store of slugs) -----

export function readFavorites(): string[] {
  const value = readJson<unknown>(FAVORITES_KEY, []);
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
}

export function toggleFavorite(slug: string): string[] {
  const current = readFavorites();
  const next = current.includes(slug)
    ? current.filter((s) => s !== slug)
    : [slug, ...current];
  writeJson(FAVORITES_KEY, next);
  emit(FAVORITES_EVENT);
  return next;
}

// ----- history (recently viewed / opened) -----

export function readHistory(): HistoryEntry[] {
  const value = readJson<unknown>(HISTORY_KEY, []);
  if (!Array.isArray(value)) return [];
  return value.filter(
    (v): v is HistoryEntry =>
      typeof v === 'object' &&
      v !== null &&
      typeof (v as HistoryEntry).slug === 'string' &&
      typeof (v as HistoryEntry).title === 'string' &&
      typeof (v as HistoryEntry).at === 'number',
  );
}

export function recordHistory(slug: string, title: string): void {
  const rest = readHistory().filter((e) => e.slug !== slug);
  const next = [{ slug, title, at: Date.now() }, ...rest].slice(0, HISTORY_LIMIT);
  writeJson(HISTORY_KEY, next);
  emit(HISTORY_EVENT);
}

export function clearHistory(): void {
  writeJson(HISTORY_KEY, []);
  emit(HISTORY_EVENT);
}

// ----- access log (per-day view counts on this device) -----

export type AccessLog = Record<string, Record<string, number>>;

export function localDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function readAccessLog(): AccessLog {
  const value = readJson<unknown>(ACCESS_KEY, {});
  return typeof value === 'object' && value !== null ? (value as AccessLog) : {};
}

export function recordAccess(slug: string): void {
  const today = localDateString(new Date());
  const cutoff = localDateString(new Date(Date.now() - 7 * 24 * 60 * 60 * 1000));
  const log = readAccessLog();
  for (const key of Object.keys(log)) {
    for (const date of Object.keys(log[key])) {
      if (date < cutoff) delete log[key][date];
    }
    if (Object.keys(log[key]).length === 0) delete log[key];
  }
  log[slug] = { ...(log[slug] ?? {}), [today]: (log[slug]?.[today] ?? 0) + 1 };
  writeJson(ACCESS_KEY, log);
  emit(ACCESS_EVENT);
}

// ----- reviews (this device only, not published) -----

export function readReviews(): Record<string, Review> {
  const value = readJson<unknown>(REVIEWS_KEY, {});
  return typeof value === 'object' && value !== null ? (value as Record<string, Review>) : {};
}

export function saveReview(slug: string, rating: number, comment: string): Review {
  const review: Review = { rating, comment, at: Date.now() };
  const all = readReviews();
  all[slug] = review;
  writeJson(REVIEWS_KEY, all);
  emit(REVIEWS_EVENT);
  return review;
}

// ----- kids mode (0=off, 1=normal, 2=strict) -----

export type KidsLevel = 0 | 1 | 2;

export function readKidsLevel(): KidsLevel {
  if (typeof window === 'undefined') return 0;
  try {
    const v = window.localStorage.getItem(KIDS_KEY);
    return v === '2' ? 2 : v === '1' ? 1 : 0;
  } catch {
    return 0;
  }
}

export function readKidsMode(): boolean {
  return readKidsLevel() >= 1;
}

export function applyKidsMode(level: KidsLevel): void {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('kids-mode', level >= 1);
    document.documentElement.classList.toggle('kids-strict', level >= 2);
  }
}

export function setKidsLevel(level: KidsLevel): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(KIDS_KEY, String(level));
    } catch {
      // ignore
    }
  }
  applyKidsMode(level);
  emit(KIDS_EVENT);
}

export function setKidsMode(on: boolean): void {
  setKidsLevel(on ? 1 : 0);
}

// ----- dark mode (unset = follow OS) -----

const DARK_KEY = 'igh:dark-mode';
export const DARK_EVENT = 'igh:dark-changed';

export function readDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const v = window.localStorage.getItem(DARK_KEY);
    if (v === 'on') return true;
    if (v === 'off') return false;
  } catch {
    // ignore
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function applyDarkMode(on: boolean): void {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', on);
  }
}

export function setDarkMode(on: boolean): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(DARK_KEY, on ? 'on' : 'off');
    } catch {
      // ignore
    }
  }
  applyDarkMode(on);
  emit(DARK_EVENT);
}

// ----- useSyncExternalStore support (stable snapshots) -----

export const EMPTY_FAVORITES: string[] = [];
export const EMPTY_HISTORY: HistoryEntry[] = [];
export const EMPTY_REVIEWS: Record<string, Review> = {};

function subscribeTo(event: string, cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(event, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(event, cb);
    window.removeEventListener('storage', cb);
  };
}

export const subscribeFavorites = (cb: () => void) => subscribeTo(FAVORITES_EVENT, cb);
export const subscribeHistory = (cb: () => void) => subscribeTo(HISTORY_EVENT, cb);
export const subscribeReviews = (cb: () => void) => subscribeTo(REVIEWS_EVENT, cb);
export const subscribeKids = (cb: () => void) => subscribeTo(KIDS_EVENT, cb);
export const subscribeAccess = (cb: () => void) => subscribeTo(ACCESS_EVENT, cb);

export const EMPTY_ACCESS: AccessLog = {};
export const getEmptyAccess = () => EMPTY_ACCESS;

let accessCache: { raw: string | null; value: AccessLog } | null = null;
export function getAccessSnapshot(): AccessLog {
  if (typeof window === 'undefined') return EMPTY_ACCESS;
  const raw = window.localStorage.getItem(ACCESS_KEY);
  if (accessCache && accessCache.raw === raw) return accessCache.value;
  const value = readAccessLog();
  accessCache = { raw, value };
  return value;
}

let favoritesCache: { raw: string | null; value: string[] } | null = null;
export function getFavoritesSnapshot(): string[] {
  if (typeof window === 'undefined') return EMPTY_FAVORITES;
  const raw = window.localStorage.getItem(FAVORITES_KEY);
  if (favoritesCache && favoritesCache.raw === raw) return favoritesCache.value;
  const value = readFavorites();
  favoritesCache = { raw, value };
  return value;
}
export const getEmptyFavorites = () => EMPTY_FAVORITES;

let historyCache: { raw: string | null; value: HistoryEntry[] } | null = null;
export function getHistorySnapshot(): HistoryEntry[] {
  if (typeof window === 'undefined') return EMPTY_HISTORY;
  const raw = window.localStorage.getItem(HISTORY_KEY);
  if (historyCache && historyCache.raw === raw) return historyCache.value;
  const value = readHistory();
  historyCache = { raw, value };
  return value;
}
export const getEmptyHistory = () => EMPTY_HISTORY;

let reviewsCache: { raw: string | null; value: Record<string, Review> } | null = null;
export function getReviewsSnapshot(): Record<string, Review> {
  if (typeof window === 'undefined') return EMPTY_REVIEWS;
  const raw = window.localStorage.getItem(REVIEWS_KEY);
  if (reviewsCache && reviewsCache.raw === raw) return reviewsCache.value;
  const value = readReviews();
  reviewsCache = { raw, value };
  return value;
}
export const getEmptyReviews = () => EMPTY_REVIEWS;

export const getKidsSnapshot = () => readKidsMode();
export const getEmptyKids = () => false;
export const getKidsLevelSnapshot = () => readKidsLevel();
export const getEmptyKidsLevel = (): KidsLevel => 0;

export const subscribeDark = (cb: () => void) => subscribeTo(DARK_EVENT, cb);
export const getDarkSnapshot = () => readDarkMode();
export const getEmptyDark = () => false;

// ----- gacha pulls (collection log on this device) -----

export interface GachaEntry {
  slug: string;
  at: number;
}

export function readGachaLog(): GachaEntry[] {
  const value = readJson<unknown>(GACHA_KEY, []);
  if (!Array.isArray(value)) return [];
  return value.filter(
    (v): v is GachaEntry =>
      typeof v === 'object' &&
      v !== null &&
      typeof (v as GachaEntry).slug === 'string' &&
      typeof (v as GachaEntry).at === 'number',
  );
}

export function recordGacha(slug: string): void {
  const next = [{ slug, at: Date.now() }, ...readGachaLog()].slice(0, 100);
  writeJson(GACHA_KEY, next);
  emit(GACHA_EVENT);
}

export const subscribeGacha = (cb: () => void) => subscribeTo(GACHA_EVENT, cb);

export const EMPTY_GACHA: GachaEntry[] = [];
export const getEmptyGacha = () => EMPTY_GACHA;

let gachaCache: { raw: string | null; value: GachaEntry[] } | null = null;
export function getGachaSnapshot(): GachaEntry[] {
  if (typeof window === 'undefined') return EMPTY_GACHA;
  const raw = window.localStorage.getItem(GACHA_KEY);
  if (gachaCache && gachaCache.raw === raw) return gachaCache.value;
  const value = readGachaLog();
  gachaCache = { raw, value };
  return value;
}
