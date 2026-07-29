'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { PlaceImage } from '@/lib/places'

export function VenueCarousel({ images, name }: { images: PlaceImage[]; name: string }) {
  const [index, setIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)

  const go = (next: number) => {
    const total = images.length
    setIndex(((next % total) + total) % total)
  }

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 40) go(dx < 0 ? index + 1 : index - 1)
    touchStartX.current = null
  }

  return (
    <div
      className="group/carousel relative aspect-[4/5] w-full overflow-hidden bg-secondary"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="flex h-full w-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((image, i) => (
          <div key={image.src + i} className="relative h-full w-full shrink-0">
            <Image
              src={image.src || '/placeholder.svg'}
              alt={`${name}－${image.label}`}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover transition-transform duration-700 group-hover/carousel:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            <span className="absolute left-3 top-3 rounded-full bg-background/70 px-3 py-1 text-[11px] font-medium tracking-wide text-foreground backdrop-blur-sm">
              {image.label}
            </span>
          </div>
        ))}
      </div>

      {/* arrows */}
      <button
        type="button"
        aria-label="上一張照片"
        onClick={() => go(index - 1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/60 p-2 text-foreground opacity-0 backdrop-blur-sm transition-opacity hover:bg-background/80 focus-visible:opacity-100 group-hover/carousel:opacity-100"
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        type="button"
        aria-label="下一張照片"
        onClick={() => go(index + 1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/60 p-2 text-foreground opacity-0 backdrop-blur-sm transition-opacity hover:bg-background/80 focus-visible:opacity-100 group-hover/carousel:opacity-100"
      >
        <ChevronRight className="size-4" />
      </button>

      {/* dots */}
      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
        {images.map((image, i) => (
          <button
            key={image.src + i}
            type="button"
            aria-label={`前往第 ${i + 1} 張照片`}
            onClick={() => go(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? 'w-5 bg-primary' : 'w-1.5 bg-foreground/40'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
