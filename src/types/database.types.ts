export type Database = {
  public: {
    Tables: {
      admin_users: {
        Row: {
          id: string;
          user_id: string;
          role: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          role?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          role?: string;
          created_at?: string;
        };
      };
      developers: {
        Row: {
          id: string;
          name: string;
          x_url: string | null;
          website_url: string | null;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          x_url?: string | null;
          website_url?: string | null;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          x_url?: string | null;
          website_url?: string | null;
          description?: string | null;
          created_at?: string;
        };
      };
      featured_collections: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string | null;
          thumbnail_url: string | null;
          status: string;
          display_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description?: string | null;
          thumbnail_url?: string | null;
          status?: string;
          display_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          description?: string | null;
          thumbnail_url?: string | null;
          status?: string;
          display_order?: number;
          created_at?: string;
        };
      };
      featured_games: {
        Row: {
          collection_id: string;
          game_id: string;
          display_order: number;
        };
        Insert: {
          collection_id: string;
          game_id: string;
          display_order?: number;
        };
        Update: {
          collection_id?: string;
          game_id?: string;
          display_order?: number;
        };
      };
      game_genres: {
        Row: {
          game_id: string;
          genre_id: string;
        };
        Insert: {
          game_id: string;
          genre_id: string;
        };
        Update: {
          game_id?: string;
          genre_id?: string;
        };
      };
      game_statistics: {
        Row: {
          id: string;
          game_id: string;
          event_type: string;
          event_date: string;
          count: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          game_id: string;
          event_type: string;
          event_date?: string;
          count?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          game_id?: string;
          event_type?: string;
          event_date?: string;
          count?: number;
          created_at?: string;
        };
      };
      games: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string;
          detail_description: string | null;
          developer_id: string | null;
          official_url: string;
          x_url: string | null;
          x_post_url: string | null;
          thumbnail_url: string | null;
          platform: string[] | null;
          player_count: string | null;
          price_type: string | null;
          language: string[] | null;
          controls: string | null;
          status: string;
          is_featured: boolean;
          is_new: boolean;
          published_at: string | null;
          last_checked_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description: string;
          detail_description?: string | null;
          developer_id?: string | null;
          official_url: string;
          x_url?: string | null;
          x_post_url?: string | null;
          thumbnail_url?: string | null;
          platform?: string[] | null;
          player_count?: string | null;
          price_type?: string | null;
          language?: string[] | null;
          controls?: string | null;
          status?: string;
          is_featured?: boolean;
          is_new?: boolean;
          published_at?: string | null;
          last_checked_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          description?: string;
          detail_description?: string | null;
          developer_id?: string | null;
          official_url?: string;
          x_url?: string | null;
          x_post_url?: string | null;
          thumbnail_url?: string | null;
          platform?: string[] | null;
          player_count?: string | null;
          price_type?: string | null;
          language?: string[] | null;
          controls?: string | null;
          status?: string;
          is_featured?: boolean;
          is_new?: boolean;
          published_at?: string | null;
          last_checked_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      genres: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          created_at?: string;
        };
      };
      submissions: {
        Row: {
          id: string;
          game_title: string;
          developer_name: string;
          official_url: string;
          description: string;
          contact_email: string;
          x_url: string | null;
          thumbnail_url: string | null;
          genre: string | null;
          platform: string | null;
          player_count: string | null;
          price_type: string | null;
          language: string | null;
          controls: string | null;
          submission_data: Json | null;
          status: string;
          review_note: string | null;
          created_at: string;
          reviewed_at: string | null;
        };
        Insert: {
          id?: string;
          game_title: string;
          developer_name: string;
          official_url: string;
          description: string;
          contact_email: string;
          x_url?: string | null;
          thumbnail_url?: string | null;
          genre?: string | null;
          platform?: string | null;
          player_count?: string | null;
          price_type?: string | null;
          language?: string | null;
          controls?: string | null;
          submission_data?: Json | null;
          status?: string;
          review_note?: string | null;
          created_at?: string;
          reviewed_at?: string | null;
        };
        Update: {
          id?: string;
          game_title?: string;
          developer_name?: string;
          official_url?: string;
          description?: string;
          contact_email?: string;
          x_url?: string | null;
          thumbnail_url?: string | null;
          genre?: string | null;
          platform?: string | null;
          player_count?: string | null;
          price_type?: string | null;
          language?: string | null;
          controls?: string | null;
          submission_data?: Json | null;
          status?: string;
          review_note?: string | null;
          created_at?: string;
          reviewed_at?: string | null;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json }
  | Json[];

export type Game = Database['public']['Tables']['games']['Row'] & {
  genre?: string;
};
export type Genre = Database['public']['Tables']['genres']['Row'];
export type Developer = Database['public']['Tables']['developers']['Row'];
export type Submission = Database['public']['Tables']['submissions']['Row'];
export type FeaturedCollection = Database['public']['Tables']['featured_collections']['Row'];
export type GameStatistic = Database['public']['Tables']['game_statistics']['Row'];

// ゲームデータ用の拡張型（src/data/games.ts 用）
export interface GameCardData {
  id: string;
  title: string;
  slug: string;
  description: string;
  detail_description: string;
  developer: string;
  developer_x: string;
  developer_website: string;
  official_url: string;
  x_url: string;
  x_post_url: string | null;
  thumbnail_url: string;
  platform: string[];
  player_count: string;
  price_type: string;
  language: string[];
  controls: string;
  is_featured: boolean;
  is_new: boolean;
  published_at: string;
  related_games: Array<{
    title: string;
    slug: string;
    genre: string;
  }>;
}

