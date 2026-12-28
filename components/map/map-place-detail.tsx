'use client'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ExternalLink, Landmark } from 'lucide-react'
import { useLang } from '@/components/language-provider'
import { MAP_STOPS, SCRIPTURE_URL, mapCopy, locationLabel, mapStopHref } from '@/lib/sacred-map-data'

export function MapPlaceDetail({ index }: { index: number }) {
  const { t, lang } = useLang()
  const stop = MAP_STOPS[index]
  const prev = MAP_STOPS[index - 1], next = MAP_STOPS[index + 1]
  const font = lang === 'en' ? 'font-sans' : 'font-deva'
  return (
    <main className={`min-h-screen bg-background pb-20 pt-24 text-foreground ${font}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link href={`/map?stop=${stop.slug}`} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"><ArrowLeft size={17}/>{t(mapCopy.back)}</Link>
        <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-primary/25 sm:min-h-[380px]">
          <Image src={stop.image} alt="" fill priority className="object-cover" sizes="(max-width: 1200px) 100vw, 1152px"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/15"/>
          <div className="relative flex min-h-[280px] flex-col justify-end p-6 sm:min-h-[380px] sm:p-9">
            <p className="text-sm text-amber-200">{index + 1} / {MAP_STOPS.length} · {t(stop.region)}</p>
            <h1 className="mt-2 text-3xl font-bold text-white sm:text-5xl">{t(stop.name)}</h1>
            <p className="mt-2 text-sm text-amber-100">{t(locationLabel(stop))}</p>
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{lang === 'en' ? 'Illustrative RAMVERSE artwork' : lang === 'sa' ? 'सांकेतिकं रामवर्सचित्रम्' : 'RAMVERSE का सांकेतिक चित्र'}</p>
        <section className="mt-9">
          <h2 className="text-2xl font-bold text-primary">{t(mapCopy.story)}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-foreground">{t(stop.summary)}</p>
          <p className="mt-3 text-sm text-muted-foreground">{t(mapCopy.disclaimer)}</p>
        </section>
        <section className="mt-9">
          <h2 className="text-2xl font-bold text-primary">{t(mapCopy.sacred)}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{t(stop.attractions.length ? mapCopy.visitNote : mapCopy.noSites)}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {stop.attractions.slice(0,6).map(site => <a key={site.name.en} href={site.url} target="_blank" rel="noopener noreferrer" className="flex min-h-24 items-center gap-3 rounded-xl border border-primary/25 bg-card p-4 transition-colors hover:border-primary">
              <Landmark className="shrink-0 text-primary" size={23} aria-hidden/><span className="flex-1 font-semibold">{t(site.name)}</span><ExternalLink size={15} className="shrink-0 text-muted-foreground" aria-hidden/>
            </a>)}
          </div>
        </section>
        <section className="mt-9 rounded-xl border border-primary/25 bg-card p-5">
          <h2 className="text-lg font-bold text-primary">{t(mapCopy.sources)}</h2>
          <ul className="mt-3 space-y-3 text-sm">
            <li><a target="_blank" rel="noopener noreferrer" href={SCRIPTURE_URL} className="underline underline-offset-4">Valmiki Ramayana, {stop.scripture} — IIT Kanpur Heritage</a></li>
            <li><a target="_blank" rel="noopener noreferrer" href={stop.geography.url} className="underline underline-offset-4">{stop.geography.label}</a></li>
          </ul>
        </section>
        <nav className="mt-9 flex flex-wrap justify-between gap-4">
          {prev ? <Link href={mapStopHref(prev.slug)} className="inline-flex items-center gap-2 text-primary"><ArrowLeft size={16}/>{t(prev.name)}</Link> : <span/>}
          {next && <Link href={mapStopHref(next.slug)} className="inline-flex items-center gap-2 text-primary">{t(next.name)}<ArrowRight size={16}/></Link>}
        </nav>
      </div>
    </main>
  )
}
