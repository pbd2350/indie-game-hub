import type { Metadata } from 'next';
import { games } from '@/data/games';
import { MyGamesPageList } from '@/components/my-games-list';

export const metadata: Metadata = {
  title: 'お気に入り',
  robots: { index: false, follow: false },
};

export default function FavoritesPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">お気に入り</h1>
        <p className="text-gray-600">
          ハートボタンで追加したゲームです。お気に入りはこの端末（ブラウザ内）に保存されます。
        </p>
      </header>
      <MyGamesPageList games={games} mode="favorites" />
    </div>
  );
}
