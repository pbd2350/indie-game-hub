import type { Metadata } from 'next';
import { games } from '@/data/games';
import { MyGamesPageList } from '@/components/my-games-list';

export const metadata: Metadata = {
  title: '最近見たゲーム',
  robots: { index: false, follow: false },
};

export default function HistoryPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">最近見たゲーム</h1>
        <p className="text-gray-600">
          詳細ページを開いたゲームの履歴です（直近20件）。履歴はこの端末（ブラウザ内）に保存されます。実際のプレイ時間は外部サイトで遊ぶため計測できません。
        </p>
      </header>
      <MyGamesPageList games={games} mode="history" />
    </div>
  );
}
