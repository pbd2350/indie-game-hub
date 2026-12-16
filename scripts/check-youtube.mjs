#!/usr/bin/env node
/**
 * Checks every youtube_shorts ID in src/data/games.json via YouTube oEmbed.
 * Detects deleted videos (404) and videos with embedding disabled (401/403).
 * Run manually after registering videos: npm run check:youtube
 * (Deliberately not part of `npm run build`: it needs network access.)
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const data = JSON.parse(readFileSync(join(rootDir, 'src', 'data', 'games.json'), 'utf8'));

const targets = [];
for (const game of data.games) {
  for (const videoId of game.youtube_shorts ?? []) {
    targets.push({ id: game.id, title: game.title, videoId });
  }
}

if (targets.length === 0) {
  console.log('登録されているプレイ動画はありません');
  process.exit(0);
}

let problems = 0;
for (const { id, title, videoId } of targets) {
  const oembedUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;
  try {
    const res = await fetch(oembedUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (res.status === 200) {
      const meta = await res.json();
      console.log(`✔ id=${id} ${title} / ${videoId} 「${meta.title}」by ${meta.author_name}`);
    } else if (res.status === 404) {
      console.error(`✖ id=${id} ${title} / ${videoId}: 動画が見つかりません (404)`);
      problems += 1;
    } else {
      console.error(`✖ id=${id} ${title} / ${videoId}: 埋め込み不可の可能性があります (HTTP ${res.status})`);
      problems += 1;
    }
  } catch (err) {
    console.error(`⚠ id=${id} ${title} / ${videoId}: 確認できませんでした (${err.message})`);
    problems += 1;
  }
}

console.log(`\n確認完了: ${targets.length}件中 ${problems}件の問題`);
process.exit(problems === 0 ? 0 : 1);
