'use client';

import { useState } from 'react';
import { Mail, X, Image as ImageIcon, Gamepad2, Link as LinkIcon } from 'lucide-react';

export default function SubmitPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    gameTitle: '',
    developerName: '',
    officialUrl: '',
    description: '',
    contactEmail: '',
    xUrl: '',
    genre: '',
    platform: '',
    playerCount: '',
    priceType: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      alert('申請を受け付けました（MVP版はデモ機能です）');
      setStep(1);
    }
  };

  const genres = ['アクション', 'RPG', 'シューティング', 'パズル', '謎解き', 'ホラー', 'シミュレーション', '育成', '放置・インクリメンタル', 'ボード・カード', 'レース', 'スポーツ', '音楽・リズム', 'ネタ・バカゲー', 'その他'];
  const platforms = ['PC', 'スマートフォン'];
  const playerCounts = ['1人', '2人以上', '複数人'];
  const priceTypes = ['無料', '有料'];

  if (step === 1) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <header>
          <div className="flex items-center gap-2 mb-2">
            <LinkIcon className="w-5 h-5 text-indigo-500" />
            <h1 className="text-3xl font-bold text-gray-900">ゲーム掲載申請</h1>
          </div>
          <p className="text-gray-600">
            自分のゲームをINDIE GAME HUBに掲載申請できます。<br />
            運営者が審査の上、承認された作品のみ公開されます。
          </p>
        </header>

        <div className="bg-white border border-gray-200 rounded-xl p-8 md:p-12 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-6">1. ゲーム情報の入力</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ゲームタイトル <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.gameTitle}
                  onChange={(e) => setFormData({ ...formData, gameTitle: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                  placeholder="例：ネオンナイトランナー"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  制作者名 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.developerName}
                  onChange={(e) => setFormData({ ...formData, developerName: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                公式ゲームURL <span className="text-red-500">*</span>
              </label>
              <input
                type="url"
                required
                value={formData.officialUrl}
                onChange={(e) => setFormData({ ...formData, officialUrl: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                placeholder="https://example.com/game"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ゲームの説明 <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                placeholder="ゲームの内容や特徴を簡潔に記載してください"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                連絡先メールアドレス <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={formData.contactEmail}
                onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
            </div>

            <h3 className="text-sm font-medium text-gray-700 mb-3 mt-6">任意項目</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Xアカウント</label>
                <input
                  value={formData.xUrl}
                  onChange={(e) => setFormData({ ...formData, xUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">ジャンル</label>
                <select
                  value={formData.genre}
                  onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="">選択してください</option>
                  {genres.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">対応端末</label>
                <select
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="">選択してください</option>
                  {platforms.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">料金区分</label>
                <select
                  value={formData.priceType}
                  onChange={(e) => setFormData({ ...formData, priceType: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="">選択してください</option>
                  {priceTypes.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
            >
              <Mail className="w-4 h-4" /> 申請内容を確認して次へ
            </button>
          </form>
        </div>

        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">審査の流れ</h3>
          <ol className="space-y-2 text-sm text-gray-600 list-disc pl-5">
            <li>開発者が申請フォームから内容を入力して送信</li>
            <li>データベースに未審査として保存され、管理者に通知</li>
            <li>管理者が内容・リンク・画像の権利を確認</li>
            <li>承認または却下の判定</li>
            <li>承認された作品のみサイトに公開</li>
          </ol>
          <p className="mt-4 text-xs text-gray-500">
            申請された情報をそのまま一般公開することはありません。
          </p>
        </div>
      </div>
    );
  }

  // Step 2: Confirmation
  return (
    <div className="max-w-lg mx-auto py-20 text-center">
      <div className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Gamepad2 className="w-8 h-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">申請を受け付けました</h2>
        <p className="text-gray-600 mb-8">
          運営者による審査を行い、承認された場合は掲載いたします。<br />
          結果はご連絡いただいたメールアドレス宛にご案内します。
        </p>
        <button
          onClick={() => setStep(1)}
          className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          他のゲームを申請する
        </button>
      </div>
    </div>
  );
}
