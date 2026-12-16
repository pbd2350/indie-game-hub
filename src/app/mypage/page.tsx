import type { Metadata } from 'next';
import { games } from '@/data/games';
import { MyPageList } from '@/components/mypage-list';

export const metadata: Metadata = {
  title: '私の棚',
  robots: { index: false, follow: false },
};

export default function MyPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">私の棚</h1>
        <p className="text-gray-600">
          お気に入り・履歴・評価をまとめた自分専用の棚です。アカウント不要で、この端末（ブラウザ内）にのみ保存されます。
        </p>
      </header>
      <MyPageList games={games} />
    </div>
  );
}
