'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Search, Gamepad2 } from 'lucide-react';
import { KidsToggle } from '@/components/kids-toggle';
import { DarkToggle } from '@/components/dark-toggle';
import { LanguageSelector } from '@/components/language-selector';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '/games', label: 'ゲームを探す' },
    { href: '/new', label: '新着' },
    { href: '/ranking', label: 'ランキング' },
    { href: '/featured', label: '特集' },
    { href: '/favorites', label: 'お気に入り' },
  ];

  const secondaryItems = [
    { href: '/kids', label: 'キッズ（小学生向け）' },
    { href: '/genres', label: 'ジャンル' },
    { href: '/ranking/trending', label: '話題のゲーム' },
    { href: '/submit', label: '掲載申請' },
    { href: '/about', label: 'サイトについて' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur-md">
      <div className="flex items-center justify-between px-4 py-3 lg:px-8 lg:py-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-xl text-gray-900"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 text-white">
            <Gamepad2 className="h-5 w-5" />
          </div>
          <span className="tracking-tight whitespace-nowrap text-lg md:text-xl">暇つぶしブラウザゲーム</span>
        </Link>

        {/* Desktop Search */}
        <form action="/games" method="get" className="relative hidden xl:block flex-1 max-w-xs mx-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            name="q"
            placeholder="ゲームを検索..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-gray-900 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
          />
        </form>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-gray-600 ml-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-2 rounded-lg transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <KidsToggle variant="header" />
        <DarkToggle />
        <LanguageSelector />

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
          aria-label="メニューを開く"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-2">
            <form action="/games" method="get" className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                name="q"
                placeholder="ゲームを検索..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              />
            </form>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 space-y-2 border-t border-gray-200 pt-3">
              {secondaryItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
