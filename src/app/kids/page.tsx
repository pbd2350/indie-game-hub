import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import { games } from '@/data/games';
import { GameCard } from '@/components/game-card';
import { KidsToggle } from '@/components/kids-toggle';
import { isKidSuitable } from '@/lib/game-select';

export const metadata: Metadata = {
  title: '小学生におすすめの無料ゲーム',
  description:
    'ホラーなどの大人向け作品を除き、公式サイトへのリンクとゲームの説明があるブラウザゲームを集めた、小学生向けのおすすめページです。',
  alternates: { canonical: '/kids' },
};

export default function KidsPage() {
  const kidGames = games.filter(isKidSuitable);

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">
          <ruby>小学生<rt>しょうがくせい</rt></ruby>におすすめ
        </h1>
        <p className="text-gray-600 leading-relaxed">
          ホラーなどの大人向け作品を除き、公式サイトへのリンクとゲームの説明がある作品を集めています（全{ kidGames.length }作品）。
          キッズモードをオンにすると、文字が大きくなり、大人向け作品が一覧から隠れます。もう一度押すと厳格モードになり、下ネタ系のタイトル（うんこ・フン・鼻の角栓・埋没毛を含む作品）も隠れます。
        </p>
        <KidsToggle variant="page" />
        <p className="text-sm text-gray-500">
          ※選出はジャンルとタイトル・説明文による自動判定です。各ゲームの内容は公式サイトで確認してください。
        </p>
      </header>

      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-gray-900">
          <ShieldCheck className="h-5 w-5 text-amber-600" />
          保護者の方へ：選出基準
        </h2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-700">
          <li>ホラージャンルと「浮気・死ぬ・ジャンプスケア・ゾンビ」を含むタイトルを大人向けとして除外しています</li>
          <li>公式サイトへのリンクとゲームの説明文がある作品だけを選んでいます</li>
          <li>キッズ厳格モードでは「うんこ・フン・鼻の角栓・埋没毛」を含むタイトルも非表示になります</li>
          <li>選出は自動判定のため、最終確認は各ゲームの公式サイトでお願いします</li>
        </ul>
      </section>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {kidGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}
