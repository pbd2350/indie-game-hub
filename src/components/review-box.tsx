'use client';

import { useState, useSyncExternalStore } from 'react';
import { Star } from 'lucide-react';
import {
  getEmptyReviews,
  getReviewsSnapshot,
  saveReview,
  subscribeReviews,
} from '@/lib/user-data';

/**
 * Personal rating/memo for this device only.
 * Public reviews shared by all users would require a server database;
 * this component intentionally does not pretend to be that.
 */
export function ReviewBox({ slug, title }: { slug: string; title: string }) {
  const reviews = useSyncExternalStore(subscribeReviews, getReviewsSnapshot, getEmptyReviews);
  const saved = reviews[slug] ?? null;

  const [draftRating, setDraftRating] = useState<number | null>(null);
  const [draftComment, setDraftComment] = useState<string | null>(null);
  const [hover, setHover] = useState(0);
  const [message, setMessage] = useState('');

  const rating = draftRating ?? saved?.rating ?? 0;
  const comment = draftComment ?? saved?.comment ?? '';

  const save = () => {
    if (rating === 0) {
      setMessage('星を選んでください');
      return;
    }
    saveReview(slug, rating, comment.trim());
    setDraftRating(null);
    setDraftComment(null);
    setMessage('保存しました（この端末のみに保存されます）');
  };

  const shown = hover || rating;

  return (
    <section className="bg-white border border-gray-200 rounded-xl p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-1">評価とメモ</h2>
      <p className="text-sm text-gray-500 mb-4">
        「{title}」へのあなたの評価です。公開レビューではなく、この端末にのみ保存されます（全ユーザーと共有するにはサーバーが必要です）。
      </p>

      <div className="flex items-center gap-1 mb-4" role="radiogroup" aria-label="星評価">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={rating === star}
            aria-label={`${star}星`}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => {
              setDraftRating(star);
              setMessage('');
            }}
            className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-gray-50"
          >
            <Star
              className={`h-7 w-7 ${shown >= star ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
            />
          </button>
        ))}
        <span className="ml-2 text-sm text-gray-600">
          {shown ? `${shown} / 5` : '星を選んでください'}
        </span>
      </div>

      <label htmlFor="review-comment" className="block text-sm font-medium text-gray-700 mb-2">
        感想メモ（任意）
      </label>
      <textarea
        id="review-comment"
        value={comment}
        onChange={(e) => {
          setDraftComment(e.target.value);
          setMessage('');
        }}
        rows={3}
        placeholder="遊んだ感想、操作方法の注意点など"
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
      />

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={save}
          className="min-h-[44px] rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          保存する
        </button>
        {message && <p className="text-sm text-gray-600">{message}</p>}
      </div>

      {saved && (
        <div className="mt-5 border-t border-gray-100 pt-4">
          <p className="text-sm text-gray-500 mb-1">保存済みの評価</p>
          <p className="flex items-center gap-1 text-sm text-gray-800">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-4 w-4 ${saved.rating >= star ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
              />
            ))}
            <span className="ml-2">{saved.rating} / 5</span>
          </p>
          {saved.comment && <p className="mt-2 text-sm leading-relaxed text-gray-700 whitespace-pre-line">{saved.comment}</p>}
          <p className="mt-2 text-xs text-gray-400">
            {new Date(saved.at).toLocaleString('ja-JP')} に保存（編集して再保存できます）
          </p>
        </div>
      )}
    </section>
  );
}
