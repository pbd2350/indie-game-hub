'use client';

import { useEffect, useState } from 'react';

const COLORS = ['#f43f5e', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];

interface Piece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  color: string;
  width: number;
  height: number;
}

function generatePieces(pieceCount: number): Piece[] {
  return Array.from({ length: pieceCount }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.25,
    duration: 0.9 + Math.random() * 0.8,
    color: COLORS[i % COLORS.length],
    width: 6 + Math.random() * 6,
    height: 4 + Math.random() * 5,
  }));
}

/**
 * DOM confetti burst. Replays whenever burstKey changes to a new
 * positive value. Renders nothing while burstKey is 0.
 * Pieces are generated in an effect (not during render) so that
 * Math.random never runs during prerendering.
 */
export function Confetti({
  burstKey,
  pieceCount = 36,
  className = '',
}: {
  burstKey: number;
  pieceCount?: number;
  className?: string;
}) {
  const [pieces, setPieces] = useState<Piece[]>([]);

  useEffect(() => {
    if (burstKey === 0) return;
    const id = requestAnimationFrame(() => setPieces(generatePieces(pieceCount)));
    return () => cancelAnimationFrame(id);
  }, [burstKey, pieceCount]);

  if (burstKey === 0 || pieces.length === 0) return null;

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-visible ${className}`}
    >
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.left}%`,
            width: piece.width,
            height: piece.height,
            backgroundColor: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
