import type { Metadata } from 'next';
import { ShieldCheck } from 'lucide-react';
import { games, genres } from '@/data/games';
import { KidsToggle } from '@/components/kids-toggle';
import { KidsHome } from '@/components/kids-home';
import { WelcomeGacha } from '@/components/welcome-gacha';
import { Mascot } from '@/components/mascot';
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
      <WelcomeGacha games={kidGames} />
      <header className="space-y-4">
        <div className="flex items-end gap-3">
          <Mascot className="mascot-float w-24 flex-shrink-0 sm:w-32" />
          <div className="relative rounded-2xl border-2 border-amber-300 bg-white px-4 py-3 shadow-sm">
            <span
              aria-hidden="true"
              className="absolute -left-2 bottom-4 h-4 w-4 rotate-45 border-b-2 border-l-2 border-amber-300 bg-white"
            />
            <p className="text-lg font-bold text-gray-800">
              どれであそぶ？
              <br />
              タップしてね！
            </p>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900">
          <ruby>小学生<rt>しょうがくせい</rt></ruby>におすすめ
        </h1>
        <p className="leading-relaxed text-gray-600">
          ゲームをタップすると、くわしいページにいくよ。
          おとな向けのゲームはかくれています（全{kidGames.length}作品）。
          キッズモードをオンにすると、文字が大きくなり、大人向け作品が一覧から隠れます。
        </p>
        <KidsToggle variant="page" />
        <p className="text-sm text-gray-500">
          このページを開くとキッズモードが自動でオンになります。大人向けの表示に戻すときはヘッダーの「キッズ」ボタンでオフにできます。
        </p>
      </header>

      <KidsHome games={kidGames} genres={genres} />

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
    </div>
  );
}
