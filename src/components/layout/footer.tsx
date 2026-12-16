'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { Gamepad2 } from 'lucide-react';

const emptySubscribe = () => () => {};

export function Footer() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );
  return (
    <footer className="border-t border-gray-200 bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500 text-white">
                <Gamepad2 className="h-4 w-4" />
              </div>
              <span className="font-bold text-white text-lg tracking-tight">
                暇つぶしブラウザゲーム
              </span>
            </div>
            <p className="text-sm text-gray-400 max-w-xs">
              日本の個人・小規模チーム制作のブラウザゲームを集めた発見サイト。
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">ゲームを探す</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/games" className="hover:text-indigo-400 transition-colors">
                  ゲーム一覧
                </Link>
              </li>
              <li>
                <Link href="/new" className="hover:text-indigo-400 transition-colors">
                  新着ゲーム
                </Link>
              </li>
              <li>
                <Link href="/ranking" className="hover:text-indigo-400 transition-colors">
                  人気ランキング
                </Link>
              </li>
              <li>
                <Link href="/genres" className="hover:text-indigo-400 transition-colors">
                  ジャンルから探す
                </Link>
              </li>
              <li>
                <Link href="/mypage" className="hover:text-indigo-400 transition-colors">
                  私の棚
                </Link>
              </li>
              <li>
                <Link href="/favorites" className="hover:text-indigo-400 transition-colors">
                  お気に入り
                </Link>
              </li>
              <li>
                <Link href="/history" className="hover:text-indigo-400 transition-colors">
                  最近見たゲーム
                </Link>
              </li>
              <li>
                <Link href="/kids" className="hover:text-indigo-400 transition-colors">
                  小学生におすすめ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">制作者向け</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/submit" className="hover:text-indigo-400 transition-colors">
                  掲載申請
                </Link>
              </li>
              <li>
                <Link href="/developers" className="hover:text-indigo-400 transition-colors">
                  制作者一覧
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">サイト情報</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="hover:text-indigo-400 transition-colors">
                  サイトについて
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-indigo-400 transition-colors">
                  お問い合わせ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-indigo-400 transition-colors">
                  プライバシーポリシー
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-indigo-400 transition-colors">
                  利用規約
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">運営</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-indigo-400 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Xでフォロー
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {year} 暇つぶしブラウザゲーム
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <span>ゲームの著作権は各制作者に帰属します。</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
