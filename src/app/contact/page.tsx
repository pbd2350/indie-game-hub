'use client';

import { useState } from 'react';
import { Mail, Phone, MessageCircle } from 'lucide-react';

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!CONTACT_EMAIL) {
      setError('送信先が設定されていません。しばらく待ってから再度お試しください。');
      return;
    }
    setSending(true);
    setError('');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: '【暇つぶしブラウザゲーム】お問い合わせ',
          _template: 'table',
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSubmitted(true);
    } catch {
      setError('送信に失敗しました。時間をおいて再度お試しください。');
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto py-20 text-center px-4">
        <div className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">お問い合わせを受け付けました</h2>
          <p className="text-gray-600">
            内容を確認の上、後ほどご連絡いたします。
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 px-4 py-12">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">お問い合わせ</h1>
        <p className="text-gray-600 mt-2">
          サイトに関するご意見・ご質問、掲載に関するお問い合わせはこちらからどうぞ。
        </p>
      </header>

      <div className="bg-white border border-gray-200 rounded-xl p-8 md:p-12 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              お名前
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              メールアドレス
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              お問い合わせ内容
            </label>
            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={sending}
            className="w-full py-3.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            <MessageCircle className="w-4 h-4 mr-2" /> {sending ? '送信中...' : '送信する'}
          </button>
        </form>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 bg-gray-50 rounded-xl">
          <Mail className="w-5 h-5 text-indigo-600 mb-3" />
          <h3 className="font-bold text-gray-900 mb-1">メール</h3>
          <p className="text-sm text-gray-600">{CONTACT_EMAIL ?? 'フォームからお問い合わせください'}</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-xl">
          <Phone className="w-5 h-5 text-indigo-600 mb-3" />
          <h3 className="font-bold text-gray-900 mb-1">X（旧Twitter）</h3>
          <p className="text-sm text-gray-600">@indiegamehub</p>
        </div>
      </section>
    </div>
  );
}
