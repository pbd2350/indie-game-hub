import { createBrowserClient, isBrowser } from '@supabase/ssr';

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    // 環境変数未設定時は null を返す（ビルド時や開発初期段階の安全策）
    return null as any;
  }

  // プレースホルダーや無効なURLの場合は null を返す（ビルドエラー回避）
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null as any;
    }
  } catch {
    return null as any;
  }

  if (!isBrowser()) {
    return createBrowserClient(url, key);
  }

  return createBrowserClient(url, key);
}
