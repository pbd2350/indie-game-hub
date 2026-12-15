import type { ReactNode } from 'react';

/**
 * Small furigana dictionary for common kanji words in game titles.
 * Only high-confidence readings are included; unknown words stay as-is.
 * (Full furigana for all titles would need per-title readings.)
 */
const READINGS: Array<[string, string]> = [
  ['都道府県', 'とどうふけん'],
  ['誕生日', 'たんじょうび'],
  ['年齢', 'ねんれい'],
  ['角栓', 'かくせん'],
  ['書道', 'しょどう'],
  ['列島', 'れっとう'],
  ['変換', 'へんかん'],
  ['巨人', 'きょじん'],
  ['推し履歴書', 'おしりれきしょ'],
  ['履歴書', 'りれきしょ'],
  ['診断', 'しんだん'],
  ['宇宙', 'うちゅう'],
  ['時間', 'じかん'],
  ['電車', 'でんしゃ'],
  ['日本', 'にっぽん'],
];

export function withFurigana(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let rest = text;
  let key = 0;

  while (rest.length > 0) {
    let earliest: { word: string; reading: string; index: number } | null = null;
    for (const [word, reading] of READINGS) {
      const index = rest.indexOf(word);
      if (index !== -1 && (!earliest || index < earliest.index)) {
        earliest = { word, reading, index };
      }
    }
    if (!earliest) {
      parts.push(rest);
      break;
    }
    if (earliest.index > 0) {
      parts.push(rest.slice(0, earliest.index));
    }
    parts.push(
      <ruby key={key++}>
        {earliest.word}
        <rt>{earliest.reading}</rt>
      </ruby>,
    );
    rest = rest.slice(earliest.index + earliest.word.length);
  }

  return <>{parts}</>;
}
