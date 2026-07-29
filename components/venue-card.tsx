'use client'

import { Clock, Wallet, Shirt, MapPin } from 'lucide-react'
import type { Place } from '@/lib/places'
import { VenueCarousel } from './venue-carousel'

export function VenueCard({ place }: { place: Place }) {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${place.name} ${place.address}`,
  )}`

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8)]">
      <VenueCarousel images={place.images} name={place.name} />

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-primary">
              {place.category}
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {place.type === 'club' ? 'Nightclub' : 'Bar'}
            </span>
          </div>
          <h3 className="font-serif text-2xl font-light leading-tight text-foreground">
            {place.name}
          </h3>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{place.desc}</p>

        <dl className="mt-auto flex flex-col gap-2.5 rounded-xl bg-secondary/60 p-4 text-sm">
          <Row icon={<Clock className="size-4" />} label="營業" value={place.hours} />
          <Row icon={<Wallet className="size-4" />} label="消費" value={place.price} />
          <Row icon={<Shirt className="size-4" />} label="服裝" value={place.dresscode} />
        </dl>

        <a
          href={mapHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground transition-colors hover:text-primary"
        >
          <MapPin className="mt-0.5 size-3.5 shrink-0" />
          <span>{place.address}</span>
        </a>
      </div>
    </article>
  )
}

function Row({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 shrink-0 text-primary">{icon}</span>
      <div className="flex flex-col">
        <dt className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground/80">
          {label}
        </dt>
        <dd className="text-[13px] leading-relaxed text-foreground/90">{value}</dd>
      </div>
    </div>
  )
}
