import type { Metadata } from 'next';
import Link from 'next/link';
import { games } from '@/data/games';
import { GameTile } from '@/components/game-tile';
import { withFurigana } from '@/lib/furigana';
import { extractDurationMinutes, isShortGame } from '@/lib/game-select';

export const metadata: Metadata = {
  title: '短時間で終わる暇つぶしゲーム',
  description:
    '所要時間が公表されている短編ブラウザゲームを集めています。2分・5分で終わる診断やミニゲームなど、スキマ時間にぴったりです。',
  alternates: { canonical: '/featured/short-games' },
};

export default function ShortGamesPage() {
  const shortGames = games
    .filter(isShortGame)
    .sort(
      (a, b) =>
        (extractDurationMinutes(a) ?? 999) - (extractDurationMinutes(b) ?? 999) ||
        b.published_at.localeCompare(a.published_at),
    );

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">短時間で終わる暇つぶしゲーム</h1>
        <p className="text-gray-600 leading-relaxed">
          説明文などに所要時間が明記されており、5分以内で終わる作品を集めています（全{shortGames.length}作品）。
          所要時間は各作品の公開情報に基づく目安です。確認できた作品から順次追加します。
        </p>
      </header>

      {shortGames.length === 0 ? (
        <p className="py-16 text-center text-gray-500">
          現在、所要時間が確認できる短編作品はありません。
        </p>
      ) : (
        <ol className="space-y-3">
          {shortGames.map((game) => (
            <li key={game.id}>
              <Link
                href={`/games/${game.slug}`}
                className="flex min-h-[72px] items-center gap-3 rounded-xl border border-gray-200 bg-white p-3 transition-colors hover:border-indigo-300 hover:shadow-md"
              >
                <span className="relative h-14 w-24 flex-shrink-0 overflow-hidden rounded">
                  <GameTile game={game} variant="card" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold text-gray-900">
                    {withFurigana(game.title)}
                  </span>
                  <span className="block truncate text-sm text-gray-500">{game.description}</span>
                </span>
                <span className="flex-shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                  {game.play_time ?? '短時間'}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
