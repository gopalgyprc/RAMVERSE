'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Flag,
  Globe2,
  MapPin,
  Play,
  Route as RouteIcon,
} from 'lucide-react'
import { useLang } from '@/components/language-provider'
import { Reveal, Stagger, StaggerItem } from '@/components/reveal'
import { RouteDiagram } from '@/components/route-diagram'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import type { Phase } from '@/lib/journey-data'
import { ui } from '@/lib/i18n'

const EASE = [0.22, 1, 0.36, 1] as const
const STAT_ICONS = [CalendarDays, MapPin, RouteIcon, Flag]

export function PhaseDetail({ phase, index }: { phase: Phase; index: number }) {
  const { t, lang } = useLang()
  const deva = lang === 'en' ? 'font-sans' : 'font-deva'
  const titleFont = lang === 'en' ? 'font-serif' : 'font-deva'

  return (
    <>
      <SiteNav />
      <main>
        {/* HERO */}
        <section className="relative min-h-[92svh] w-full overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={phase.hero || '/placeholder.svg'}
              alt={t(phase.title)}
              fill
              priority
              className="animate-ken-burns object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/65 to-background/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
            <div className="absolute inset-0 vignette" />
          </div>

          <div className="relative mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-center px-5 pt-24 pb-12 lg:px-8">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className={`mb-3 text-xs uppercase tracking-brand text-primary ${deva}`}
            >
              {t(ui.phasePage.phaseLabel)} {phase.number}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
              className={`max-w-2xl text-balance text-5xl font-semibold leading-[1.05] text-foreground lg:text-6xl ${titleFont}`}
            >
              {t(phase.title)}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
              className={`mt-3 text-lg text-foreground/80 ${deva}`}
            >
              {t(phase.subtitle)}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
              className={`mt-4 text-sm text-primary ${deva}`}
            >
              {t(phase.dates)}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
              className={`mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground ${deva}`}
            >
              {t(phase.summary)}
            </motion.p>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
              className="group mt-8 flex items-center gap-3 text-left"
            >
              <span className="flex size-11 items-center justify-center rounded-full border border-primary/60 bg-primary/10 text-primary backdrop-blur transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                <Play className="size-4 translate-x-0.5 fill-current" strokeWidth={0} />
              </span>
              <span className={`border-b border-primary/40 pb-0.5 text-sm text-foreground/90 group-hover:text-primary ${deva}`}>
                {t(ui.phasePage.watch)}
              </span>
            </motion.button>
          </div>
        </section>

        {/* STATS */}
        <section className="border-y border-border/40 bg-background">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <Stagger className="grid grid-cols-2 md:grid-cols-4">
              {phase.stats.map((stat, i) => {
                const Icon = STAT_ICONS[i] ?? Globe2
                return (
                  <StaggerItem key={i}>
                    <div className="flex items-center gap-3 py-7 md:justify-center md:border-l md:border-border/40 md:first:border-l-0">
                      <Icon className="size-6 text-primary" strokeWidth={1.25} />
                      <div>
                        <p className="font-serif text-3xl font-semibold text-foreground">
                          {stat.value}
                        </p>
                        <p className={`text-xs text-muted-foreground ${deva}`}>
                          {t(stat.label)}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                )
              })}
            </Stagger>
          </div>
        </section>

        {/* ABOUT (parchment) */}
        <section className="relative overflow-hidden bg-parchment text-parchment-foreground">
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-40 mix-blend-multiply">
            <Image src="/images/overview-ram.png" alt="" fill className="object-cover object-left" aria-hidden />
            <div className="absolute inset-0 bg-gradient-to-r from-parchment to-transparent" />
          </div>
          <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
            <div className="max-w-2xl">
              <Reveal>
                <h2 className={`text-3xl font-semibold ${titleFont}`}>
                  {t(ui.phasePage.about)}
                </h2>
              </Reveal>
              <Reveal delay={0.15}>
                <p className={`mt-5 text-pretty text-base leading-relaxed text-parchment-muted ${deva}`}>
                  {t(phase.about)}
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ROUTE */}
        <section className="relative overflow-hidden bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <h2 className={`text-3xl font-semibold text-foreground ${titleFont}`}>
                {t(ui.phasePage.route)}
              </h2>
            </Reveal>
            <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
              <Reveal delay={0.1}>
                <RouteDiagram
                  stops={phase.route.length}
                  seed={index + 2}
                  className="mx-auto h-80 w-52"
                />
              </Reveal>

              <div className="hidden h-72 w-px bg-border/50 lg:block" />

              <Stagger className="grid grid-cols-2 gap-x-8 gap-y-2.5" stagger={0.06}>
                {phase.route.map((r, i) => (
                  <StaggerItem key={i}>
                    <div className={`flex items-center gap-3 text-[15px] text-foreground/85 ${deva}`}>
                      <span className="font-serif text-xs text-primary">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="h-px w-4 bg-primary/40" />
                      {t(r)}
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
            <Reveal delay={0.2}>
              <p className={`mt-12 text-center text-base italic text-muted-foreground ${lang === 'en' ? 'font-serif' : 'font-deva'}`}>
                {t(ui.phasePage.routeNote)}
              </p>
            </Reveal>
          </div>
        </section>

        {/* KEY DESTINATIONS */}
        <section className="border-t border-border/40 bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="mb-8">
              <h2 className={`text-3xl font-semibold text-foreground ${titleFont}`}>
                {t(ui.phasePage.keyDestinations)}
              </h2>
              <p className={`mt-2 text-sm text-muted-foreground ${deva}`}>
                {t(ui.phasePage.keyDestinationsNote)}
              </p>
            </Reveal>
            <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
              {phase.keyDestinations.map((d, i) => (
                <StaggerItem key={i}>
                  <div className="group relative h-72 overflow-hidden rounded-xl border border-border/50">
                    <Image
                      src={d.image || '/placeholder.svg'}
                      alt={t(d.name)}
                      fill
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h3 className={`text-lg font-semibold text-foreground ${titleFont}`}>
                        {t(d.name)}
                      </h3>
                      <p className={`text-xs text-primary ${deva}`}>{t(d.epithet)}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="border-t border-border/40 bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-4xl px-5 lg:px-8">
            <Reveal className="mb-10">
              <h2 className={`text-3xl font-semibold text-foreground ${titleFont}`}>
                {t(ui.phasePage.timeline)}
              </h2>
            </Reveal>

            <Stagger className="relative" stagger={0.1}>
              <div className="absolute bottom-2 left-[7px] top-2 w-px bg-border/60 sm:left-[92px]" />
              {phase.timeline.map((stop, i) => (
                <StaggerItem key={i}>
                  <div className="relative flex gap-5 pb-8">
                    <p className={`hidden w-20 shrink-0 pt-1 text-right text-xs text-primary sm:block ${deva}`}>
                      {t(stop.date)}
                    </p>
                    <span className="relative z-10 mt-1.5 flex size-3.5 shrink-0 items-center justify-center rounded-full border border-primary bg-background">
                      <span className="size-1.5 rounded-full bg-primary" />
                    </span>
                    <div className="flex flex-1 items-center gap-4 rounded-xl border border-border/50 bg-card p-3 transition-colors hover:border-primary/40">
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                        <Image src={stop.image || '/placeholder.svg'} alt={t(stop.place)} fill className="object-cover" />
                      </div>
                      <div>
                        <p className={`text-xs text-primary sm:hidden ${deva}`}>{t(stop.date)}</p>
                        <h3 className={`text-base font-semibold text-foreground ${titleFont}`}>
                          {t(stop.place)}
                        </h3>
                        <p className={`text-sm text-muted-foreground ${deva}`}>{t(stop.note)}</p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.15}>
              <Link
                href="#top"
                className={`mt-2 inline-flex items-center gap-2 rounded-full border border-primary/50 px-6 py-2.5 text-sm text-primary transition-all hover:bg-primary hover:text-primary-foreground ${deva}`}
              >
                {t(ui.phasePage.viewTimeline)}
                <ArrowRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* PHOTO GALLERY */}
        <section className="border-t border-border/40 bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="mb-8">
              <h2 className={`text-3xl font-semibold text-foreground ${titleFont}`}>
                {t(ui.phasePage.photoGallery)}
              </h2>
              <p className={`mt-2 text-sm text-muted-foreground ${deva}`}>
                {t(ui.phasePage.photoGalleryNote)}
              </p>
            </Reveal>
            <Stagger className="grid grid-cols-2 gap-3 md:grid-cols-5" stagger={0.08}>
              {phase.gallery.map((src, i) => (
                <StaggerItem key={i} className={i === 0 ? 'col-span-2 row-span-2 md:col-span-2' : ''}>
                  <div className={`group relative overflow-hidden rounded-xl border border-border/50 ${i === 0 ? 'h-full min-h-56' : 'h-40'}`}>
                    <Image
                      src={src || '/placeholder.svg'}
                      alt={`${t(phase.title)} — ${i + 1}`}
                      fill
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-background/0 transition-colors group-hover:bg-background/10" />
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* REFLECTIONS */}
        <section className="relative overflow-hidden py-28 lg:py-32">
          <Image src={phase.reflectionImage || '/placeholder.svg'} alt="" fill className="object-cover" aria-hidden />
          <div className="absolute inset-0 bg-background/80" />
          <div className="absolute inset-0 vignette" />
          <div className="relative mx-auto max-w-3xl px-6 text-center">
            <Reveal>
              <p className={`mb-6 text-xs uppercase tracking-brand text-primary ${deva}`}>
                {t(ui.phasePage.reflections)}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className={`text-balance text-2xl leading-relaxed text-foreground/95 lg:text-3xl ${lang === 'en' ? 'font-serif' : 'font-deva'}`}>
                {t(phase.reflection)}
              </p>
            </Reveal>
          </div>
        </section>

        {/* RELATED STORIES */}
        <section className="border-t border-border/40 bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="mb-8">
              <h2 className={`text-3xl font-semibold text-foreground ${titleFont}`}>
                {t(ui.phasePage.relatedStories)}
              </h2>
            </Reveal>
            <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
              {phase.relatedStories.map((s, i) => (
                <StaggerItem key={i}>
                  <article className="group relative h-56 overflow-hidden rounded-xl border border-border/50">
                    <Image
                      src={s.image || '/placeholder.svg'}
                      alt={t(s.title)}
                      fill
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                    <h3 className={`absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-foreground ${deva}`}>
                      {t(s.title)}
                    </h3>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* CONTINUE EXPLORING */}
        <section className="border-t border-border/40 bg-background py-16 text-center lg:py-20">
          <div className="mx-auto max-w-2xl px-6">
            <Reveal>
              <h2 className={`text-2xl font-semibold text-foreground lg:text-3xl ${titleFont}`}>
                {t(ui.phasePage.continueExploring)}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/#gallery"
                  className={`group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.03] ${deva}`}
                >
                  {t(ui.phasePage.explorePlaces)}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/#phases"
                  className={`inline-flex items-center gap-2 rounded-full border border-primary/50 px-7 py-3 text-sm text-primary transition-all hover:bg-primary/10 ${deva}`}
                >
                  <ArrowLeft className="size-4" />
                  {t(ui.phasePage.backToJourney)}
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
