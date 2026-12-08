'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default function AdminGenresPage() {
  const [genres, setGenres] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGenres = async () => {
      const supabase = createClient();
      if (!supabase) {
        setLoading(false);
        return;
      }
      const { data } = await supabase.from('genres').select('*').order('name');
      setGenres(data || []);
      setLoading(false);
    };
    loadGenres();
  }, []);

  if (loading) {
    return (
      <div className="px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900">ジャンル管理</h1>
        <p className="text-gray-500">読み込み中...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">ジャンル管理</h1>
        <Link
          href="/admin/genres/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" /> 新規追加
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">ジャンル名</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">スラッグ</th>
              <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {genres.map((g) => (
              <tr key={g.id}>
                <td className="px-6 py-4 font-medium text-gray-900">{g.name}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{g.slug}</td>
                <td className="px-6 py-4 text-right">
                  <Link
                    href={`/admin/genres/${g.id}/edit`}
                    className="text-sm text-indigo-600 hover:underline"
                  >
                    編集
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
