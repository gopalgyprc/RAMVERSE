'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Sparkles, Compass, BookOpen } from 'lucide-react'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { useLang } from '@/components/language-provider'
import { ui } from '@/lib/i18n'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'
import { ForestParticles } from '@/components/journey/forest-particles'
import { SACRED_PLACES } from '@/lib/places-data'

export default function PlacesPage() {
  const { t, lang } = useLang()
  const [activeFilter, setActiveFilter] = useState<'all' | 'north' | 'south' | 'lanka'>('all')

  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  const filteredPlaces = useMemo(() => {
    if (activeFilter === 'all') return SACRED_PLACES
    return SACRED_PLACES.filter((p) => p.region === activeFilter)
  }, [activeFilter])

  return (
    <>
      <SiteNav />
      <main className="pt-20 bg-background text-foreground min-h-screen relative overflow-hidden">
        {/* Dynamic Background Particles */}
        <ForestParticles atmosphere="morning" intensity={25} />

        {/* Header Banner */}
        <section className="relative overflow-hidden border-b border-border/40 py-14 sm:py-16 lg:py-20 text-center">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 relative z-10 flex flex-col items-center text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 text-xs text-primary backdrop-blur-md shadow-[0_0_20px_rgba(234,179,8,0.25)] mb-3 sm:mb-4">
                <Sparkles className="size-3.5 text-primary animate-pulse" />
                <span className={deva}>{t(ui.placesPage.kicker)}</span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="w-full flex justify-center text-center">
              <h1 className={`mx-auto max-w-4xl text-center text-3xl sm:text-5xl lg:text-6xl font-black ${lang === 'en' ? 'tracking-tight' : 'tracking-normal'} text-foreground ${titleFont} pt-2 pb-2 leading-[1.2] sm:leading-[1.25]`}>
                <span className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 filter drop-shadow-[0_4px_20px_rgba(234,179,8,0.35)]">
                  {t(ui.placesPage.heading)}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2} className="w-full flex justify-center text-center">
              <p className={`mx-auto mt-3 sm:mt-4 max-w-3xl px-2 text-center text-sm sm:text-base md:text-lg font-medium text-foreground/85 leading-relaxed ${deva}`}>
                {t(ui.placesPage.subtitle)}
              </p>
            </Reveal>

            {/* Filter Tabs */}
            <Reveal delay={0.3}>
              <div className="mt-8 sm:mt-10 inline-flex items-center rounded-full border border-border/80 bg-card/70 p-1.5 backdrop-blur-md shadow-lg">
                {(
                  [
                    { key: 'all', label: ui.placesPage.filterAll },
                    { key: 'north', label: ui.placesPage.filterNorth },
                    { key: 'south', label: ui.placesPage.filterSouth },
                    { key: 'lanka', label: ui.placesPage.filterLanka },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveFilter(tab.key)}
                    className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      activeFilter === tab.key
                        ? 'bg-primary text-primary-foreground shadow-[0_0_16px_rgba(234,179,8,0.4)] scale-[1.02]'
                        : 'text-foreground/75 hover:text-primary hover:bg-primary/10'
                    } ${deva}`}
                  >
                    {t(tab.label)}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Places Grid */}
        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
              {filteredPlaces.map((place) => (
                <StaggerItem key={place.id} className="h-full">
                  <Link
                    href={`/places/${place.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/50 bg-card/85 transition-all duration-500 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/15 hover:-translate-y-1.5 cursor-pointer backdrop-blur-md"
                  >
                    {/* Place Image */}
                    <div className="relative h-60 w-full overflow-hidden bg-black">
                      <Image
                        src={place.image}
                        alt={t(place.name)}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110 brightness-[0.7] group-hover:brightness-[0.88]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

                      <span className={`absolute left-4 top-4 rounded-full border border-primary/50 bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary backdrop-blur ${deva}`}>
                        Phase {place.phaseNumber}
                      </span>

                      {place.coordinates && (
                        <span className="absolute bottom-3 right-4 rounded-md bg-background/75 px-2 py-0.5 text-[10px] font-mono text-muted-foreground backdrop-blur">
                          {place.coordinates}
                        </span>
                      )}
                    </div>

                    {/* Place Details */}
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex items-center gap-1.5 text-xs text-primary mb-1">
                        <MapPin className="size-3.5" />
                        <span className={deva}>{t(place.epithet)}</span>
                      </div>

                      <h3 className={`text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors ${titleFont}`}>
                        {t(place.name)}
                      </h3>

                      <p className={`mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground flex-1 ${deva}`}>
                        {t(place.summary)}
                      </p>

                      <div className="mt-4 pt-4 border-t border-border/40">
                        <p className={`text-xs text-foreground/80 font-medium ${deva}`}>
                          ✦ {t(place.significance)}
                        </p>
                      </div>

                      <div className="mt-6 pt-2 flex items-center justify-between">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:underline ${deva}`}>
                          <span>{lang === 'en' ? 'Explore Full Details' : 'सम्पूर्ण इतिहास व विवरण'}</span>
                          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                        <Sparkles className="size-4 text-primary/60 group-hover:text-primary group-hover:rotate-45 transition-all" />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
