'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function AdminSubmissionsPage() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSubmissions = async () => {
      const supabase = createClient();
      if (!supabase) {
        setLoading(false);
        return;
      }
      const { data } = await supabase
        .from('submissions')
        .select('*')
        .order('created_at', { ascending: false });
      setSubmissions(data || []);
      setLoading(false);
    };
    loadSubmissions();
  }, []);

  const handleAction = async (id: string, status: 'approved' | 'rejected') => {
    const supabase = createClient();
    if (!supabase) return;
    await supabase
      .from('submissions')
      .update({ status, reviewed_at: new Date().toISOString() })
      .eq('id', id);
    // ページリロード
    window.location.reload();
  };

  if (loading) {
    return (
      <div className="px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900">掲載申請管理</h1>
        <p className="text-gray-500">読み込み中...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900">掲載申請管理</h1>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">ゲームタイトル</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">制作者名</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">ステータス</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">申請日</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {submissions.map((s) => (
                <tr key={s.id}>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{s.game_title}</div>
                    <div className="text-xs text-gray-500">{s.official_url}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{s.developer_name}</td>
                  <td className="px-6 py-4">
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
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{s.created_at}</td>
                  <td className="px-6 py-4 text-right">
                    {s.status === 'pending' && (
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleAction(s.id, 'approved')}
                          className="px-3 py-1.5 text-xs bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                        >
                          承認
                        </button>
                        <button
                          onClick={() => handleAction(s.id, 'rejected')}
                          className="px-3 py-1.5 text-xs bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                        >
                          却下
                        </button>
                      </div>
                    )}
                    {s.status !== 'pending' && (
                      <span className="text-xs text-gray-400">処理済</span>
                    )}
                  </td>
                </tr>
              ))}
              {submissions.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    申請はありません
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
