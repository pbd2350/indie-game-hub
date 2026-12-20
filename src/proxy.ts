import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Locale prefixes shown in the URL. The underlying pages stay Japanese;
// the Google Translate widget (client side) renders them in the chosen
// language. Japanese (no prefix) is the default and stays unchanged.
const LOCALES = ['en', 'zh', 'hi'] as const;
type Locale = (typeof LOCALES)[number];

function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

function detectLocale(acceptLanguage: string | null): Locale | null {
  if (!acceptLanguage) return null;
  for (const part of acceptLanguage.split(',')) {
    const tag = part.split(';')[0].trim().toLowerCase();
    if (tag.startsWith('ja')) return null; // Japanese preferred: stay as-is
    if (tag.startsWith('en')) return 'en';
    if (tag.startsWith('zh')) return 'zh';
    if (tag.startsWith('hi')) return 'hi';
  }
  return null;
}

const COOKIE_OPTIONS = {
  path: '/',
  maxAge: 60 * 60 * 24 * 365,
  sameSite: 'lax' as const,
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segment = pathname.split('/')[1] ?? '';

  // /en/..., /zh/..., /hi/... -> rewrite to the Japanese route and
  // remember the choice in a cookie.
  if (isLocale(segment)) {
    const rest = pathname.slice(segment.length + 1);
    const url = request.nextUrl.clone();
    url.pathname = rest === '' ? '/' : rest;
    const response = NextResponse.rewrite(url);
    response.cookies.set('igh-locale', segment, COOKIE_OPTIONS);
    return response;
  }

  // No prefix: Japanese default. Only auto-redirect when the visitor has
  // no saved preference and their browser language is not Japanese.
  if (!request.cookies.has('igh-locale')) {
    const detected = detectLocale(request.headers.get('accept-language'));
    if (detected) {
      const url = request.nextUrl.clone();
      url.pathname = `/${detected}${pathname === '/' ? '' : pathname}`;
      const response = NextResponse.redirect(url);
      response.cookies.set('igh-locale', detected, COOKIE_OPTIONS);
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)',
  ],
};
