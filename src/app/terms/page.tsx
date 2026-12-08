export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6 px-4 py-12">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">利用規約</h1>
        <p className="text-gray-600 mt-2">最終更新：2026年12月</p>
      </header>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">1. 規約の適用</h2>
        <p className="text-gray-700 leading-relaxed">
          本規約は、INDIE GAME HUB（以下「本サイト」）の利用に関する条件を定めるものです。本サイトを利用することにより、本規約に同意したものとみなします。
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">2. ゲームの掲載について</h2>
        <p className="text-gray-700 leading-relaxed">
          本サイトに掲載されるゲームは、制作者が公開している公式サイトへのリンクを紹介するものです。ゲーム本体の著作権および知的財産権は、各制作者に帰属します。
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">3. 禁止事項</h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-3">
          <li>本サイトを営利目的で利用する行為</li>
          <li>虚偽の情報を申請する行為</li>
          <li>他者の権利を侵害する行為</li>
          <li>サイトの運営を妨害する行為</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">4. 免責事項</h2>
        <p className="text-gray-700 leading-relaxed">
          本サイトは、掲載ゲームの内容や公式サイトの安全性について一切の保証をいたしません。リンク先でのトラブルについて、本サイト運営者は責任を負いません。
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">5. 掲載削除について</h2>
        <p className="text-gray-700 leading-relaxed">
          制作者からの申し出により、掲載ゲームの削除に対応いたします。お問い合わせフォームよりご連絡ください。
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">6. 規約の変更</h2>
        <p className="text-gray-700 leading-relaxed">
          本規約は予告なく変更される場合があります。変更後は本サイトに掲載された時点で効力を生じるものとします。
        </p>
      </section>
    </div>
  );
}
