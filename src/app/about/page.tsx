export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8 px-4 py-12">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">サイトについて</h1>
        <p className="text-gray-600 mt-2">
          INDIE GAME HUBは、日本の個人・小規模チームが制作したブラウザゲームを集めた発見サイトです。
        </p>
      </header>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">コンセプト</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          XなどのSNSで話題になった作品や、まだ広く知られていない良質な個人制作ゲームを紹介しています。
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          ゲーム本体はサイト内に設置せず、制作者が公開している公式サイトへ移動して遊ぶ方式をとっています。
          制作者のサイトで直接遊ぶことで、最新バージョンを常に楽しめます。
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">掲載方針</h2>
        <ul className="space-y-3 text-gray-700 list-disc pl-6">
          <li>対象：日本の個人制作・小規模チーム制作ゲーム</li>
          <li>掲載方法：運営者による選定＋開発者からの掲載申請</li>
          <li>ゲームのプレイ先：制作者の公式サイト</li>
          <li>対応言語：日本語</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">参考サイト</h2>
        <ul className="space-y-3 text-gray-700 list-disc pl-6">
          <li>
            PLAYSHELF：個別ゲーム紹介、制作者情報、Xでの話題性、ゲーム発見機能を参考
          </li>
          <li>
            Poki：ゲームカード、カテゴリー、人気・新着一覧、直感的な画面構成を参考
          </li>
        </ul>
      </section>
    </div>
  );
}
