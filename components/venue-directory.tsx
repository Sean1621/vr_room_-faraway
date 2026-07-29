'use client'

import { useMemo, useState } from 'react'
import { places, type PlaceType } from '@/lib/places'
import { VenueCard } from './venue-card'

type Filter = 'all' | PlaceType

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: '全部顯示' },
  { value: 'bar', label: '質感酒吧 & 餐酒館' },
  { value: 'club', label: '熱門夜店' },
]

export function VenueDirectory() {
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = useMemo(
    () => (filter === 'all' ? places : places.filter((p) => p.type === filter)),
    [filter],
  )

  return (
    <section id="directory" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="flex flex-col items-center gap-5 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.4em] text-primary">The Directory</p>
        <h2 className="max-w-2xl font-serif text-4xl font-light leading-tight text-balance sm:text-5xl">
          今晚，想去哪一種夜？
        </h2>
        <p className="max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          從優雅的品酩空間到熱力四射的舞池，依你的心情篩選最適合的去處。
        </p>
      </div>

      {/* filters */}
      <div className="sticky top-4 z-20 mt-10 flex flex-wrap items-center justify-center gap-2.5">
        {FILTERS.map((f) => {
          const active = filter === f.value
          return (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium tracking-wide backdrop-blur-md transition-all ${
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border/70 bg-background/60 text-foreground hover:border-primary/60 hover:text-primary'
              }`}
              aria-pressed={active}
            >
              {f.label}
            </button>
          )
        })}
      </div>

      <p className="mt-6 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
        {filtered.length} 間精選場所
      </p>

      {/* grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((place) => (
          <VenueCard key={place.name} place={place} />
        ))}
      </div>
    </section>
  )
}
