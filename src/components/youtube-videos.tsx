'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';

/**
 * Gameplay videos (YouTube). Shows a thumbnail facade first and only
 * loads the youtube-nocookie iframe when the visitor clicks play,
 * so pages stay light and no YouTube requests happen on initial view.
 */
export function YoutubeVideos({ videos }: { videos: string[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  if (videos.length === 0) return null;
  const shown = videos.slice(0, 3);

  return (
    <section>
      <h2 className="mb-3 text-lg font-bold text-gray-900">プレイ動画</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {shown.map((videoId) =>
          activeId === videoId ? (
            <div key={videoId} className="aspect-video w-full overflow-hidden rounded-xl bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
                title="プレイ動画"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <button
              key={videoId}
              type="button"
              onClick={() => setActiveId(videoId)}
              aria-label="プレイ動画を再生"
              className="group relative block aspect-video w-full overflow-hidden rounded-xl bg-gray-100 text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- YouTube thumbnails are served as plain jpgs */}
              <img
                src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                alt="プレイ動画のサムネイル"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/40">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg">
                  <Play className="ml-1 h-8 w-8 fill-red-600 text-red-600" />
                </span>
              </span>
              <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-2.5 py-1 text-xs font-bold text-white">
                プレイ動画
              </span>
            </button>
          ),
        )}
      </div>
      <p className="mt-2 text-xs text-gray-500">
        動画はYouTubeで再生されます。投稿者・内容は各ゲームの公式情報とは限りません。
      </p>
    </section>
  );
}
