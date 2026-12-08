'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { Plus, Eye, Edit, Link as LinkIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminGamesPage() {
  const [games, setGames] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadGames = async () => {
      const supabase = createClient();
      if (!supabase) {
        setLoading(false);
        return;
      }
      const { data } = await supabase
        .from('games')
        .select('id, title, slug, status, is_featured, created_at')
        .order('created_at', { ascending: false });
      setGames(data || []);
      setLoading(false);
    };
    loadGames();
  }, []);

  if (loading) {
    return (
      <div className="px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900">ゲーム管理</h1>
        <p className="text-gray-500">読み込み中...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">ゲーム管理</h1>
        <Link
          href="/admin/games/new"
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" /> 新規登録
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">タイトル</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">ステータス</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">ピックアップ</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">作成日</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {games.map((game) => (
                <tr key={game.id}>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{game.title}</div>
                    <div className="text-xs text-gray-500">{game.slug}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        game.status === 'published'
                          ? 'bg-green-100 text-green-700'
                          : game.status === 'draft'
                            ? 'bg-gray-100 text-gray-700'
                            : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {game.status === 'published' ? '公開中' : game.status === 'draft' ? '下書き' : '却下'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        game.is_featured
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {game.is_featured ? '注目' : '-'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{game.created_at}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/games/${game.slug}`}
                        className="p-2 text-gray-400 hover:text-indigo-600"
                        title="詳細を見る"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/admin/games/${game.id}/edit`}
                        className="p-2 text-gray-400 hover:text-indigo-600"
                        title="編集"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      <a
                        href={game.official_url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-400 hover:text-indigo-600"
                        title="公式サイトを開く"
                      >
                        <LinkIcon className="w-4 h-4" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
              {games.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    ゲームが登録されていません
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
