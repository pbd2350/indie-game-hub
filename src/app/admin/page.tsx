'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const [games, setGames] = useState<any[]>([]);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      const supabase = createClient();
      if (!supabase) {
        setLoading(false);
        return;
      }

      const { data: g } = await supabase
        .from('games')
        .select('id, title, status, is_featured, created_at')
        .order('created_at', { ascending: false })
        .limit(5);
      setGames(g || []);

      const { data: s } = await supabase
        .from('submissions')
        .select('id, game_title, status, created_at')
        .order('created_at', { ascending: false })
        .limit(5);
      setSubmissions(s || []);

      setLoading(false);
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900">管理トップ</h1>
        <p className="text-gray-500">読み込み中...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 px-4 py-8">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">管理トップ</h1>
        <p className="text-gray-600">サイトの管理情報・統計を確認できます。</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">ゲーム数</div>
          <div className="text-3xl font-bold text-gray-900">{games.length}</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">申請待ち</div>
          <div className="text-3xl font-bold text-amber-600">
            {submissions.filter((s) => s.status === 'pending').length}
          </div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">公開中</div>
          <div className="text-3xl font-bold text-indigo-600">
            {games.filter((g) => g.status === 'published').length}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">最近の申請</h2>
          <div className="space-y-4">
            {submissions.map((s) => (
              <div key={s.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100">
                <div>
                  <div className="font-medium text-gray-900">{s.game_title}</div>
                  <div className="text-xs text-gray-500">{s.created_at}</div>
                </div>
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${
                    s.status === 'pending'
                      ? 'bg-amber-100 text-amber-700'
                      : s.status === 'approved'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                  }`}
                >
                  {s.status === 'pending' ? '審査中' : s.status === 'approved' ? '承認済' : '却下'}
                </span>
              </div>
            ))}
            {submissions.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-4">申請はありません</p>
            )}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">クイックアクション</h2>
          <div className="space-y-3">
            <Link
              href="/admin/games"
              className="block px-4 py-3 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 hover:text-indigo-600 transition-colors"
            >
              ゲーム管理
            </Link>
            <Link
              href="/admin/submissions"
              className="block px-4 py-3 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 hover:text-indigo-600 transition-colors"
            >
              掲載申請管理
            </Link>
            <Link
              href="/admin/genres"
              className="block px-4 py-3 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 hover:text-indigo-600 transition-colors"
            >
              ジャンル管理
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
