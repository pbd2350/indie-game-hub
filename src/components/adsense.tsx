'use client'

import { useEffect, useRef } from 'react'

interface AdSenseProps {
  /** 広告ユニットID（AdSense管理画面で発行される数字） */
  slot: string
  /** 広告のスタイル */
  style?: React.CSSProperties
  /** 追加のクラス名 */
  className?: string
}

/**
 * Google AdSense広告ユニットコンポーネント
 *
 * 使用前に public/ads.txt の pub-XXXXXXXXXXXX を実際のパブリッシャーIDに書き換え、
 * 以下の placeholder も実際の値に置き換えてください。
 *
 * - data-ad-client: ca-pub-XXXXXXXXXXXX（パブリッシャーID）
 * - data-ad-slot: 各広告ユニットのID
 */
export function AdSense({ slot, style, className }: AdSenseProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // 既存の広告をクリア（再レンダリング対策）
    element.innerHTML = ''

    const ins = document.createElement('ins')
    ins.className = 'adsbygoogle'
    ins.style.display = 'block'
    ins.setAttribute('data-ad-client', 'ca-pub-REPLACE_WITH_YOUR_PUBLISHER_ID')
    ins.setAttribute('data-ad-slot', slot)
    ins.setAttribute('data-ad-format', 'auto')
    ins.setAttribute('data-full-width-responsive', 'true')
    if (style) Object.assign(ins.style, style)
    if (className) ins.className += ' ' + className

    element.appendChild(ins)

    // AdSenseスクリプトが読み込まれている場合のみ広告をレンダリング
    if (typeof window !== 'undefined' && (window as any).adsbygoogle) {
      ;(window as any).adsbygoogle.push({})
    }
  }, [slot])

  return <div ref={ref} />
}
