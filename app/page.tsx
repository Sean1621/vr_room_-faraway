import { SiteHero } from '@/components/site-hero'
import { VenueDirectory } from '@/components/venue-directory'

export default function Page() {
  return (
    <main className="relative">
      <SiteHero />
      <VenueDirectory />
      <footer className="border-t border-border/60 px-6 py-14 text-center">
        <p className="font-serif text-2xl font-light tracking-tight text-primary">nightlife.taipei</p>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          台北夜生活指南 · 信義區 &amp; 大安區精選
        </p>
        <p className="mx-auto mt-4 max-w-md text-[11px] leading-relaxed text-muted-foreground/70">
          請理性飲酒，未滿十八歲禁止飲酒。營業時間、消費與服裝規定可能隨時調整，出發前請以各店家官方公告為準。
        </p>
      </footer>
    </main>
  )
}
