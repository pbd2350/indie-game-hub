export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6 px-4 py-12">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">プライバシーポリシー</h1>
        <p className="text-gray-600 mt-2">最終更新：2026年12月</p>
      </header>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">1. 収集する情報</h2>
        <p className="text-gray-700 leading-relaxed">
          INDIE GAME HUBでは、掲載申請フォームおよびお問い合わせフォームにおいて、以下の情報を収集する場合があります。
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-3">
          <li>ゲームタイトル、制作者名、公式URL、ゲームの説明</li>
          <li>連絡先メールアドレス</li>
          <li>Xアカウント、サムネイル画像（任意）</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">2. 情報の利用目的</h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-3">
          <li>掲載申請の審査および連絡</li>
          <li>お問い合わせへの対応</li>
          <li>サービスの改善および運営</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">3. Cookieおよび広告</h2>
        <p className="text-gray-700 leading-relaxed">
          本サイトでは、Google AdSenseおよびGoogle Analytics 4を利用しています。これらのサービスはCookieを使用してアクセス解析および広告配信を行います。
        </p>
        <p className="text-gray-700 leading-relaxed">
            ブラウザの設定でCookieを無効にすることができますが、その場合一部の機能が正常に動作しない可能性があります。
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">4. 外部サイトへのリンク</h2>
        <p className="text-gray-700 leading-relaxed">
          本サイトは掲載ゲームの公式サイトへのリンクを含みます。リンク先のサイトにおける個人情報の取り扱いについては、各サイトのプライバシーポリシーをご確認ください。
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">5. お問い合わせ</h2>
        <p className="text-gray-700 leading-relaxed">
          プライバシーポリシーに関するお問い合わせは、お問い合わせフォームよりご連絡ください。
        </p>
      </section>
    </div>
  );
}
