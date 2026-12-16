#!/usr/bin/env node
/**
 * Validates src/data/games.json (the single source of game data).
 * Run: npm run validate   (also runs automatically as part of `npm run build`)
 * Exit code 1 when there are errors; warnings are printed but do not fail.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const dataPath = join(rootDir, 'src', 'data', 'games.json');

const errors = [];
const warnings = [];

let data;
try {
  data = JSON.parse(readFileSync(dataPath, 'utf8'));
} catch (err) {
  console.error(`✖ games.json を読み込めません: ${err.message}`);
  process.exit(1);
}

const games = data.games;
const genres = data.genres;
if (!Array.isArray(games) || games.length === 0) errors.push('games 配列が空です');
if (!Array.isArray(genres) || genres.length === 0) errors.push('genres 配列が空です');

const genreNames = new Set((genres ?? []).map((g) => g.name));
const seenIds = new Set();
const seenSlugs = new Set();
const seenTitles = new Set();
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

for (const [index, game] of (games ?? []).entries()) {
  const at = `games[${index}] (id=${game.id ?? '?'}, title=${game.title ?? '?'})`;

  // Sequential ids: new games must be appended with id = previous max + 1.
  if (game.id !== String(index + 1)) {
    errors.push(`${at}: id は連番 ${index + 1} である必要があります（現在の値: ${game.id}）`);
  }
  if (seenIds.has(game.id)) errors.push(`${at}: id が重複しています`);
  seenIds.add(game.id);

  for (const field of ['title', 'slug', 'description']) {
    if (typeof game[field] !== 'string' || game[field].trim() === '') {
      errors.push(`${at}: ${field} は必須です`);
    }
  }
  if (typeof game.slug === 'string' && !SLUG_RE.test(game.slug)) {
    errors.push(`${at}: slug は小文字英数字とハイフンのみにしてください`);
  }
  if (seenSlugs.has(game.slug)) errors.push(`${at}: slug が重複しています`);
  seenSlugs.add(game.slug);
  if (seenTitles.has(game.title)) errors.push(`${at}: title が重複しています`);
  seenTitles.add(game.title);

  if (game.genre !== undefined && !genreNames.has(game.genre)) {
    errors.push(`${at}: genre「${game.genre}」が genres に存在しません`);
  }
  if (game.official_url && !/^https?:\/\//.test(game.official_url)) {
    errors.push(`${at}: official_url は http(s):// から始めてください`);
  }
  if (game.platform !== undefined && !Array.isArray(game.platform)) {
    errors.push(`${at}: platform は配列にしてください`);
  }
  if (game.is_available !== undefined && typeof game.is_available !== 'boolean') {
    errors.push(`${at}: is_available は true/false で指定してください`);
  }
  if (game.is_available === false) {
    warnings.push(`${at}: Web非表示指定（is_available=false）のため公開されません`);
  }
  if (game.play_time !== undefined && (typeof game.play_time !== 'string' || game.play_time.trim() === '')) {
    warnings.push(`${at}: play_time は文字列で指定してください（空欄の場合は項目自体を省略してください）`);
  }
  if (game.youtube_shorts !== undefined) {
    if (!Array.isArray(game.youtube_shorts)) {
      errors.push(`${at}: youtube_shorts は配列にしてください`);
    } else {
      const seenVideos = new Set();
      for (const videoId of game.youtube_shorts) {
        if (typeof videoId !== 'string' || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
          errors.push(`${at}: youtube_shorts のID「${videoId}」は11桁の動画IDではありません`);
        }
        if (seenVideos.has(videoId)) errors.push(`${at}: youtube_shorts のIDが重複しています (${videoId})`);
        seenVideos.add(videoId);
      }
      if (game.youtube_shorts.length > 3) {
        warnings.push(`${at}: youtube_shorts が3件を超えています（表示は先頭3件までを推奨）`);
      }
    }
  }

  if (game.description === game.title) {
    warnings.push(`${at}: description がタイトルと同一です（検索対象外ページになります）`);
  }
  if (!game.official_url) {
    warnings.push(`${at}: official_url が空です`);
  }
  if (!game.developer || game.developer === '不明') {
    warnings.push(`${at}: developer が未設定/不明です`);
  }
}

for (const line of warnings) console.warn(`⚠ ${line}`);
if (errors.length > 0) {
  for (const line of errors) console.error(`✖ ${line}`);
  console.error(`\n検証失敗: ${errors.length}件のエラー（警告 ${warnings.length}件）`);
  process.exit(1);
}

console.log(
  `✔ OK: ${games.length}作品 / ジャンル${genres.length}件（警告 ${warnings.length}件）`,
);
