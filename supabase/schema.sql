-- INDIE GAME HUB データベーススキーマ
-- Supabase プロジェクトの SQL エディタで実行してください

-- ============================================
-- 1. 制作者テーブル (developers)
-- ============================================
CREATE TABLE developers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  x_url TEXT,
  website_url TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 2. ジャンルテーブル (genres)
-- ============================================
CREATE TABLE genres (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 3. ゲームテーブル (games)
-- ============================================
CREATE TABLE games (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  detail_description TEXT,
  developer_id UUID REFERENCES developers(id) ON DELETE SET NULL,
  official_url TEXT NOT NULL,
  x_url TEXT,
  x_post_url TEXT,
  thumbnail_url TEXT,
  platform TEXT[],
  player_count TEXT,
  price_type TEXT,
  language TEXT[],
  controls TEXT,
  status TEXT DEFAULT 'draft', -- draft, published, rejected
  is_featured BOOLEAN DEFAULT FALSE,
  is_new BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  last_checked_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 4. ゲーム・ジャンル関連付け (game_genres)
-- ============================================
CREATE TABLE game_genres (
  game_id UUID REFERENCES games(id) ON DELETE CASCADE,
  genre_id UUID REFERENCES genres(id) ON DELETE CASCADE,
  PRIMARY KEY (game_id, genre_id)
);

-- ============================================
-- 5. 掲載申請テーブル (submissions)
-- ============================================
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_title TEXT NOT NULL,
  developer_name TEXT NOT NULL,
  official_url TEXT NOT NULL,
  description TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  x_url TEXT,
  thumbnail_url TEXT,
  genre TEXT,
  platform TEXT,
  player_count TEXT,
  price_type TEXT,
  language TEXT,
  controls TEXT,
  submission_data JSONB,
  status TEXT DEFAULT 'pending', -- pending, approved, rejected
  review_note TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  reviewed_at TIMESTAMPTZ
);

-- ============================================
-- 6. ゲーム統計テーブル (game_statistics)
-- ============================================
CREATE TABLE game_statistics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID REFERENCES games(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL, -- page_view, outbound_click
  event_date DATE NOT NULL DEFAULT CURRENT_DATE,
  count INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_game_statistics_game_id_date ON game_statistics(game_id, event_date);
CREATE INDEX idx_game_statistics_event_type ON game_statistics(event_type);

-- ============================================
-- 7. 特集コレクション (featured_collections)
-- ============================================
CREATE TABLE featured_collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  thumbnail_url TEXT,
  status TEXT DEFAULT 'draft', -- draft, published
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- 8. 特集・ゲーム関連付け (featured_games)
-- ============================================
CREATE TABLE featured_games (
  collection_id UUID REFERENCES featured_collections(id) ON DELETE CASCADE,
  game_id UUID REFERENCES games(id) ON DELETE CASCADE,
  display_order INTEGER DEFAULT 0,
  PRIMARY KEY (collection_id, game_id)
);

-- ============================================
-- 9. 管理ユーザーテーブル (admin_users)
-- ============================================
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE,
  role TEXT DEFAULT 'admin', -- admin, editor
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- RLS ポリシー設定
-- ============================================

-- 一般公開: 公開済みゲームは誰でも閲覧可能
ALTER TABLE games ENABLE ROW LEVEL SECURITY;
CREATE POLICY "公開済みゲームは誰でも閲覧可能" ON games
  FOR SELECT USING (status = 'published');

-- 一般公開: ジャンルは誰でも閲覧可能
ALTER TABLE genres ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ジャンルは誰でも閲覧可能" ON genres
  FOR SELECT USING (true);

-- 一般公開: 制作者は誰でも閲覧可能
ALTER TABLE developers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "制作者は誰でも閲覧可能" ON developers
  FOR SELECT USING (true);

-- 一般公開: 特集（公開済み）は誰でも閲覧可能
ALTER TABLE featured_collections ENABLE ROW LEVEL SECURITY;
CREATE POLICY "公開済み特集は誰でも閲覧可能" ON featured_collections
  FOR SELECT USING (status = 'published');

ALTER TABLE featured_games ENABLE ROW LEVEL SECURITY;
CREATE POLICY "特集ゲームは誰でも閲覧可能" ON featured_games
  FOR SELECT USING (true);

-- 統計は誰でも閲覧可能（閲覧数表示用）
ALTER TABLE game_statistics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "統計は誰でも閲覧可能" ON game_statistics
  FOR SELECT USING (true);

-- 申請は挿入のみ可能（申請フォーム用）、閲覧は管理者のみ
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "申請の挿入は誰でも可能" ON submissions
  FOR INSERT WITH CHECK (true);
CREATE POLICY "申請の閲覧は管理者のみ" ON submissions
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );

-- 管理者のみ全テーブルの変更を許可
CREATE POLICY "管理者はgamesを全操作可能" ON games
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );
CREATE POLICY "管理者はdevelopersを全操作可能" ON developers
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );
CREATE POLICY "管理者はgenresを全操作可能" ON genres
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );
CREATE POLICY "管理者はgame_genresを全操作可能" ON game_genres
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );
CREATE POLICY "管理者はsubmissionsを全操作可能" ON submissions
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );
CREATE POLICY "管理者はgame_statisticsを全操作可能" ON game_statistics
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );
CREATE POLICY "管理者はfeatured_collectionsを全操作可能" ON featured_collections
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );
CREATE POLICY "管理者はfeatured_gamesを全操作可能" ON featured_games
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );
CREATE POLICY "管理者はadmin_usersを全操作可能" ON admin_users
  FOR ALL USING (
    EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid())
  );

-- ============================================
-- 初期データ：ジャンル
-- ============================================
INSERT INTO genres (name, slug, description) VALUES
  ('アクション', 'action', 'アクションゲーム'),
  ('RPG', 'rpg', 'ロールプレイングゲーム'),
  ('シューティング', 'shooting', 'シューティングゲーム'),
  ('パズル', 'puzzle', 'パズルゲーム'),
  ('謎解き', 'mystery', '謎解き・脱出ゲーム'),
  ('ホラー', 'horror', 'ホラーゲーム'),
  ('シミュレーション', 'simulation', 'シミュレーションゲーム'),
  ('育成', 'training', '育成ゲーム'),
  ('放置・インクリメンタル', 'idle', '放置・インクリメンタルゲーム'),
  ('ボード・カード', 'board_card', 'ボードゲーム・カードゲーム'),
  ('レース', 'racing', 'レースゲーム'),
  ('スポーツ', 'sports', 'スポーツゲーム'),
  ('音楽・リズム', 'music', '音楽・リズムゲーム'),
  ('ネタ・バカゲー', 'gag', 'ネタ・バカゲー'),
  ('その他', 'other', 'その他');

-- ============================================
-- インデックス
-- ============================================
CREATE INDEX idx_games_slug ON games(slug);
CREATE INDEX idx_games_status ON games(status);
CREATE INDEX idx_games_featured ON games(is_featured);
CREATE INDEX idx_games_new ON games(is_new);
CREATE INDEX idx_games_developer ON games(developer_id);
CREATE INDEX idx_genres_slug ON genres(slug);
