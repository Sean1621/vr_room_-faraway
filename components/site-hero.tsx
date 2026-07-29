'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { CheersGlasses } from './cheers-glasses'

export function SiteHero() {
  const [progress, setProgress] = useState(0)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current != null) return
      rafRef.current = requestAnimationFrame(() => {
        const vh = window.innerHeight || 1
        // progress 0 at top, reaches 1 after scrolling ~70% of a viewport
        setProgress(Math.min(1, window.scrollY / (vh * 0.7)))
        rafRef.current = null
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setTilt({
      x: ((e.clientX - r.left) / r.width - 0.5) * 2,
      y: ((e.clientY - r.top) / r.height - 0.5) * 2,
    })
  }

  // Let the mouse also nudge the glasses together for playful pointer interaction
  const pointerCloseness = (Math.abs(tilt.x) + Math.abs(tilt.y)) * 0.18
  const cheersProgress = Math.min(1, progress + pointerCloseness)

  return (
    <header
      onPointerMove={onPointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      className="grain-overlay relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* background photo */}
      <div
        className="absolute inset-0 z-0 scale-110"
        style={{ transform: `translate3d(${tilt.x * -12}px, ${tilt.y * -12}px, 0) scale(1.1)` }}
      >
        <Image
          src="/images/hero-night.png"
          alt="台北夜間頂級酒吧的雞尾酒與城市天際線"
          fill
          priority
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/40 via-background/25 to-background" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-8">
        <p className="text-xs font-medium uppercase tracking-[0.45em] text-primary">
          Taipei · 信義 &amp; 大安
        </p>

        <div
          className="w-48 sm:w-64"
          style={{ transform: `translate3d(${tilt.x * 10}px, ${tilt.y * 8}px, 0)` }}
        >
          <CheersGlasses progress={cheersProgress} className="h-auto w-full drop-shadow-[0_0_30px_rgba(0,0,0,0.4)]" />
        </div>

        <h1 className="font-serif text-5xl font-light leading-[1.02] tracking-tight text-balance text-foreground sm:text-7xl md:text-8xl">
          台北深夜
          <span className="mt-2 block italic text-primary">未眠風景</span>
        </h1>

        <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          精選信義區與大安區最迷人的頂級酒吧、餐酒館與夜店。
          從隱密 Speakeasy 到百萬夜景高空酒吧，為你的每一次舉杯找到最對的場所。
        </p>

        <a
          href="#directory"
          className="group mt-2 inline-flex items-center gap-2 rounded-full border border-primary/40 px-6 py-3 text-sm font-medium tracking-wide text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          探索夜店清單
          <span className="transition-transform group-hover:translate-y-0.5">↓</span>
        </a>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
        滾動碰杯 · Scroll to cheers
      </div>
    </header>
  )
}
